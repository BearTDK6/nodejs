import { z } from 'zod';
import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';

extendZodWithOpenApi(z);

export const healthResponseSchema = z
  .object({
    status: z.literal('ok'),
    uptime: z.number(),
    timestamp: z.string(),
    ready: z.boolean(),
    live: z.boolean()
  })
  .openapi('HealthResponse');

export type HealthResponse = z.infer<typeof healthResponseSchema>;
