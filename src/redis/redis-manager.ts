import { Redis } from 'ioredis';
import { Service } from 'typedi';
import { appEnv } from '@config/env.js';

@Service()
class RedisManager {
  private client: Redis | null = null;

  getClient(): Redis {
    if (!this.client) {
      this.client = new Redis(appEnv.redisUrl, {
        maxRetriesPerRequest: null
      });
    }

    return this.client;
  }

  async disconnect(): Promise<void> {
    if (!this.client) {
      return;
    }

    await this.client.quit();
    this.client = null;
  }
}

export const redisManager = new RedisManager();
