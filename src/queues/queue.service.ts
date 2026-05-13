import { Service } from 'typedi';
import type { JobsOptions } from 'bullmq';
import { queueRegistry } from './queue-registry.js';

@Service()
export class QueueService {
  async enqueue<T>(queueName: string, jobName: string, payload: T, options?: JobsOptions): Promise<void> {
    const queue = queueRegistry.getQueue(queueName);
    await queue.add(jobName, payload, options);
  }
}
