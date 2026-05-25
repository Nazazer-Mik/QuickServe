import db from '@/database/init';
import { users } from '@/database/schema';
import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import UsersService from '@/services/users.service';
import { eq } from 'drizzle-orm';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class UsersController {
  public users = Container.get(UsersService);

  public getGeneralStats = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stats = await this.users.getGeneralStats(req.user);
      res.status(200).json(stats);
    } catch (e) {
      next(e);
    }
  };

  public getAvatar = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const email = req.user.email;
      const userObj = (await db.select({ dir: users.avatar }).from(users).where(eq(users.email, email)))[0];

      if (!userObj) {
        throw new HttpException(400, "User with such email doesn't exist.");
      }

      res.sendFile(userObj.dir);
    } catch (e) {
      next(e);
    }
  };
}
