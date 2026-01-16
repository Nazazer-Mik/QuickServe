import { Routes } from '@/interfaces/routes.interface';
import { Router } from 'express';

export class GamesRoute implements Routes {
  public router = Router();
  //   public games = new void();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    //
  }
}
