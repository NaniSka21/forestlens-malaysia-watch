import { createServerFn } from '@tanstack/react-start';
import { reportSchema, projectSchema } from './community';
import { COUNTRY_BY_ISO3 } from './countries';
export const getCommunity = createServerFn({ method: 'GET' }).handler(async () => {
  const { publicClient } = await import('./community.server'); const db = publicClient();
  const [reports, projects] = await Promise.all([db.from('eco_reports').select('id,title,description,country,iso3,state,district,latitude,longitude,observed_at,category,status,evidence_url,created_at').order('created_at', { ascending: false }).limit(100), db.from('restoration_projects').select('*').order('created_at', { ascending: false }).limit(100)]);
  return { reports: reports.data ?? [], projects: projects.data ?? [], error: reports.error || projects.error ? 'Community records could not be loaded. Try again.' : null };
});
export const submitReport = createServerFn({ method: 'POST' }).inputValidator(reportSchema).handler(async ({ data }) => {
  const { publicClient } = await import('./community.server'); const { error } = await publicClient().from('eco_reports').insert({ ...data, country: COUNTRY_BY_ISO3[data.iso3]!.name, status: 'unverified', observed_at: `${data.observed_at}T00:00:00Z`, state: data.state || null, district: data.district || null, evidence_url: data.evidence_url || null });
  if (error) throw new Error('Your report was not saved. Please try again.'); return { saved: true };
});
export const submitProject = createServerFn({ method: 'POST' }).inputValidator(projectSchema).handler(async ({ data }) => {
  const { publicClient } = await import('./community.server'); const { error } = await publicClient().from('restoration_projects').insert({ ...data, country: COUNTRY_BY_ISO3[data.iso3]!.name, verification: 'self_reported', status: 'planned', state: data.state || null, source_url: data.source_url || null });
  if (error) throw new Error('Your project was not saved. Please try again.'); return { saved: true };
});
