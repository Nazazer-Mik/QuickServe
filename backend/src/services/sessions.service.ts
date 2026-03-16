import SessionData, { SessionAction, SessionStatus, SessionStatusPositive } from '@/interfaces/sessions.interface';
import { Service } from 'typedi';
import { HttpException } from '@/exceptions/httpException';
import { WebSocket } from 'ws';
import { BasicService } from './basic.service';
import Game from '@/interfaces/games.interface';
import { RequestWithUser } from '@/interfaces/auth.interface';
import { Response } from 'express';
import { SessionLogs } from './session-logs.service';
import db from '@/database/init';
import { games, logs, saves, sessions, versions } from '@/database/schema';
import { and, desc, eq, exists, sql, sum } from 'drizzle-orm';
import { length } from 'class-validator';

interface SessionsShort extends Omit<Game, 'id'> {
  id: string;
  title: string;
  version: string;
  players: number;
  status: string;
}

function isSessionStatusPositive(status: string): status is SessionStatusPositive {
  return status === 'creating' || status === 'starting' || status === 'online';
}

@Service()
export class SessionsService {
  public async checkUserOwnsSession(userId: number, sessionId: string) {
    const record = await db.query.sessions.findFirst({ columns: { adminId: true }, where: eq(sessions.id, sessionId) });

    if (!record) {
      throw new HttpException(400, 'Wrong session ID.');
    }

    if (record.adminId !== userId) {
      throw new HttpException(403, 'Insufficient permissions to access data.');
    }
  }

  public async getSessions(userId: number): Promise<SessionsShort[]> {
    const res = await db
      .select({
        id: sessions.id,
        title: sessions.title,
        name: games.name,
        version: versions.version,
        players: sessions.players,
        maxPlayers: games.maxPlayers,
        status: sessions.status,
      })
      .from(sessions)
      .innerJoin(games, eq(sessions.gameId, games.id))
      .innerJoin(versions, eq(sessions.versionId, versions.id))
      .where(and(eq(sessions.adminId, userId), eq(sessions.toBeDeleted, false)))
      .orderBy(desc(sessions.createdTime));

    return res;
  }

  public async getSessionStatic(userId: number, sessionID: string) {
    await this.checkUserOwnsSession(userId, sessionID);

    const [res] = await db
      .select({
        title: sessions.title,
        game: games.name,
        version: versions.version,
        adminId: sessions.adminId,
        uptime: sessions.uptime,
        createdTime: sessions.createdTime,
        maxPlayers: games.maxPlayers,
        status: sessions.status,
        players: sessions.players,
        saved: exists(
          db
            .select({ one: sql`1` })
            .from(saves)
            .where(eq(saves.sessionId, sessions.id)),
        ),
      })
      .from(sessions)
      .innerJoin(games, eq(sessions.gameId, games.id))
      .innerJoin(versions, eq(sessions.versionId, versions.id))
      .where(eq(sessions.id, sessionID));

    const logs = await SessionLogs.getAll(sessionID);

    return { ...res, logs };
  }

  public async getSessionStreaming(req: RequestWithUser, res: Response, sessionID: string): Promise<void> {
    await this.checkUserOwnsSession(req.user.id, sessionID);

    const getStats = async () => {
      const [res] = await db
        .select({
          status: sessions.status,
          players: sessions.players,
          saved: exists(
            db
              .select({ one: sql`1` })
              .from(saves)
              .where(eq(saves.sessionId, sessions.id)),
          ),
        })
        .from(sessions)
        .where(eq(sessions.id, sessionID));

      const logs = await SessionLogs.getAll(sessionID);

      return { ...res, logs };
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
      const [res] = await db
        .select({
          players: sum(sessions.players),
          serversOnline: sql<number>`COUNT(*) FILTER (WHERE status = 'online') AS servers_online`,
          totalServers: sql<number>`COUNT(*) AS total_sessions`,
        })
        .from(sessions)
        .where(eq(sessions.adminId, userId));

      const latestLogs = (
        await db
          .select({ id: logs.id, level: logs.level, message: logs.message, createdTime: logs.createdTime })
          .from(logs)
          .innerJoin(sessions, eq(sessions.id, logs.sessionId))
          .where(eq(sessions.adminId, userId))
          .orderBy(desc(logs.createdTime))
          .limit(4)
      ).reverse();

      return { ...res, logs: latestLogs };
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

  public async createSession(pref: SessionData, userId: number, socket: WebSocket): Promise<string> {
    // Getting IDs before inserting
    const { id: gameId } = await db.query.games.findFirst({ columns: { id: true }, where: eq(games.name, pref.game) });
    if (!gameId) {
      throw new HttpException(500, 'Game not found.');
    }

    const { id: versionId } = await db.query.versions.findFirst({
      columns: { id: true },
      where: and(eq(versions.gameId, gameId), eq(versions.version, pref.version)),
    });
    if (!versionId) {
      throw new HttpException(500, 'Version of game not found.');
    }

    // Creating session record in DB
    const [{ id: sessionID }] = await db
      .insert(sessions)
      .values({ adminId: userId, gameId, versionId, title: pref.title, password: pref.password })
      .returning({ id: sessions.id });

    // Notifying Basic of changes
    const reqToBasic = BasicService.create({ game: pref.game, version: pref.version, password: pref.password }, sessionID);
    // socket.send(reqToBasic);

    return sessionID;
  }

  public async creationProgressSse(req: RequestWithUser, res: Response, sessionId: string): Promise<void> {
    const getProgress = async () => {
      // Count progress here based on logs and find link if one was generated
      let progress = 0;
      let link = '';

      const logs = '$> [20:24]    1.252 Info ServerRouter.cpp:547: Own address is IP ADDR:({46.150.78.85:29729}) (confirmed by pingpong4)';

      //Descending order
      const factorioRegExps = {
        100: /Own address is IP ADDR:\(\{(\d{1,3}(?:\.\d{1,3}){3}):(\d+)\}\) \(confirmed by pingpong(\d+)\)/,
      };
      const IP_PORT_MASK = /(\d{1,3}(?:\.\d{1,3}){3}:\d+)/;

      for (const k in factorioRegExps) {
        if (logs.match(factorioRegExps[k])) {
          progress = Number(k);

          if (progress === 100) {
            const matches = logs.match(IP_PORT_MASK);
            link = matches[matches.length - 1];
            break;
          }
        }
      }

      return {
        progress,
        link,
      };
    };

    const intervalId = setInterval(async () => {
      const stats = await getProgress();
      res.write(`data: ${JSON.stringify(stats)}\n\n`);
    }, 500);

    req.on('close', () => {
      clearInterval(intervalId);
      res.end();
    });
  }

  public async switchSessionState(sessionId: string, socket: WebSocket): Promise<void> {
    const { status } = await db.query.sessions.findFirst({ where: eq(sessions.id, sessionId) });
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
    await db.update(sessions).set({ status: nextStatus }).where(eq(sessions.id, sessionId));
  }

  public async processAction(sessionId: string, userId: number, action: SessionAction, socket: WebSocket): Promise<void> {
    const session = await db.query.sessions.findFirst({ columns: { adminId: true, status: true }, where: eq(sessions.id, sessionId) });

    // ------------------ Checks ------------------

    if (!session) {
      throw new HttpException(400, 'Wrong session ID!');
    }

    if (session.adminId !== userId) {
      throw new HttpException(403, 'Insufficient rights to make an action!');
    }

    // ------------------ Action Logic ------------------
    const updateSessionStatus = async (status: SessionStatus, id: string) => await db.update(sessions).set({ status }).where(eq(sessions.id, id));

    const restartSession = async () => {
      const socketMsg = BasicService.restart(sessionId);
      await updateSessionStatus('starting', sessionId);
      socket.send(socketMsg);
    };

    const removeSession = async () => {
      const socketMsg = BasicService.remove(sessionId);
      await updateSessionStatus('stopping', sessionId);
      await db.update(sessions).set({ toBeDeleted: true }).where(eq(sessions.id, sessionId));
      socket.send(socketMsg);
    };

    switch (action) {
      case 'switch':
        // If state is intermediary (starting/stopping) - do nothing.
        if (session.status === 'online' || session.status === 'stopped' || session.status === 'crashed') {
          await this.switchSessionState(sessionId, socket);
        }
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
