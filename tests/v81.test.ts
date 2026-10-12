import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogueV81} from '../lib/catalogue-v81';
import {catalogueV8} from '../lib/catalogue-v8';
import {opportunitySchema} from '../lib/validation';
import {deadlineState,matchOpportunity} from '../lib/domain';

test('official SIWES programme enters review without a live-window claim',()=>{
 const o=catalogueV81[0];
 assert.equal(catalogueV81.length,1);
 assert.ok(!catalogueV8.some(prior=>prior.id===o.id));
 assert.equal(opportunitySchema.safeParse(o).success,true);
 assert.equal(o.published,false);
 assert.equal(o.sample,false);
 assert.equal(o.reviewState,'Awaiting verification');
 assert.equal(o.deadline,null);
 assert.equal(o.funding,'Not specified');
 assert.equal(o.nationalities.length,0);
 assert.equal(deadlineState(o).label,'Awaiting verification');
 assert.equal(opportunitySchema.safeParse({...o,published:true}).success,false);
 assert.equal(o.sourceEvidence?.length,2);
});
test('SIWES academic year explains a known conflict without assuming nationality',()=>{
 const o=catalogueV81[0];
 const first=matchOpportunity(o,{education:'Undergraduate',academicYear:'100',nationality:'Nigeria'});
 assert.equal(first.eligibility,'KNOWN ELIGIBILITY CONFLICT');
 assert.ok(first.reasons.some(r=>r.field==='academicYear'&&r.kind==='conflict'));
 assert.ok(!first.reasons.some(r=>r.field==='nationality'));
 const second=matchOpportunity(o,{education:'Undergraduate',academicYear:'200'});
 assert.ok(second.reasons.some(r=>r.field==='academicYear'&&r.kind==='match'));
 assert.ok(second.reasons.some(r=>r.kind==='unknown'&&r.basis==='source-unspecified'));
});
