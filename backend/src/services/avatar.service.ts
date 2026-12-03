import db from '@/database/init';
import { users } from '@/database/schema';
import { HttpException } from '@/exceptions/httpException';
import { eq } from 'drizzle-orm';
import * as fs from 'fs';

const DEFAULT_AV_DIR = '/app/src/assets/default_avatars';
const CUSTOM_AV_DIR = '/quickserve-data/avatars';

export class AvatarService {
  private static checkCreateFolder(folder: string): boolean {
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
      return true;
    }

    return false;
  }

  public static allocateRandAvatar() {
    // 9 avatars in total, so [0, 8]
    const randomNum = Math.round(Math.random() * 8);
    return `${DEFAULT_AV_DIR}/ava${randomNum}.png`;
  }

  public static async removePrevAvatar(userId: number) {
    const user = await db.query.users.findFirst({ columns: { avatar: true }, where: eq(users.id, userId) });
    if (!user || !user.avatar) {
      throw new HttpException(404, `User with id ${userId} doesn't exist or has no avatar!`);
    }

    const location = user.avatar;
    if (location.includes(DEFAULT_AV_DIR)) {
      return;
    }

    fs.unlink(location, e => console.error(e));
  }

  public static async createNewAvatarRecord(filename: string, userId: number) {
    this.checkCreateFolder(CUSTOM_AV_DIR);
    const newLocation = `${CUSTOM_AV_DIR}/${userId}_${filename}`;
    await db.update(users).set({ avatar: newLocation }).where(eq(users.id, userId));
    return newLocation;
  }
}
