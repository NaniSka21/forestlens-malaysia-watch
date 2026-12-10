import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
export const profileSchema = z.object({ display_name: z.string().trim().min(1).max(160), organisation: z.string().trim().max(160), bio: z.string().trim().max(2000), avatar_url: z.string().max(1000).refine(v => !v || /^https:\/\//.test(v), 'Use an https:// photo link') });
export const getProfile = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.from('profiles').select('*').eq('id',context.userId).maybeSingle(); if (error) throw new Error('Your researcher profile could not be loaded.'); return data;
});
export const saveProfile = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(profileSchema).handler(async ({ context, data }) => {
  const { error } = await context.supabase.from('profiles').upsert({ ...data, id: context.userId, updated_at: new Date().toISOString() }); if (error) throw new Error('Your profile could not be saved. Please try again.'); return { saved: true };
});
