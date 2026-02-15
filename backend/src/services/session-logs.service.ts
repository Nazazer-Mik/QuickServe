import db from '@/database/init';
import { logs } from '@/database/schema';
import { SessionLog } from '@/interfaces/session-logs.interface';
import { asc, eq } from 'drizzle-orm';

export class SessionLogs {
  public static async create(sessionId: string, level: string, message: string) {
    await db.insert(logs).values({ sessionId, level, message });
  }

  public static async getAll(sessionId: string): Promise<Omit<SessionLog, 'sessionId'>[]> {
    const res = await db
      .select({ id: logs.id, level: logs.level, message: logs.message, createdTime: logs.createdTime })
      .from(logs)
      .where(eq(logs.sessionId, sessionId))
      .orderBy(asc(logs.createdTime));

    return res;
  }
}
