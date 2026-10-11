import test from 'node:test';
import assert from 'node:assert/strict';
import {applicationActivity,applicationPriority,personalToday} from '../lib/application-command';
import {stages} from '../lib/config';
import {matchOpportunity} from '../lib/domain';
import type {Application,Opportunity} from '../lib/domain';
import {fixtures} from '../lib/fixtures';

const base:Application={id:'a',opportunityId:'x',stage:'Preparing',notes:'private first draft',checklist:[],importantDate:'',applicationUrl:'',updatedAt:'2026-10-10T00:00:00Z'};
test('historical stages remain available alongside V6 progress',()=>{
 for(const stage of ['Applied','Interview/Next Stage','Offer/Award','Submitted','Under review','Interview / assessment','Offer received','Closed / expired'])assert.ok(stages.includes(stage));
});
test('activity records transitions but never copies private notes or URLs',()=>{
 const changed={...base,stage:'Submitted',notes:'sensitive writing',applicationUrl:'https://example.org/private',followUpDate:'2026-10-12'};
 const history=applicationActivity(base,changed,'2026-10-11T08:00:00Z');
 assert.ok(history.some(e=>e.kind==='stage'&&e.from==='Preparing'&&e.to==='Submitted'));
 assert.ok(history.some(e=>e.kind==='follow-up'&&e.to==='2026-10-12'));
 assert.ok(!JSON.stringify(history).includes('sensitive writing'));
 assert.ok(!JSON.stringify(history).includes('example.org'));
 assert.equal(applicationActivity(null,base,'2026-10-11T08:00:00Z')[0].kind,'created');
 assert.ok(applicationActivity({...base,activity:Array(40).fill({at:'2026-10-01T00:00:00Z',kind:'date'})},changed,'2026-10-11T08:00:00Z').length<=40);
});
test('overdue preparation and follow-up are ranked without inventing a deadline',()=>{
 const now=new Date('2026-10-11T08:00:00Z');
 const overdue=applicationPriority({...base,preparationBrief:{ready:0,total:1,unknown:0,rows:[],updatedAt:'',overdueTasks:[{label:'Transcript',targetDate:'2026-10-10'}]}},undefined,now);
 assert.equal(overdue.score,0);assert.equal(overdue.overdue[0].label,'Transcript');
 assert.equal(applicationPriority({...base,followUpDate:'2026-10-11'},undefined,now).score,1);
 assert.equal(applicationPriority({...base,stage:'Withdrawn',followUpDate:'2026-10-01'},undefined,now).score,9);
 assert.equal(personalToday(new Date('2026-10-10T23:30:00Z'),'Africa/Lagos'),'2026-10-11');
 assert.equal(applicationPriority({...base,followUpDate:'2026-10-11'},undefined,new Date('2026-10-10T23:30:00Z'),'Africa/Lagos').followUpDue,true);
});
test('Nigerian undergraduate is not treated as a graduate when the source says graduate',()=>{
 const candidate={education:'Undergraduate',country:'Nigeria',nationality:'Nigeria',academicYear:'300'};
 const engineering=fixtures[0];
 const graduateOnly={...engineering,education:['Graduate'],sample:false,eligibilityComplete:true} as Opportunity;
 const openStudent={...engineering,education:['Undergraduate'],academicYears:['300'],sample:false,eligibilityComplete:true} as Opportunity;
 assert.equal(matchOpportunity(graduateOnly,candidate,new Date('2026-01-01T00:00:00Z')).eligibility,'KNOWN ELIGIBILITY CONFLICT');
 assert.ok(matchOpportunity(openStudent,candidate,new Date('2026-01-01T00:00:00Z')).reasons.some(r=>r.field==='academicYear'&&r.kind==='match'));
 assert.notEqual(matchOpportunity(graduateOnly,{...candidate,education:undefined},new Date('2026-01-01T00:00:00Z')).eligibility,'KNOWN ELIGIBILITY CONFLICT');
});
