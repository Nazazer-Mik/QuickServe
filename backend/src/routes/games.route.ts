import { GamesController } from '@/controllers/games.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware } from '@/middlewares/auth.middleware';
import { Router } from 'express';

export class GamesRoute implements Routes {
  public router = Router();
  public games = new GamesController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get('/games', AuthMiddleware, this.games.getGames);
    this.router.get('/versions', AuthMiddleware, this.games.getVersions);
  }
}
