import type { Server } from 'node:http';
import { logger } from '@common/logger/logger.js';
import { appDataSource } from '@database/data-source.js';
import { redisManager } from '@redis/redis-manager.js';
import { queueRegistry } from '@queues/queue-registry.js';

export const registerGracefulShutdown = (server: Server): void => {
  const shutdown = async (signal: NodeJS.Signals): Promise<void> => {
    logger.info({ signal }, 'Shutting down application');

    server.close(async (closeError) => {
      if (closeError) {
        logger.error({ err: closeError }, 'Error while closing HTTP server');
      }

      await queueRegistry.closeAll();
      await redisManager.disconnect();

      if (appDataSource.isInitialized) {
        await appDataSource.destroy();
      }

      process.exit(closeError ? 1 : 0);
    });
  };

  process.on('SIGINT', () => {
    void shutdown('SIGINT');
  });

  process.on('SIGTERM', () => {
    void shutdown('SIGTERM');
  });
};
