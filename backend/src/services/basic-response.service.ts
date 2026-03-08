import { WSException } from '@/exceptions/wsException';
import { isUUID } from 'class-validator';
import { rm } from 'fs/promises';
import { SessionLogs } from './session-logs.service';
import db from '@/database/init';
import { saves, sessions } from '@/database/schema';
import { eq } from 'drizzle-orm';

export class BasicResponseService {
  private static checkIdFormat(id: string) {
    if (!isUUID(id)) {
      throw new WSException('INCOMING', `Invalid format of session ID: ${id}. Expected UUID.`);
    }
  }

  private static checkIdExists(id: string, returnedId: string | null, action: string) {
    if (!returnedId) {
      throw new WSException('INCOMING', `Invalid session ID for ${action} server: ${id}`);
    }
  }

  public static async startSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const [{ id }] = await db.update(sessions).set({ status: 'online' }).where(eq(sessions.id, sessionId)).returning({ id: sessions.id });
    this.checkIdExists(sessionId, id, 'starting');
  }

  public static async crashSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const [{ id }] = await db.update(sessions).set({ status: 'crashed' }).where(eq(sessions.id, sessionId)).returning({ id: sessions.id });
    this.checkIdExists(sessionId, id, 'crashing');
  }

  public static async stopSession(sessionId: string) {
    this.checkIdFormat(sessionId);

    const [{ id, toBeDeleted }] = await db
      .update(sessions)
      .set({ status: 'stopped' })
      .where(eq(sessions.id, sessionId))
      .returning({ id: sessions.id, toBeDeleted: sessions.toBeDeleted });
    this.checkIdExists(sessionId, id, 'stopping');

    if (toBeDeleted === false) {
      return;
    }

    // --- Proceeding if session needs to be deleted ---
    // Deleting backups from drive
    const [backups] = await db.select({ filepath: saves.filepath }).from(saves).where(eq(saves.sessionId, sessionId)).groupBy(saves.filepath);

    if (backups && backups[0].filepath) {
      const backupDir = backups[0].filepath;
      await rm(backupDir, { recursive: true, force: true });
    }

    // Removing general session record and backup records (CASCADE)
    await db.delete(sessions).where(eq(sessions.id, sessionId));
  }

  public static async addLog(sessionId: string, compositeMsg: string) {
    this.checkIdFormat(sessionId);

    // Removing \n from messages, as send by basic
    const cleanMsg = compositeMsg.replace('\n', '');

    await SessionLogs.create(sessionId, 'info', cleanMsg);
  }
}
