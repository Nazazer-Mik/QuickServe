import { RequestWithUser } from '@/interfaces/auth.interface';
import TokenService from '@/services/token.service';
import { NextFunction, Response } from 'express';
import pg from '@database';
import { HttpException } from '@/exceptions/httpException';

export const SseAuthMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  try {
    const cookie = req.cookies['Authorization'];

    if (cookie) {
      const { email } = await TokenService.validateRefreshToken(cookie);
      const { rows, rowCount } = await pg.query(
        `
        SELECT
          "id",
          "username",
          "email"
        FROM
          users
        WHERE
          "email" = $1
      `,
        [email],
      );

      if (rowCount) {
        req.user = rows[0];
        next();
      } else {
        next(new HttpException(401, 'No user found via token'));
      }
    } else {
      next(new HttpException(401, 'Refresh token is missing'));
    }
  } catch (error) {
    next(new HttpException(401, 'Corrupted authentication token'));
  }
};
