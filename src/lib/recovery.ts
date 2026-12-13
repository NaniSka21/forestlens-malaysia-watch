import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
export type RecoveryCase = Database['public']['Tables']['recovery_cases']['Row'];
export type RecoveryEvent = Database['public']['Tables']['recovery_events']['Row'];
export const statuses = ['reported','awaiting_assessment','assessment_documented','recovery_planned','recovery_in_progress','reported_completed','independently_verified_completed'] as const;
export const categories = ['School','Road or bridge','Health facility','Water and drainage','Community facility','Other'] as const;
export const label = (v: string) => v.replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
const https = z.string().max(1000).refine(v=>!v || /^https:\/\//.test(v),'Use an HTTPS link');
export const caseSchema = z.object({title:z.string().trim().min(5).max(160),description:z.string().trim().min(20).max(5000),country:z.string().regex(/^[A-Z]{3}$/),state:z.string().trim().min(2).max(100),district:z.string().trim().max(100),incident:z.string().trim().min(5).max(160),category:z.enum(categories),latitude:z.number().min(-90).max(90),longitude:z.number().min(-180).max(180),organisation:z.string().trim().max(160),organisation_source:https}).refine(v=>!v.organisation || !!v.organisation_source,'An organisation needs a public source link');
export const eventSchema = z.object({case_id:z.string().uuid(),kind:z.enum(['assessment','plan','progress','completion']),title:z.string().trim().min(3).max(160),body:z.string().trim().min(10).max(5000),source_url:https,source_name:z.string().trim().max(160),published_at:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>v<=new Date().toISOString().slice(0,10),'Date cannot be in the future'),attachments:z.array(z.string().max(300)).max(5)}).refine(v=>!!v.source_url || v.attachments.length>0,'Add a source link or attachment');
export function gapIndex(c:RecoveryCase, events:RecoveryEvent[], now=new Date()) {
 const evidence=events.filter(e=>e.case_id===c.id && (e.source_url || e.attachments.length>0 || e.classification==='independently_verified'));
 const latest=evidence.reduce((date,e)=>e.published_at>date?e.published_at:date,c.source_date??c.created_at.slice(0,10));
 const days=Math.max(0,Math.floor((now.getTime()-new Date(latest).getTime())/86400000));
 const verified=c.verification==='independently_verified' && c.status==='independently_verified_completed';
 const parts={currency:Math.min(30,Math.floor(days/60*30)),assessment:evidence.some(e=>e.kind==='assessment')?0:20,plan:evidence.some(e=>e.kind==='plan')?0:20,progress:evidence.some(e=>e.kind==='progress'||e.kind==='completion')?0:20,verification:verified?0:10};
 return {score:Object.values(parts).reduce((a,b)=>a+b,0),parts,days,latest,outdated:days>=60,unresolved:!verified};
}
export function recoveryTotals(cases:RecoveryCase[],events:RecoveryEvent[],now=new Date()) {
 return {total:cases.length,awaiting:cases.filter(c=>['reported','awaiting_assessment'].includes(c.status)).length,plans:cases.filter(c=>gapIndex(c,events,now).parts.plan===0).length,progress:cases.filter(c=>gapIndex(c,events,now).parts.progress===0).length,verified:cases.filter(c=>!gapIndex(c,events,now).unresolved).length,unresolved:cases.filter(c=>gapIndex(c,events,now).unresolved).length,outdated:cases.filter(c=>gapIndex(c,events,now).outdated).length};
}
