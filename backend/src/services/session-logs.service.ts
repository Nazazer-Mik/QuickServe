import pg from '@database';

export class SessionLogs {
  public static async create(sessionId: string, level: string, message: string) {
    await pg.query('INSERT INTO logs(session_id_fk, level, message) VALUES($1, $2, $3);', [sessionId, level, message]);
  }
}
