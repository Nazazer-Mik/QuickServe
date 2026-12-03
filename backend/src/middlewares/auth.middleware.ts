import { NextFunction, Request, Response } from 'express';
import { HttpException } from '@exceptions/httpException';
import { RequestWithUser } from '@interfaces/auth.interface';
import TokenService from '@/services/token.service';
import db from '@/database/init';
import { eq } from 'drizzle-orm';
import { users } from '@/database/schema';

const getAuthorization = (req: Request) => {
  // const cookie = req.cookies['Authorization'];
  // if (cookie) return cookie;

  const header = req.header('Authorization');
  if (header) return header.split('Bearer ')[1];

  return null;
};

export const AuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const Authorization = getAuthorization(req);

    if (Authorization) {
      const { email } = await TokenService.validateAccessToken(Authorization);
      const user = await db.query.users.findFirst({ columns: { id: true, username: true, email: true }, where: eq(users.email, email) });

      if (user) {
        req.user = user;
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

type AuthenticatedHandler = (req: RequestWithUser, res: Response, next: NextFunction) => void | Promise<void>;

const isRequestWithUser = (req: Request): req is RequestWithUser => req.user !== undefined;

export const withAuthenticatedUser = (handler: AuthenticatedHandler) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!isRequestWithUser(req)) {
      next(new HttpException(401, 'Authentication required'));
      return;
    }

    try {
      void Promise.resolve(handler(req, res, next)).catch(next);
    } catch (error) {
      next(error);
    }
  };
};
