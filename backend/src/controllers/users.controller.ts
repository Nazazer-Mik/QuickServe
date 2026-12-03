import db from '@/database/init';
import { users } from '@/database/schema';
import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import { AvatarService } from '@/services/avatar.service';
import UsersService from '@/services/users.service';
import { eq } from 'drizzle-orm';
import { NextFunction, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';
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

      res.sendFile(userObj.dir!);
    } catch (e) {
      next(e);
    }
  };

  public setAvatar = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = Number(req.user.id);

      if (!req.files) {
        throw new HttpException(400, 'No files were uploaded!');
      }

      const avatar = req.files.avatar as UploadedFile;
      await AvatarService.removePrevAvatar(userId);
      const newLocation = await AvatarService.createNewAvatarRecord(avatar.name, userId);
      await avatar.mv(newLocation, err => {
        if (err) {
          throw new HttpException(500, 'Something went wrong when saving the file!');
        }
      });

      res.send('OK');
    } catch (e) {
      next(e);
    }
  };
}
