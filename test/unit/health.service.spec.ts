import { describe, expect, it, vi, beforeEach } from 'vitest';
import { HealthService } from '../../src/modules/health/services/health.service.js';
import { appDataSource } from '../../src/database/data-source.js';
import { redisManager } from '../../src/redis/redis-manager.js';

describe('HealthService', () => {
  const service = new HealthService();

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns ready=false when dependencies are unavailable', async () => {
    vi.spyOn(appDataSource, 'isInitialized', 'get').mockReturnValue(false);
    vi.spyOn(redisManager, 'getClient').mockImplementation(() => {
      throw new Error('redis down');
    });

    const result = await service.getHealth();

    expect(result.status).toBe('ok');
    expect(result.ready).toBe(false);
    expect(result.live).toBe(true);
  });
});
