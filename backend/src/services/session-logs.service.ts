import { SessionLog } from '@/interfaces/session-logs.interface';
import pg from '@database';

export class SessionLogs {
  public static async create(sessionId: string, level: string, message: string) {
    await pg.query('INSERT INTO logs(session_id_fk, level, message) VALUES($1, $2, $3);', [sessionId, level, message]);
  }

  public static async getAll(sessionId: string): Promise<Omit<SessionLog, 'session_id_fk'>[]> {
    const { rows } = await pg.query('SELECT id, level, message, created_time FROM logs WHERE session_id_fk = $1 ORDER BY created_time ASC;', [
      sessionId,
    ]);
    return rows;
  }
}
