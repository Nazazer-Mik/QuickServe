import { NextFunction, Response } from 'express';
import pg from '@database';
import { HttpException } from '@exceptions/httpException';
import { RequestWithUser } from '@interfaces/auth.interface';
import TokenService from '@/services/token.service';

const getAuthorization = req => {
  // const cookie = req.cookies['Authorization'];
  // if (cookie) return cookie;

  const header = req.header('Authorization');
  if (header) return header.split('Bearer ')[1];

  return null;
};

export const AuthMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  try {
    const Authorization = getAuthorization(req);

    if (Authorization) {
      const { email } = await TokenService.validateAccessToken(Authorization);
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
        next(new HttpException(401, 'Wrong authentication token'));
      }
    } else {
      next(new HttpException(401, 'Authentication token missing'));
    }
  } catch (error) {
    next(new HttpException(401, 'Corrupted authentication token'));
  }
};
