import { describe,expect,it } from 'vitest';
import { gapIndex,recoveryTotals,type RecoveryCase,type RecoveryEvent } from '@/lib/recovery';
const c={id:'pilot',created_at:'2026-12-13T00:00:00Z',source_date:'2021-12-25',status:'reported',verification:'unverified'} as RecoveryCase;
const e={case_id:'pilot',published_at:'2022-01-10',created_at:'2026-12-13T00:00:00Z',source_url:'https://example.org/source',attachments:[],classification:'community_unverified',kind:'progress',id:'event',author_id:'editorial',body:'Dated historical evidence',title:'Historical progress',source_name:'Source',evidence_classification:'News report'} as RecoveryEvent;
describe('Recovery evidence integrity',()=>{
 it('does not make imported historical evidence current',()=>{const result=gapIndex(c,[e],new Date('2026-12-13T00:00:00Z'));expect(result.latest).toBe('2022-01-10');expect(result.outdated).toBe(true);expect(result.parts.currency).toBe(30);});
 it('does not interpret reported completion as independent verification',()=>{const result=gapIndex({...c,status:'reported_completed'},[e]);expect(result.unresolved).toBe(true);expect(result.parts.verification).toBe(10);});
 it('counts actual records, not guessed recovery cases',()=>{expect(recoveryTotals([],[]).total).toBe(0);expect(recoveryTotals([c],[e]).total).toBe(1);expect(recoveryTotals([c],[e]).verified).toBe(0);});
 it('requires evidence to reduce plan gaps',()=>{expect(gapIndex(c,[{...e,kind:'plan',source_url:null}]).parts.plan).toBe(20);expect(gapIndex(c,[{...e,kind:'plan'}]).parts.plan).toBe(0);});
});
