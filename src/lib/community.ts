import { z } from 'zod';
import { COUNTRIES } from './countries';
const country = z.string().refine(v => COUNTRIES.some(c => c.iso3 === v), 'Select a supported country');
const date = z.string().refine(v => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)), 'Enter a valid date');
const url = z.string().max(1000).refine(v => !v || /^https:\/\//.test(v), 'Use a secure https:// evidence link');
export const reportSchema = z.object({ title: z.string().trim().min(5).max(160), description: z.string().trim().min(20).max(5000), iso3: country, state: z.string().max(100), district: z.string().max(100), latitude: z.coerce.number().min(-90).max(90), longitude: z.coerce.number().min(-180).max(180), observed_at: date, category: z.enum(['tree_cover_loss','forest_disturbance','potential_deforestation','forest_degradation','fire','regrowth','restoration','wildlife','other']), evidence_url: url });
export const projectSchema = z.object({ name: z.string().trim().min(5).max(160), organisation: z.string().max(160), iso3: country, state: z.string().max(100), latitude: z.coerce.number().min(-90).max(90), longitude: z.coerce.number().min(-180).max(180), area_ha: z.coerce.number().positive().max(1e8), start_date: date, species: z.string().max(1000), notes: z.string().max(5000), source_url: url });
