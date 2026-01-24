import SessionData from '@/interfaces/sessions.interface';
import { SessionsService } from '@/services/sessions.service';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class SessionsController {
  public sessions = Container.get(SessionsService);

  public createSession = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const sessionsDetails = req.body as SessionData;
      console.log(sessionsDetails);

      //   const games = await this.games.getAllGames();
      // INSERT INTO sessions(admin_id_fk, game_id_fk, version_id_fk, password) VALUES(10, 1, 3, 'psk');

      res.send('OK');
    } catch (e) {
      next(e);
    }
  };
}
