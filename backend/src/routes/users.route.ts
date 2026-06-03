import { UsersController } from '@/controllers/users.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware } from '@/middlewares/auth.middleware';
import { FileExtensionMiddleware } from '@/middlewares/fileExtension.middleware';
import { FileSizeMiddleware } from '@/middlewares/fileSizeLimiter.middleware';
import { Router } from 'express';

export class UsersRoute implements Routes {
  public router = Router();
  public games = new UsersController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get('/profile', AuthMiddleware, this.games.getGeneralStats);
    this.router.get('/profile/avatar', AuthMiddleware, this.games.getAvatar);
    this.router.post('/profile/avatar', AuthMiddleware, FileSizeMiddleware, FileExtensionMiddleware, this.games.setAvatar);
  }
}
