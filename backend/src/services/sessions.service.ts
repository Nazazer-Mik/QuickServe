import SessionData from '@/interfaces/sessions.interface';
import { Service } from 'typedi';
import pg from '@database';
import { HttpException } from '@/exceptions/httpException';
import { WebSocket } from 'ws';
import { BasicService } from './basic.service';

@Service()
export class SessionsService {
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
}
