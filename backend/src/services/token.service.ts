import { JWT_ACCESS_KEY, JWT_REFRESH_KEY } from '@/config';
import { User } from '@/interfaces/users.interface';
import jwt from 'jsonwebtoken';
import { Tokens } from '@/interfaces/tokens.interface';
import db from '@/database/init';
import { users } from '@/database/schema';
import { eq } from 'drizzle-orm';

class TokenService {
  static generateTokens(payload: User): Tokens {
    const accessToken = this.#generateAccessToken(payload);
    const refreshToken = jwt.sign(payload, JWT_REFRESH_KEY, {
      expiresIn: '7d',
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  static async saveToken(email: string, refreshToken: string) {
    await db.update(users).set({ refreshToken }).where(eq(users.email, email));
  }

  static async removeToken(email: string) {
    await db.update(users).set({ refreshToken: null }).where(eq(users.email, email));
  }

  static async validateAccessToken(token: string): Promise<User> {
    try {
      const user = (await jwt.verify(token, JWT_ACCESS_KEY)) as User;
      return user;
    } catch (e) {
      throw new Error('Invalid access token');
    }
  }

  static async validateRefreshToken(token: string): Promise<User> {
    try {
      const user = (await jwt.verify(token, JWT_REFRESH_KEY)) as User;
      return user;
    } catch (e) {
      throw new Error('Invalid refresh token');
    }
  }

  static #generateAccessToken(payload: User) {
    return jwt.sign(payload, JWT_ACCESS_KEY, {
      expiresIn: '30m',
    });
  }
}

export default TokenService;
