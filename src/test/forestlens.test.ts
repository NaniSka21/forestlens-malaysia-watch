import { describe, it, expect } from 'vitest';
import { computePriority } from '@/lib/priority';
import { ndvi, ndviChange } from '@/lib/ndvi';
import { filterObservations, parseFireCsv } from '@/lib/environment';
import { reportSchema, projectSchema } from '@/lib/community';
describe('ForestLens evidence rules',()=>{
 it('computes the specified vegetation indicator',()=>{expect(ndvi(0.8,0.2)).toBeCloseTo(0.6);expect(ndvi(0,0)).toBeNull();});
 it('preserves unknown indicators as unknown',()=>{expect(ndviChange(null,0.3).signal).toBe('unknown');});
 it('excludes missing priority evidence instead of treating it as zero',()=>{const result=computePriority({affectedAreaHa:null,fireDetections:0,threatened:null,tropicalForestCountry:true,protectedOverlap:'unknown',evidenceLines:0,evidenceLinesPossible:0,distinctObservationDays:0,windowDays:0});expect(result.total).toBeNull();expect(result.band).toBe('Insufficient evidence');expect(result.completeness).toBe(0);});
 it('parses acquisition time without dropping leading zeroes',()=>{expect(parseFireCsv('latitude,acq_time\n5,0234')[0]?.['acq_time']).toBe('0234');});
 it('rejects invalid coordinates and report categories',()=>{expect(reportSchema.safeParse({title:'An observation',description:'A precise description of observed evidence.',iso3:'MYS',state:'Sabah',district:'',latitude:91,longitude:117,observed_at:'2026-12-10',category:'confirmed_deforestation',evidence_url:''}).success).toBe(false);});
 it('rejects negative registered restoration areas',()=>{expect(projectSchema.safeParse({name:'Real project',organisation:'',iso3:'MYS',state:'Sabah',latitude:5,longitude:117,area_ha:-1,start_date:'2026-12-10',species:'',notes:'',source_url:''}).success).toBe(false);});
});
