import cors from 'cors';
import express from 'express';
import { Server } from 'socket.io';

import { errorMiddleware } from './core/middlewares/error.middleware';
import { notFoundMiddleware } from './core/middlewares/notFound.middleware';
import routes from './routes';

export function createApp(io: Server) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use((req, _res, next) => {
    req.io = io;
    next();
  });

  app.use('/api', routes);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
