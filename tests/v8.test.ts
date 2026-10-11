import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogueV8} from '../lib/catalogue-v8';
import {opportunitySchema} from '../lib/validation';
import {deadlineState,matchOpportunity} from '../lib/domain';
import {learningPartner} from '../lib/config';
import {learningPathForOpportunity} from '../lib/learning-connection';
import {catalogueV7} from '../lib/catalogue-v7';

test('V8 source records validate and do not duplicate V7 IDs',()=>{
 assert.equal(catalogueV8.length,2);
 assert.equal(new Set([...catalogueV7,...catalogueV8].map(o=>o.id)).size,catalogueV7.length+2);
 for(const o of catalogueV8){const parsed=opportunitySchema.safeParse(o);assert.ok(parsed.success,parsed.success?'':parsed.error.message);assert.equal(o.sample,false);assert.ok(o.sourceEvidence?.length);}
});
test('closed MTN form never becomes a live application or deadline alert',()=>{
 const o=catalogueV8[0];assert.equal(o.published,true);assert.equal(o.reviewState,'Verified');
 assert.equal(o.applyUrl,'');assert.equal(o.deadline,null);assert.equal(o.deadlineDate,null);
 assert.equal(deadlineState(o,new Date('2026-10-11T00:00:00Z')).label,'Historical round');
 assert.equal(matchOpportunity(o,{education:'Undergraduate',nationality:'Nigeria'}).eligibility,'EXPIRED OR CLOSED');
 assert.equal(o.criteria?.minGpa,undefined);assert.equal(o.academicYears.length,0);
});
test('programme eligibility without a vacancy remains owner-only',()=>{
 const o=catalogueV8[1];assert.equal(o.published,false);assert.equal(o.reviewState,'Awaiting verification');
 assert.equal(o.applyUrl,'');assert.equal(deadlineState(o).label,'Awaiting verification');
 assert.equal(opportunitySchema.safeParse({...o,published:true}).success,false);
 assert.equal(o.nationalities.length,0);
});
test('learning routes use only recorded skills and never profile data',()=>{
 const python=learningPathForOpportunity(catalogueV7.find(o=>o.id==='real-cisco-python-essentials-1')!);
 assert.deepEqual(python,{skill:'Python',url:learningPartner.pathways.python});
 assert.equal(learningPathForOpportunity(catalogueV8[0]),null);
 assert.equal(learningPathForOpportunity({...catalogueV8[0],sample:true,skills:['Python']}),null);
 for(const url of [learningPartner.catalogue,...Object.values(learningPartner.pathways)]){
  const parsed=new URL(url);assert.equal(parsed.origin,'https://nathlab.prof-nath.chatgpt.site');assert.equal(parsed.search,'');assert.equal(parsed.hash,'');
 }
});
