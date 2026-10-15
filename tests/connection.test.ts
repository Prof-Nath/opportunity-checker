import test from 'node:test';
import assert from 'node:assert/strict';
import {previewRecommendations} from '../lib/ecosystem/recommendations';
import {features} from '../lib/config';
import {catalogueV7} from '../lib/catalogue-v7';

test('disabled connection preview recommends only expressly shared skills on verified open records',()=>{
 const now='2026-10-15T10:00:00.000Z';
 const c={version:1,linkId:'b542ce95-89e6-4fce-9cca-cee25451bc4b',revision:1,nathlabSubject:'nath_subject_A',opportunitySubject:'opp_subject_A',purpose:'passport-and-recommendations',selectedSkills:['python'],selectedProjects:[],grantedAt:'2026-10-15T09:00:00.000Z',expiresAt:'2026-10-16T09:00:00.000Z',revokedAt:null};
 const accounts={linkId:c.linkId,revision:1,nathlabSubject:c.nathlabSubject,opportunitySubject:c.opportunitySubject};
 const s={version:1,issuer:'nathlab',audience:'opportunity-checker',linkId:c.linkId,consentRevision:1,subject:c.opportunitySubject,issuedAt:now,expiresAt:'2026-10-15T10:05:00.000Z',skills:['python'],projects:[],certificates:[]};
 const o={...catalogueV7[2],id:'synthetic_internship',category:'Internship',skills:['Python'],sample:false,published:true,workflow:'Published' as const,reviewState:'Verified' as const,availability:'Announced' as const,rounds:[],activeRoundId:undefined,deadlineType:'rolling' as const,opens:null,openingDate:null,closedOverride:false};
 assert.equal(features.accountLinking,false);
 assert.equal(previewRecommendations(s,c,accounts,[o],now).length,1);
 for(const patch of [{sample:true},{published:false},{skills:['Web Development']},{category:'Other'},{reviewState:'Awaiting verification' as const},{availability:'Historical' as const},{closedOverride:true}])assert.equal(previewRecommendations(s,c,accounts,[{...o,...patch}],now).length,0);
 assert.equal(previewRecommendations({...s,skills:[]},c,accounts,[o],now).length,0);
 assert.throws(()=>previewRecommendations(s,{...c,revokedAt:now},accounts,[o],now));
 assert.throws(()=>previewRecommendations(s,c,{...accounts,opportunitySubject:'opp_subject_B'},[o],now));
 assert.equal(o.skills[0],'Python','Preview never mutates the catalogue');
});
