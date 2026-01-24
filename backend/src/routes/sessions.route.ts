import { SessionsController } from '@/controllers/sessions.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware } from '@/middlewares/auth.middleware';
import { Router } from 'express';

export class SessionsRoute implements Routes {
  public router = Router();
  public sessions = new SessionsController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post('/sessions', AuthMiddleware, this.sessions.createSession);
  }
}
