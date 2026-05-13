import { Service } from 'typedi';
import { redisManager } from './redis-manager.js';

@Service()
export class CacheService {
  async get<T>(key: string): Promise<T | null> {
    const rawValue = await redisManager.getClient().get(key);
    return rawValue ? (JSON.parse(rawValue) as T) : null;
  }

  async set(key: string, value: unknown, ttlSeconds?: number): Promise<void> {
    const payload = JSON.stringify(value);

    if (ttlSeconds) {
      await redisManager.getClient().set(key, payload, 'EX', ttlSeconds);
      return;
    }

    await redisManager.getClient().set(key, payload);
  }

  async delete(key: string): Promise<void> {
    await redisManager.getClient().del(key);
  }
}
