import { Service } from 'typedi';
import pg from '@database';
import Game from '@/interfaces/games.interface';
import { SessionStatus, SessionStatusPositive } from '@/interfaces/sessions.interface';
import { WebSocket } from 'ws';
import { BasicService } from './basic.service';

interface ServersShort extends Game {
  title: string;
  version: string;
  players: number;
  status: string;
}

function isServerStatusPositive(status: SessionStatus): status is SessionStatusPositive {
  return status === 'creating' || status === 'starting' || status === 'online';
}

@Service()
export class ServersService {
  public async getServers(userId: number): Promise<ServersShort[]> {
    const query = `
    SELECT s.id, s.title, g.name, v.version, s.players, g.max_players, s.status FROM sessions s
    INNER JOIN games g ON g.id = game_id_fk
    INNER JOIN versions v ON v.id = version_id_fk
    WHERE admin_id_fk = $1 ORDER BY s.created_time;
    `;
    const { rows } = await pg.query(query, [userId]);
    return rows;
  }

  public async switchServerState(sessionId: number, socket: WebSocket): Promise<void> {
    const { rows } = await pg.query('SELECT status FROM sessions WHERE id = $1;', [sessionId]);
    const status = rows[0].status;
    let nextStatus: SessionStatus | null;
    let socketMsg: string;

    if (isServerStatusPositive(status)) {
      nextStatus = 'stopping';
      socketMsg = BasicService.stop(sessionId);
    } else {
      nextStatus = 'starting';
      socketMsg = BasicService.start(sessionId);
    }

    socket.send(socketMsg);
    await pg.query('UPDATE sessions SET status = $1 WHERE id = $2;', [nextStatus, sessionId]);
  }
}
