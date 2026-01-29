import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import SessionData from '@/interfaces/sessions.interface';
import app from '@/server';
import { SessionsService } from '@/services/sessions.service';
import { NextFunction, Response } from 'express';
import Container from 'typedi';

export class SessionsController {
  public sessions = Container.get(SessionsService);

  public getSessions = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const servers = await this.sessions.getSessions(req.user.id);

      res.status(200).json(servers);
    } catch (e) {
      next(e);
    }
  };

  public getSessionStatic = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;
      if (!sessionId) {
        throw new HttpException(400, 'Missing session ID in request.');
      }

      const servers = await this.sessions.getSessionStatic(req.user.id, sessionId);

      res.status(200).json(servers);
    } catch (e) {
      next(e);
    }
  };

  public getSessionStreaming = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;
      if (!sessionId) {
        throw new HttpException(400, 'Missing session ID in request.');
      }

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      let counter = 0;
      const intervalId = setInterval(() => {
        counter++;
        console.log('Message number: ' + counter);
        res.write('data: Message num ' + counter + ' \n\n');
      }, 1000);

      req.on('close', () => {
        console.log('CONNECTION CLOSED');
        clearInterval(intervalId);
        res.end();
      });
    } catch (e) {
      next(e);
    }
  };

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

  public switchSessionState = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const socket = app.getSocket();
      const sessionId = req.body.id as string | null;

      if (!sessionId) {
        throw new HttpException(400, 'Session ID is missing!');
      }
      await this.sessions.switchSessionState(sessionId, socket);

      res.send('ok');
    } catch (e) {
      next(e);
    }
  };
}
