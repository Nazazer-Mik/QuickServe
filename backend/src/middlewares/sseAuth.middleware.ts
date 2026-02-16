import { RequestWithUser } from '@/interfaces/auth.interface';
import TokenService from '@/services/token.service';
import { NextFunction, Response } from 'express';
import { HttpException } from '@/exceptions/httpException';
import db from '@/database/init';
import { eq } from 'drizzle-orm';
import { users } from '@/database/schema';

export const SseAuthMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  try {
    const cookie = req.cookies['Authorization'];

    if (cookie) {
      const { email } = await TokenService.validateRefreshToken(cookie);
      const user = await db.query.users.findFirst({ columns: { id: true, username: true, email: true }, where: eq(users.email, email) });

      if (user) {
        req.user = user;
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
