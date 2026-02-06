import 'reflect-metadata';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import hpp from 'hpp';
import morgan from 'morgan';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { NODE_ENV, PORT, LOG_FORMAT, ORIGIN, CREDENTIALS, WS_PORT, WS_ADDRESS } from '@config';
import { Routes } from '@interfaces/routes.interface';
import { ErrorMiddleware } from '@middlewares/error.middleware';
import { logger, stream } from '@utils/logger';
import { WebSocket } from 'ws';
import SocketReceiver from './controllers/basic.controller';
import fileUpload from 'express-fileupload';
import { BackupService } from './services/backup.service';

export class App {
  // Standard Express tools
  public app: express.Application;
  public env: string;
  public port: string | number;

  // Socket entity (client type)
  public ws: WebSocket;

  constructor(routes: Routes[]) {
    this.app = express();
    this.env = NODE_ENV || 'development';
    this.port = PORT || 3000;

    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initializeSwagger();
    this.initializeErrorHandling();
    this.initializeSockets();
    BackupService.checkCreateBackupFolder();
  }

  public initializeSockets() {
    try {
      this.ws = new WebSocket(`ws://${WS_ADDRESS}:${WS_PORT}`);

      this.ws.on('open', () => {
        console.log('Connected to Basic!');
      });

      this.ws.on('error', (...msg) => {
        console.log('Error connecting to WebSocket. Message: ' + msg);
      });

      this.ws.on('close', () => {
        console.log('Disconnected from Basic!');
      });

      this.ws.on('message', async (data: Buffer) => {
        try {
          await SocketReceiver.findRoute(data.toString());
        } catch (e) {
          console.log(e);
        }
      });
    } catch (e) {
      console.log(e);
    }
  }

  public listen() {
    this.app.listen(this.port, () => {
      logger.info(`=================================`);
      logger.info(`======= ENV: ${this.env} =======`);
      logger.info(`🚀 App listening on the port ${this.port}`);
      logger.info(`=================================`);
    });

    console.log(`\nConnecting to Basic via address: http://${WS_ADDRESS}:${WS_PORT}\n`);
  }

  public getServer() {
    return this.app;
  }

  public getSocket() {
    return this.ws;
  }

  private initializeMiddlewares() {
    this.app.use(morgan(LOG_FORMAT, { stream }));
    this.app.use(cors({ origin: ORIGIN, credentials: CREDENTIALS }));
    this.app.use(hpp());
    this.app.use(helmet());
    this.app.use(fileUpload());
    this.app.use(
      compression({
        filter: (req, res) => req.headers.accept !== 'text/event-stream',
      }),
    );
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());
  }

  private initializeRoutes(routes: Routes[]) {
    routes.forEach(route => {
      this.app.use('/', route.router);
    });
  }

  private initializeSwagger() {
    const options = {
      swaggerDefinition: {
        info: {
          title: 'REST API',
          version: '1.0.0',
          description: 'Example docs',
        },
      },
      apis: ['swagger.yaml'],
    };

    const specs = swaggerJSDoc(options);
    this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
  }

  private initializeErrorHandling() {
    this.app.use(ErrorMiddleware);
  }
}
