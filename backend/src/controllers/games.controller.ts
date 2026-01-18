import { GamesService } from '@/services/games.service';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class GamesController {
  public games = Container.get(GamesService);

  public getGames = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const games = await this.games.getAllGames();
      res.status(200).json(games);
    } catch (e) {
      next(e);
    }
  };

  public getVersions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const versions = await this.games.getAllVersions();
      res.status(200).json(versions);
    } catch (e) {
      next(e);
    }
  };
}
