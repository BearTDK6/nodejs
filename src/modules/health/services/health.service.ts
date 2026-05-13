import { Service } from 'typedi';
import { appDataSource } from '@database/data-source.js';
import { redisManager } from '@redis/redis-manager.js';
import type { HealthResponse } from '../schemas/health.schemas.js';

@Service()
export class HealthService {
  async getHealth(): Promise<HealthResponse> {
    const [dbReady, redisReady] = await Promise.all([this.checkDatabase(), this.checkRedis()]);

    return {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      ready: dbReady && redisReady,
      live: true
    };
  }

  private async checkDatabase(): Promise<boolean> {
    if (!appDataSource.isInitialized) {
      return false;
    }

    try {
      await appDataSource.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  private async checkRedis(): Promise<boolean> {
    try {
      await redisManager.getClient().ping();
      return true;
    } catch {
      return false;
    }
  }
}
