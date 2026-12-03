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
import { NODE_ENV, PORT, LOG_FORMAT, ORIGIN, CREDENTIALS, WS_PORT, WS_ADDRESS, REDIS_HOST, REDIS_PORT } from '@config';
import { Routes } from '@interfaces/routes.interface';
import { ErrorMiddleware } from '@middlewares/error.middleware';
import { logger, stream } from '@utils/logger';
import { WebSocket } from 'ws';
import SocketReceiver from './controllers/basic.controller';
import fileUpload from 'express-fileupload';
import { BackupService } from './services/backup.service';
import { Job, Queue, Worker } from 'bullmq';
import { BasicService } from './services/basic.service';

export class App {
  // Standard Express tools
  public app: express.Application;
  public env: string;
  public port: string | number;

  // Socket entity (client type)
  public ws!: WebSocket;
  private heartbeat!: NodeJS.Timer;
  private reconnectDelay = 1;

  // Queue (BullMQ)
  public mq!: Queue;
  public mqWorker!: Worker;

  constructor(routes: Routes[]) {
    this.app = express();
    this.env = NODE_ENV || 'development';
    this.port = PORT || 3000;

    this.initializeMiddlewares();
    this.initializeRoutes(routes);
    this.initializeSwagger();
    this.initializeErrorHandling();
    this.initializeQueue();
    this.initializeSockets();

    BackupService.checkCreateBackupFolder();
  }

  public initializeQueue() {
    this.mq = new Queue('basic-messages', {
      connection: {
        host: REDIS_HOST,
        port: Number(REDIS_PORT),
      },
      defaultJobOptions: {
        removeOnComplete: true,
        removeOnFail: 100,
      },
    });

    this.mqWorker = new Worker('basic-messages', async (job: Job) => await SocketReceiver.processJob(job.name, job.data), {
      connection: {
        host: REDIS_HOST,
        port: Number(REDIS_PORT),
      },
      useWorkerThreads: true,
    });

    this.mqWorker.on('failed', (job, err) => {
      logger.error(`MQ Worker job failed. Type ${job?.name}, data: `);
      logger.error(job?.data);
      logger.error('Error description: ' + err);
    });
  }

  public initializeSockets() {
    if (this.reconnectDelay !== 1) {
      logger.info(`(Attempt ${this.reconnectDelay}) ` + `Connecting to Basic via address: http://${WS_ADDRESS}:${WS_PORT}`);
    }

    try {
      this.ws = new WebSocket(`ws://${WS_ADDRESS}:${WS_PORT}`);

      this.ws.on('open', () => {
        logger.info('Connected to Basic!');
        this.reconnectDelay = 1;

        this.heartbeat = setInterval(async () => {
          this.ws.send(BasicService.ping());
        }, 30 * 1000);
      });

      this.ws.on('error', (...msg) => {
        logger.error('Error connecting to WebSocket. Message: ' + msg);
      });

      this.ws.on('close', () => {
        logger.info('Disconnected from Basic!');
        this.reconnectDelay++;

        setTimeout(() => {
          this.initializeSockets();
        }, Math.min(this.reconnectDelay * 1000, 30 * 1000));
      });

      this.ws.on('message', async (data: Buffer) => {
        try {
          const routeData = await SocketReceiver.parseRoute(data.toString());
          this.mq.add(routeData.type, routeData.data);
        } catch (e) {
          logger.error(e);
        }
      });
    } catch (e) {
      logger.error(e);
    }
  }

  public listen() {
    this.app.listen(this.port, () => {
      logger.info(`=================================`);
      logger.info(`======= ENV: ${this.env} =======`);
      logger.info(`🚀 App listening on the port ${this.port}`);
      logger.info(`=================================`);
    });

    logger.info(`Connecting to Basic via address: http://${WS_ADDRESS}:${WS_PORT}`);
  }

  public getServer() {
    return this.app;
  }

  public getSocket() {
    return this.ws;
  }

  private initializeMiddlewares() {
    this.app.use(morgan(LOG_FORMAT ?? "combined", { stream }));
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
