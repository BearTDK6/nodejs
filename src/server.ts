import { createServer } from 'node:http';
import { createApp } from '@core/app.js';
import { appDataSource } from '@database/data-source.js';
import { logger } from '@common/logger/logger.js';
import { appEnv } from '@config/env.js';
import { registerGracefulShutdown } from '@common/utils/graceful-shutdown.js';

const bootstrap = async (): Promise<void> => {
  await appDataSource.initialize();

  const app = createApp();
  const server = createServer(app);

  server.listen(appEnv.port, () => {
    logger.info({ port: appEnv.port }, 'HTTP server started');
  });

  registerGracefulShutdown(server);
};

bootstrap().catch((error) => {
  logger.error({ err: error }, 'Failed to bootstrap application');
  process.exit(1);
});
