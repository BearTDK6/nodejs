import 'reflect-metadata';
import 'express-async-errors';
import express from 'express';
import type { RequestHandler } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import swaggerUi from 'swagger-ui-express';
import { appEnv } from '@config/env.js';
import { httpLogger } from '@common/logger/http-logger.js';
import { errorMiddleware } from '@middleware/error-middleware.js';
import { notFoundMiddleware } from '@middleware/not-found-middleware.js';
import { apiRouter } from '@routes/index.js';
import { generateOpenApiDocument } from './openapi.js';

export const createApp = () => {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet() as unknown as RequestHandler);
  app.use(
    cors({ origin: appEnv.corsOrigin === '*' ? true : appEnv.corsOrigin }) as unknown as RequestHandler
  );
  app.use(compression() as unknown as RequestHandler);
  app.use(express.json({ limit: '1mb' }) as unknown as RequestHandler);
  app.use(express.urlencoded({ extended: true }) as unknown as RequestHandler);
  app.use(httpLogger as unknown as RequestHandler);

  const openApiDocument = generateOpenApiDocument();
  app.use(appEnv.swaggerPath, swaggerUi.serve, swaggerUi.setup(openApiDocument));

  app.use('/api', apiRouter);
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
};
