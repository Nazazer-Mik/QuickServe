import { RequestWithUser } from '@/interfaces/auth.interface';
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
}
