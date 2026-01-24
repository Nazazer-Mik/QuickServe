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
import { io, Socket } from 'socket.io-client';

export class App {
  // Standard Express tools
  public app: express.Application;
  public env: string;
  public port: string | number;

  // Socket entity (client type)
  public socket: Socket;

  constructor(routes: Routes[]) {
    this.app = express();
    this.env = NODE_ENV || 'development';
    this.port = PORT || 3000;

    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initializeSwagger();
    this.initializeErrorHandling();
    this.initializeBasic();
  }

  public initializeBasic() {
    try {
      this.socket = io(`ws://${WS_ADDRESS}:${WS_PORT}`, {
        autoConnect: false,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 2000,
        transports: ['websocket'], // Exclude HTTP handshake, as the server side is low level and doesn't have it
      });

      this.socket.on('connect', () => {
        console.log('Connected to Basic with Socket ID: ' + this.socket.id);
      });

      this.socket.on('connect_error', err => {
        console.error('Socket error:', err.message);
      });

      this.socket.on('disconnect', reason => {
        console.log('Disconnected from Basic! Reason: ' + reason);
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
    this.socket.connect();
  }

  public getServer() {
    return this.app;
  }

  public getSocket() {
    return this.socket;
  }

  private initializeMiddlewares() {
    this.app.use(morgan(LOG_FORMAT, { stream }));
    this.app.use(cors({ origin: ORIGIN, credentials: CREDENTIALS }));
    this.app.use(hpp());
    this.app.use(helmet());
    this.app.use(compression());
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
