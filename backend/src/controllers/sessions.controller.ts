import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import SessionData, { SessionAction } from '@/interfaces/sessions.interface';
import app from '@/server';
import { BackupService } from '@/services/backup.service';
import { SessionsService } from '@/services/sessions.service';
import { NextFunction, Response } from 'express';
import { UploadedFile } from 'express-fileupload';
import Container from 'typedi';

export class SessionsController {
  public sessions = Container.get(SessionsService);

  public getSessions = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessions = await this.sessions.getSessions(Number(req.user.id));

      res.status(200).json(sessions);
    } catch (e) {
      next(e);
    }
  };

  public getSessionStatic = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;

      const server = await this.sessions.getSessionStatic(Number(req.user.id), sessionId);

      res.status(200).json(server);
    } catch (e) {
      next(e);
    }
  };

  public getSessionStreaming = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      await this.sessions.getSessionStreaming(req, res, sessionId);
    } catch (e) {
      next(e);
    }
  };

  public getGeneralDataStreaming = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      await this.sessions.getGeneralDataStreaming(Number(req.user.id), req, res);
    } catch (e) {
      next(e);
    }
  };

  public processAction = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const socket = app.getSocket();
      const sessionId = req.params.id;
      const action = req.body.action as SessionAction;

      if (!action) {
        throw new HttpException(400, 'Missing action type!');
      }

      await this.sessions.processAction(sessionId, Number(req.user.id), action, socket);

      res.send('OK');
    } catch (e) {
      next(e);
    }
  };

  public uploadSave = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;

      if (!req.files) {
        throw new HttpException(400, 'No files were uploaded!');
      }

      await this.sessions.checkUserOwnsSession(Number(req.user.id), sessionId);

      const saveFile = req.files.saveFile as UploadedFile;
      const filePath = await BackupService.createBackupRecord(Number(req.user.id), sessionId, saveFile.name);
      saveFile.mv(filePath, err => {
        if (err) {
          throw new HttpException(500, 'Something went wrong when saving the file!');
        }
      });

      res.send('OK');
    } catch (e) {
      next(e);
    }
  };

  public downloadSave = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;

      await this.sessions.checkUserOwnsSession(Number(req.user.id), sessionId);
      const fileData = await BackupService.getLatestBackupPath(sessionId);

      res.setHeader('Access-Control-Expose-Headers', 'Content-Disposition');
      res.download(fileData.filepath + fileData.filename, fileData.filename);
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

      const id = await this.sessions.createSession(sessionsDetails, Number(req.user.id), socket);

      res.json({ id });
    } catch (e) {
      next(e);
    }
  };

  public createSessionProgress = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionId = req.params.id;

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      await this.sessions.creationProgressSse(req, res, sessionId);
    } catch (e) {
      next(e);
    }
  };

  public switchSessionState = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const socket = app.getSocket();
      const sessionId = req.body.id as string | null;

      if (!sessionId) {
        throw new HttpException(400, 'Missing session id!');
      }
      
      await this.sessions.switchSessionState(sessionId, socket);

      res.send('ok');
    } catch (e) {
      next(e);
    }
  };
}
