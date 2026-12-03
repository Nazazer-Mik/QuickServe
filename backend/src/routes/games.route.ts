import { GamesController } from '@/controllers/games.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware, withAuthenticatedUser } from '@/middlewares/auth.middleware';
import { Router } from 'express';

export class GamesRoute implements Routes {
  public router = Router();
  public games = new GamesController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get('/games', AuthMiddleware, withAuthenticatedUser(this.games.getGames));
    this.router.get('/versions', AuthMiddleware, withAuthenticatedUser(this.games.getVersions));
  }
}
