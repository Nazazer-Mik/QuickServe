import db from '@/database/init';
import { sessions, users } from '@/database/schema';
import { User } from '@/interfaces/users.interface';
import { eq } from 'drizzle-orm';
import { Service } from 'typedi';

@Service()
export class UsersService {
  public async getGeneralStats(user: User) {
    const userDb = await db.query.users.findFirst({ where: eq(users.email, user.email) });
    if (!userDb) {
      throw new Error('User not found in database.');
    }

    const userSessions = await db.query.sessions.findMany({ where: eq(sessions.adminId, userDb.id) });
    const totalPlaytime: number = userSessions.length === 0 ? 0 : userSessions.map(s => s.uptime).reduce((acc, curr) => acc + curr);

    let playtimeStr = '';
    if (totalPlaytime == 0) {
      playtimeStr = 'none';
    } else if (totalPlaytime < 60) {
      playtimeStr = `${totalPlaytime} minutes`;
    } else {
      playtimeStr = `${Math.ceil(totalPlaytime / 60)} hours`;
    }

    return {
      username: userDb.username,
      email: userDb.email,
      createdTime: userDb.createdTime,
      totalPlaytime: playtimeStr,
    };
  }
}

export default UsersService;
