import { z } from 'zod';

export const requestSchema = z.object({
  body: z.unknown().optional(),
  query: z.unknown().optional(),
  params: z.unknown().optional()
});

export type RequestShape = z.infer<typeof requestSchema>;
