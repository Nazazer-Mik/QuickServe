import { WSException } from '@/exceptions/wsException';
import pg from '@database';
import { isUUID } from 'class-validator';
import { rm } from 'fs/promises';
import { SessionLogs } from './session-logs.service';

export class BasicResponseService {
  private static checkIdFormat(id: string) {
    if (!isUUID(id)) {
      throw new WSException('INCOMING', `Invalid format of session ID: ${id}. Expected UUID.`);
    }
  }

  private static checkIdExists(id: string, rowCount: number, action: string) {
    if (rowCount === 0) {
      throw new WSException('INCOMING', `Invalid session ID for ${action} server: ${id}`);
    }
  }

  public static async startSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const { rowCount } = await pg.query("UPDATE sessions SET status = 'online' WHERE id = $1 RETURNING id;", [sessionId]);
    this.checkIdExists(sessionId, rowCount, 'starting');
  }

  public static async crashSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const { rowCount } = await pg.query("UPDATE sessions SET status = 'crashed' WHERE id = $1 RETURNING id;", [sessionId]);
    this.checkIdExists(sessionId, rowCount, 'crashing');
  }

  public static async stopSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const { rows: record, rowCount } = await pg.query("UPDATE sessions SET status = 'stopped' WHERE id = $1 RETURNING to_be_deleted;", [sessionId]);
    this.checkIdExists(sessionId, rowCount, 'stopping');

    if (record[0].to_be_deleted === false) {
      return;
    }

    // --- Proceeding if session needs to be deleted ---
    // Deleting backups from drive
    const { rows: backups } = await pg.query(`SELECT filepath AS dir FROM saves WHERE session_id_fk = $1 GROUP BY dir;`, [sessionId]);
    const backupDir = backups[0].dir;

    if (backupDir) {
      await rm(backupDir, { recursive: true, force: true });
    }

    // Removing general session record and backup records (CASCADE)
    await pg.query('DELETE FROM sessions WHERE id = $1;', [sessionId]);
  }

  public static async addLog(sessionId: string, compositeMsg: string) {
    this.checkIdFormat(sessionId);

    // Removing \n from messages, as send by basic
    const cleanMsg = compositeMsg.replace('\n', '');

    await SessionLogs.create(sessionId, 'info', cleanMsg);
  }
}
