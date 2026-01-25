import { ServersController } from '@/controllers/servers.controller';
import { Routes } from '@/interfaces/routes.interface';
import { AuthMiddleware } from '@/middlewares/auth.middleware';
import { Router } from 'express';

export class ServersRoute implements Routes {
  public router = Router();
  public servers = new ServersController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get('/servers', AuthMiddleware, this.servers.getServers);
    this.router.put('/servers/switch', AuthMiddleware, this.servers.switchServerState);
  }
}
