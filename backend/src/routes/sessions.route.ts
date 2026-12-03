import { SessionsController } from '@/controllers/sessions.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware, withAuthenticatedUser } from '@/middlewares/auth.middleware';
import { FileExtensionMiddleware } from '@/middlewares/fileExtension.middleware';
import { FileSizeMiddleware } from '@/middlewares/fileSizeLimiter.middleware';
import { SseAuthMiddleware } from '@/middlewares/sseAuth.middleware';
import { Router } from 'express';

export class SessionsRoute implements Routes {
  public router = Router();
  public sessions = new SessionsController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get('/sessions', AuthMiddleware, withAuthenticatedUser(this.sessions.getSessions));
    this.router.get('/sessions/static/:id', AuthMiddleware, withAuthenticatedUser(this.sessions.getSessionStatic));
    this.router.get('/sessions/streaming/:id', SseAuthMiddleware, withAuthenticatedUser(this.sessions.getSessionStreaming));
    this.router.get(
      '/sessions/creation/streaming/:id',
      SseAuthMiddleware,
      withAuthenticatedUser(this.sessions.createSessionProgress),
    );
    this.router.get('/general-data/streaming', SseAuthMiddleware, withAuthenticatedUser(this.sessions.getGeneralDataStreaming));
    this.router.post('/sessions/action/:id', AuthMiddleware, withAuthenticatedUser(this.sessions.processAction));
    this.router.post(
      '/sessions/upload/:id',
      AuthMiddleware,
      FileSizeMiddleware,
      FileExtensionMiddleware,
      withAuthenticatedUser(this.sessions.uploadSave),
    );
    this.router.get('/sessions/download/:id', AuthMiddleware, withAuthenticatedUser(this.sessions.downloadSave));
    this.router.post('/sessions', AuthMiddleware, withAuthenticatedUser(this.sessions.createSession));
    this.router.put('/sessions/switch', AuthMiddleware, withAuthenticatedUser(this.sessions.switchSessionState));
  }
}
