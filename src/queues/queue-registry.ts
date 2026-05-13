import { Queue } from 'bullmq';
import { redisManager } from '@redis/redis-manager.js';

class QueueRegistry {
  private readonly queues = new Map<string, Queue>();

  getQueue(name: string): Queue {
    const existing = this.queues.get(name);
    if (existing) {
      return existing;
    }

    const queue = new Queue(name, {
      connection: redisManager.getClient(),
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000
        },
        removeOnComplete: 100,
        removeOnFail: 500
      }
    });

    this.queues.set(name, queue);
    return queue;
  }

  async closeAll(): Promise<void> {
    await Promise.all(Array.from(this.queues.values()).map(async (queue) => queue.close()));
    this.queues.clear();
  }
}

export const queueRegistry = new QueueRegistry();
