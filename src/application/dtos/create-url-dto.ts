import { z } from 'zod';

export const createUrlSchema = z.object({
  originalUrl: z.url({ message: 'URL inválida' }),
  customShortCode: z
    .string()
    .min(3)
    .max(10)
    .regex(/^[a-zA-Z0-9-_]+$/)
    .optional(),
  expiresInDays: z.number().positive().optional(),
});

export type CreateUrlDto = z.infer<typeof createUrlSchema>;
