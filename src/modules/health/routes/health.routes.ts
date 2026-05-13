import { Router } from 'express';
import { Container } from 'typedi';
import { openApiRegistry } from '@core/openapi.js';
import { HealthController } from '../controllers/health.controller.js';
import { healthResponseSchema } from '../schemas/health.schemas.js';

openApiRegistry.registerPath({
  method: 'get',
  path: '/health',
  tags: ['Health'],
  responses: {
    200: {
      description: 'Service health status',
      content: {
        'application/json': {
          schema: healthResponseSchema
        }
      }
    }
  }
});

const router = Router();
const controller = Container.get(HealthController);

router.get('/', (req, res) => {
  void controller.getHealth(req, res);
});

export { router as healthRouter };
