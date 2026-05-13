import { Worker } from 'bullmq';
import { redisManager } from '@redis/redis-manager.js';
import { logger } from '@common/logger/logger.js';

export const createExampleWorker = (): Worker => {
  return new Worker(
    'example-queue',
    async (job) => {
      logger.info({ jobId: job.id, payload: job.data }, 'Processing example job');
    },
    {
      connection: redisManager.getClient()
    }
  );
};
