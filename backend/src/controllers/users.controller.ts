import { RequestWithUser } from '@/interfaces/auth.interface';
import UsersService from '@/services/users.service';
import { NextFunction, Response } from 'express';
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
}
