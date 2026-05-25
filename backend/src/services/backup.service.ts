import fs from 'fs';
import { HttpException } from '@/exceptions/httpException';
import { BackupPath } from '@/interfaces/backups.interface';
import db from '@/database/init';
import { saves } from '@/database/schema';
import { desc, eq } from 'drizzle-orm';
import { logger } from '@/utils/logger';

const DIRNAME = '/quickserve-data/backups';

export class BackupService {
  private static checkCreateFolder(folder: string): boolean {
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
      return true;
    }

    return false;
  }

  public static checkCreateBackupFolder() {
    if (this.checkCreateFolder(DIRNAME)) logger.info('Backup directory created!');
  }

  public static async createBackupRecord(userId: number, sessionId: string, filename: string): Promise<string> {
    const path = `${DIRNAME}/${userId}/${sessionId}/`;
    this.checkCreateFolder(path);
    const modifiedFilename = `${new Date().toISOString()}-${filename}`;

    await db.insert(saves).values({ sessionId, filepath: path, filename: modifiedFilename });
    return path + modifiedFilename;
  }

  public static async getLatestBackupPath(sessionId: string): Promise<BackupPath> {
    const [path] = await db
      .select({ filepath: saves.filepath, filename: saves.filename })
      .from(saves)
      .where(eq(saves.sessionId, sessionId))
      .orderBy(desc(saves.createdTime))
      .limit(1);

    if (!path) {
      throw new HttpException(400, 'Incorrect session ID!');
    }

    return path;
  }
}
