import fs from 'fs';
import pg from '@database';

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

    await pg.query('INSERT INTO saves(session_id_fk, filepath, filename) VALUES($1, $2, $3);', [sessionId, path, filename]);
    return path + filename;
  }
}
