import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import SessionData from '@/interfaces/sessions.interface';
import app from '@/server';
import { SessionsService } from '@/services/sessions.service';
import { NextFunction, Response } from 'express';
import Container from 'typedi';

export class SessionsController {
  public sessions = Container.get(SessionsService);

  public createSession = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const socket = app.getSocket();
      const sessionsDetails = req.body as SessionData;

      if (!sessionsDetails.game || !sessionsDetails.version || !sessionsDetails.title || !sessionsDetails.password) {
        throw new HttpException(400, 'Missing preferences for game creation.');
      }

      await this.sessions.createSession(sessionsDetails, req.user.id, socket);

      res.send('Created');
    } catch (e) {
      next(e);
    }
  };
}
