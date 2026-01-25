import { HttpException } from '@/exceptions/httpException';
import { RequestWithUser } from '@/interfaces/auth.interface';
import app from '@/server';
import { ServersService } from '@/services/servers.service';
import { NextFunction, Response } from 'express';
import Container from 'typedi';

export class ServersController {
  public servers = Container.get(ServersService);

  public getServers = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const servers = await this.servers.getServers(req.user.id);

      res.status(200).json(servers);
    } catch (e) {
      next(e);
    }
  };

  public switchServerState = async (req: RequestWithUser, res: Response, next: NextFunction): Promise<void> => {
    try {
      const socket = app.getSocket();
      const sessionId = req.body.id as number | null;

      if (!sessionId) {
        throw new HttpException(400, 'Server ID is missing!');
      }
      await this.servers.switchServerState(sessionId, socket);

      res.send('ok');
    } catch (e) {
      next(e);
    }
  };
}
