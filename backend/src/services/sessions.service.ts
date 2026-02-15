import SessionData, { SessionAction, SessionStatus, SessionStatusPositive } from '@/interfaces/sessions.interface';
import { Service } from 'typedi';
import pg from '@database';
import { HttpException } from '@/exceptions/httpException';
import { WebSocket } from 'ws';
import { BasicService } from './basic.service';
import Game from '@/interfaces/games.interface';
import { RequestWithUser } from '@/interfaces/auth.interface';
import { Response } from 'express';
import { WSException } from '@/exceptions/wsException';
import { SessionLogs } from './session-logs.service';
import { SessionLog } from '@/interfaces/session-logs.interface';
import db from '@/database/init';

interface SessionsShort extends Game {
  title: string;
  version: string;
  players: number;
  status: string;
}

interface Times {
  uptime: string;
  created_time: string;
}

function isSessionStatusPositive(status: SessionStatus): status is SessionStatusPositive {
  return status === 'creating' || status === 'starting' || status === 'online';
}

@Service()
export class SessionsService {
  public async checkUserOwnsSession(userId: number, sessionId: string) {
    const { rows, rowCount } = await pg.query('SELECT admin_id_fk FROM sessions WHERE id = $1;', [sessionId]);

    if (!rowCount) {
      throw new HttpException(400, 'Wrong session ID.');
    }

    if (rows[0].admin_id_fk !== userId) {
      throw new HttpException(403, 'Insufficient permissions to access/modify data.');
    }
  }

  public async getSessions(userId: number): Promise<SessionsShort[]> {
    const sessions = await db.query.sessions.findFirst();
    console.log(sessions);

    const query = `
    SELECT s.id, s.title, g.name, v.version, s.players, g.max_players, s.status FROM sessions s
    INNER JOIN games g ON g.id = game_id_fk
    INNER JOIN versions v ON v.id = version_id_fk
    WHERE admin_id_fk = $1 AND to_be_deleted = FALSE ORDER BY s.created_time;
    `;
    const { rows } = await pg.query(query, [userId]);
    return rows;
  }

  public async getSessionStatic(
    userId: number,
    sessionID: string,
  ): Promise<Pick<SessionData, 'password'> & SessionsShort & Times & { max_players: number; saved: boolean }> {
    const query = `
    SELECT s.title, g.name AS game, v.version, s.admin_id_fk, s.uptime, s.created_time, g.max_players, s.status, s.players,
    EXISTS (
      SELECT 1
      FROM saves sv
      WHERE sv.session_id_fk = s.id
    ) AS saved
    FROM sessions s
    INNER JOIN games g ON g.id = game_id_fk
    INNER JOIN versions v ON v.id = version_id_fk
    WHERE s.id = $1;
    `;
    const { rows } = await pg.query(query, [sessionID]);

    if (rows[0].admin_id_fk !== userId) {
      throw new HttpException(403, 'Insufficient permissions to access data.');
    }

    const logs = await SessionLogs.getAll(sessionID);

    return { ...rows[0], logs, admin_id_fk: undefined };
  }

  public async getSessionStreaming(req: RequestWithUser, res: Response, sessionID: string): Promise<void> {
    await this.checkUserOwnsSession(req.user.id, sessionID);

    const getStats = async () => {
      const { rows } = await pg.query(
        `SELECT status, players, admin_id_fk,
        EXISTS (
          SELECT 1
          FROM saves sv
          WHERE sv.session_id_fk = s.id
        ) AS saved
        FROM sessions s
        WHERE id = $1;`,
        [sessionID],
      );

      const { rows: logs } = await pg.query(`SELECT * FROM logs WHERE session_id_fk = $1;`, [sessionID]);

      return { ...rows[0], logs, admin_id_fk: undefined };
    };

    const intervalId = setInterval(async () => {
      const stats = await getStats();
      res.write(`data: ${JSON.stringify(stats)}\n\n`);
    }, 1000);

    req.on('close', () => {
      clearInterval(intervalId);
      res.end();
    });
  }

  public async getGeneralDataStreaming(userId: number, req: RequestWithUser, res: Response): Promise<void> {
    const getStats = async () => {
      const { rows } = await pg.query(
        `
      SELECT
        SUM(players) AS players, 
        COUNT(*) FILTER (WHERE status = 'online') AS servers_online, 
        COUNT(*) AS total_sessions
      FROM sessions
      WHERE admin_id_fk = $1;
      `,
        [userId],
      );

      return { players: rows[0].players, serversOnline: rows[0].servers_online, totalServers: rows[0].total_sessions };
    };

    const intervalId = setInterval(async () => {
      const stats = await getStats();
      res.write(`data: ${JSON.stringify(stats)}\n\n`);
    }, 1000);

    req.on('close', () => {
      clearInterval(intervalId);
      res.end();
    });
  }

  public async createSession(pref: SessionData, userId: number, socket: WebSocket): Promise<void> {
    // Getting IDs before inserting
    const gameId = (await pg.query('SELECT id FROM games WHERE name = $1;', [pref.game])).rows[0].id;
    if (!gameId) {
      throw new HttpException(500, 'Game not found.');
    }

    const versionId = (await pg.query('SELECT id FROM versions WHERE game_id_fk = $1 AND version = $2;', [gameId, pref.version])).rows[0].id;
    if (!versionId) {
      throw new HttpException(500, 'Version of game not found.');
    }

    // Creating session record in DB
    const { rows } = await pg.query(
      `INSERT INTO sessions(admin_id_fk, game_id_fk, version_id_fk, title, password) VALUES($1, $2, $3, $4, $5) RETURNING id;`,
      [userId, gameId, versionId, pref.title, pref.password],
    );

    const sessionID: string = rows[0].id;
    const reqToBasic = BasicService.create({ game: pref.game, version: pref.version, password: pref.password }, sessionID);
    socket.send(reqToBasic);
  }

  public async switchSessionState(sessionId: string, socket: WebSocket): Promise<void> {
    const { rows } = await pg.query('SELECT status FROM sessions WHERE id = $1;', [sessionId]);
    const status = rows[0].status;
    let nextStatus: SessionStatus | null;
    let socketMsg: string;

    if (isSessionStatusPositive(status)) {
      nextStatus = 'stopping';
      socketMsg = BasicService.stop(sessionId);
    } else {
      nextStatus = 'starting';
      socketMsg = BasicService.start(sessionId);
    }

    socket.send(socketMsg);
    await pg.query('UPDATE sessions SET status = $1 WHERE id = $2;', [nextStatus, sessionId]);
  }

  public async processAction(sessionId: string, userId: number, action: SessionAction, socket: WebSocket): Promise<void> {
    const { rows, rowCount } = await pg.query(
      `SELECT admin_id_fk, status FROM sessions
      WHERE id = $1;`,
      [sessionId],
    );

    // ------------------ Checks ------------------

    if (!rowCount) {
      throw new HttpException(400, 'Wrong session ID!');
    }

    const sessionData = rows[0] as { admin_id_fk: number; status: SessionStatus };

    if (sessionData.admin_id_fk !== userId) {
      throw new HttpException(403, 'Insufficient rights to make an action!');
    }

    // ------------------ Action Logic ------------------
    const updateSessionStatus = (status: SessionStatus, id: string) => pg.query('UPDATE sessions SET status = $1 WHERE id = $2;', [status, id]);

    const switchSession = async () => {
      let nextStatus: SessionStatus | null;
      let actionPrecise = '';
      if (sessionData.status === 'online') {
        nextStatus = 'stopping';
        actionPrecise = 'STOP';
      } else if (sessionData.status === 'stopped' || sessionData.status === 'crashed') {
        nextStatus = 'starting';
        actionPrecise = 'START';
      }

      // If state is intermediary (starting/stopping) - do nothing.
      if (!nextStatus) return;

      await updateSessionStatus(nextStatus, sessionId);
      socket.send(JSON.stringify({ type: actionPrecise, sessionId }));
    };

    const restartSession = async () => {
      await updateSessionStatus('starting', sessionId);
      socket.send(JSON.stringify({ type: 'RESTART', sessionId }));
    };

    const removeSession = async () => {
      await updateSessionStatus('stopping', sessionId);
      await pg.query('UPDATE sessions SET to_be_deleted = TRUE WHERE id = $1;', [sessionId]);
      socket.send(JSON.stringify({ type: 'STOP', sessionId }));
    };

    switch (action) {
      case 'switch':
        await switchSession();
        break;
      case 'restart':
        await restartSession();
        break;
      case 'delete':
        await removeSession();
        break;
    }
  }
}
