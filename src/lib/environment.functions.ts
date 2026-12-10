import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
export const getEnvironment = createServerFn({ method: 'GET' }).inputValidator(z.object({ country: z.string().default('MYS'), window: z.string().default('7d') })).handler(async ({ data }) => {
  const { loadEnvironment } = await import('./environment.server'); return loadEnvironment(data.country, data.window);
});
