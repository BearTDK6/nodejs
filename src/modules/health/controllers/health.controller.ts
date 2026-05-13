import type { Request, Response } from 'express';
import { Service } from 'typedi';
import { HealthService } from '../services/health.service.js';

@Service()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  async getHealth(_req: Request, res: Response): Promise<void> {
    const health = await this.healthService.getHealth();
    res.status(200).json(health);
  }
}
