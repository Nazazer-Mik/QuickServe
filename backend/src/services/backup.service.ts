import fs from 'fs';
import pg from '@database';
import { HttpException } from '@/exceptions/httpException';
import { BackupPath } from '@/interfaces/backups.interface';

const DIRNAME = '/quickserve-backups';

export class BackupService {
  private static checkCreateFolder(folder: string): boolean {
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
      return true;
    }

    return false;
  }

  public static checkCreateBackupFolder() {
    if (this.checkCreateFolder(DIRNAME)) console.log('Backup directory created!');
  }

  public static async createBackupRecord(userId: number, sessionId: string, filename: string): Promise<string> {
    const path = `${DIRNAME}/${userId}/${sessionId}/`;
    this.checkCreateFolder(path);
    const modifiedFilename = `${new Date().toISOString()}-${filename}`;

    await pg.query('INSERT INTO saves(session_id_fk, filepath, filename) VALUES($1, $2, $3);', [sessionId, path, modifiedFilename]);
    return path + modifiedFilename;
  }

  public static async getLatestBackupPath(sessionId: string): Promise<BackupPath> {
    const { rows, rowCount } = await pg.query('SELECT filepath, filename FROM saves WHERE session_id_fk = $1 ORDER BY created_time DESC LIMIT 1;', [
      sessionId,
    ]);

    if (!rowCount) {
      throw new HttpException(400, 'Incorrect session ID!');
    }

    return rows[0];
  }
}
