import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { caseSchema, eventSchema, statuses } from './recovery';
export const getRecovery = createServerFn({method:'GET'}).handler(async()=>{
 const {publicClient}=await import('./community.server');const db=publicClient();
 const [cases,events,discussions,comments]=await Promise.all([db.from('recovery_cases').select('*').order('created_at',{ascending:false}).limit(500),db.from('recovery_events').select('*').order('created_at',{ascending:true}).limit(3000),db.from('recovery_discussions').select('*').order('created_at',{ascending:false}).limit(100),db.from('recovery_comments').select('*').order('created_at',{ascending:true}).limit(1000)]);
 if(cases.error||events.error||discussions.error||comments.error)throw new Error('Recovery records could not be loaded. Please retry.');
 const paths=(events.data??[]).flatMap(e=>e.attachments);const signed=paths.length?await db.storage.from('recovery-evidence').createSignedUrls(paths,3600):null;
 return {cases:cases.data??[],events:events.data??[],discussions:discussions.data??[],comments:comments.data??[],files:(signed?.data??[]).map(f=>({path:f.path??'',url:f.signedUrl})),fetchedAt:new Date().toISOString(),limited:(cases.data?.length??0)>=500||(events.data?.length??0)>=3000};
});
export const createRecovery = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(caseSchema).handler(async({data,context})=>{
 const {data:row,error}=await context.supabase.from('recovery_cases').insert({...data,owner_id:context.userId,organisation:data.organisation||null,organisation_source:data.organisation_source||null}).select('id').single();if(error)throw new Error('Report could not be saved. Please try again.');return row;
});
export const editRecovery = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().uuid(),fields:caseSchema,status:z.enum(statuses.filter(s=>s!=='independently_verified_completed'))})).handler(async({data,context})=>{
 const {error,data:row}=await context.supabase.from('recovery_cases').update({...data.fields,status:data.status,organisation:data.fields.organisation||null,organisation_source:data.fields.organisation_source||null}).eq('id',data.id).eq('owner_id',context.userId).select('id').single();if(error)throw new Error('Only the reporter can edit this case.');return row;
});
export const addRecoveryEvidence = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(eventSchema).handler(async({data,context})=>{
 if(data.attachments.some(p=>!p.startsWith(`${context.userId}/`)))throw new Error('Attachments must be your own uploads.');
 const {error}=await context.supabase.from('recovery_events').insert({...data,source_url:data.source_url||null,source_name:data.source_name||null,author_id:context.userId,classification:'community_unverified'});if(error)throw new Error('Evidence could not be saved.');return {saved:true};
});
export const writeDiscussion = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({display_name:z.string().trim().min(2).max(80),title:z.string().trim().min(5).max(160),body:z.string().trim().min(20).max(5000),country:z.string().regex(/^[A-Z]{3}$|^GLOBAL$/)})).handler(async({data,context})=>{const {error}=await context.supabase.from('recovery_discussions').insert({...data,author_id:context.userId});if(error)throw new Error('Discussion could not be published.');return {saved:true};});
export const writeComment = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({discussion_id:z.string().uuid(),display_name:z.string().trim().min(2).max(80),body:z.string().trim().min(5).max(3000)})).handler(async({data,context})=>{const {error}=await context.supabase.from('recovery_comments').insert({...data,author_id:context.userId});if(error)throw new Error('Reply could not be saved.');return {saved:true};});
export const getSavedRecovery = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{const {data,error}=await context.supabase.from('recovery_bookmarks').select('case_id').eq('owner_id',context.userId);if(error)throw new Error('Saved cases unavailable');return data??[];});
export const saveRecovery = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({case_id:z.string().uuid(),saved:z.boolean()})).handler(async({data,context})=>{const result=data.saved?await context.supabase.from('recovery_bookmarks').upsert({case_id:data.case_id,owner_id:context.userId}):await context.supabase.from('recovery_bookmarks').delete().eq('case_id',data.case_id).eq('owner_id',context.userId);if(result.error)throw new Error('Saved cases could not be updated.');return {saved:data.saved};});
