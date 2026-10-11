import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogueV7} from '../lib/catalogue-v7';
import {opportunitySchema} from '../lib/validation';
import {deadlineState,matchOpportunity,readinessChecklist} from '../lib/domain';
import {snapshotRound} from '../lib/rounds';

const by=(id:string)=>catalogueV7.find(o=>o.id===id)!;
test('V7 reviewed and pending records validate with unique provenance',()=>{
 assert.equal(catalogueV7.length,4);
 assert.equal(new Set(catalogueV7.map(o=>o.id)).size,4);
 for(const o of catalogueV7){const v=opportunitySchema.safeParse(o);assert.ok(v.success,v.success?'':v.error.message);assert.equal(o.sample,false);assert.ok(o.sourceEvidence?.length);}
 assert.equal(catalogueV7.filter(o=>o.reviewState==='Verified'&&o.published).length,3);
 assert.equal(catalogueV7.filter(o=>o.reviewState==='Awaiting verification'&&!o.published).length,1);
});
test('closed 2026 scholarship remains historical and cannot offer an old apply action',()=>{
 const o=by('real-seplat-ug-scholarship-2026');
 assert.equal(deadlineState(o,new Date('2026-10-11T00:00:00Z')).label,'Historical round');
 assert.equal(o.applyUrl,'');assert.equal(o.deadline,null);assert.equal(o.deadlineDate,'2026-03-13');
 assert.equal(snapshotRound(o).id,'seplat-2026');
 assert.equal(matchOpportunity(o,{education:'Undergraduate',academicYear:'300'}).eligibility,'EXPIRED OR CLOSED');
 assert.ok(!readinessChecklist(o,null).some(x=>/transcript|recommendation/i.test(x.label)));
});
test('second-year requirement is explainable without inventing GPA scale or citizenship',()=>{
 const o=by('real-seplat-ug-scholarship-2026');
 assert.ok(matchOpportunity(o,{academicYear:'100'}).reasons.some(x=>x.field==='academicYear'&&x.kind==='conflict'));
 assert.ok(matchOpportunity(o,{academicYear:'Year 2'}).reasons.some(x=>x.field==='academicYear'&&x.kind==='match'));
 assert.ok(matchOpportunity(o,{academicYear:'unknown'}).reasons.some(x=>x.field==='academicYear'&&x.kind==='unknown'));
 assert.equal(o.criteria?.minGpa,undefined);assert.deepEqual(o.nationalities,[]);
});
test('training course funding is not a cash grant or scholarship and dates remain unknown',()=>{
 for(const id of ['real-cisco-intro-cybersecurity','real-cisco-python-essentials-1']){
  const o=by(id);assert.equal(o.funding,'Free training');assert.equal(o.category,'Other');assert.equal(o.deadline,null);
  assert.equal(deadlineState(o).label,'Deadline not specified');
  assert.ok(!matchOpportunity(o,{funding:'Fully funded'}).reasons.some(r=>r.kind==='conflict'));
 }
});
test('unverified 3MTT cohort stays out of public discovery and open states',()=>{
 const o=by('review-3mtt-deeptech-ready');assert.equal(o.published,false);
 assert.equal(deadlineState(o).label,'Awaiting verification');
 assert.equal(opportunitySchema.safeParse({...o,published:true}).success,false);
});
