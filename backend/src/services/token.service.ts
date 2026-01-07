import { JWT_ACCESS_KEY, JWT_REFRESH_KEY } from '@/config';
import { User } from '@/interfaces/users.interface';
import jwt from 'jsonwebtoken';
import pg from '@database';
import { Tokens } from '@/interfaces/tokens.interface';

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
    await pg.query('UPDATE users SET refresh_token=$1 WHERE email=$2;', [refreshToken, email]);
  }

  static async removeToken(email: string) {
    await pg.query('UPDATE users SET "refresh_token" = null WHERE "email" = $1', [email]);
  }

  //   static async validateAccessToken(token: string) {
  //     try {
  //       return await jwt.verify(token, process.env.JWT_ACCESS_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  //   static async validateRefreshToken(token: string) {
  //     try {
  //       return await jwt.verify(token, process.env.JWT_REFRESH_KEY as string);
  //     } catch (e) {
  //       return null;
  //     }
  //   }

  static #generateAccessToken(payload: User) {
    return jwt.sign(payload, JWT_ACCESS_KEY, {
      expiresIn: '30m',
    });
  }
}

export default TokenService;
