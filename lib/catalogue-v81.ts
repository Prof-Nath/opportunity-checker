import type {Opportunity} from './domain';
import {catalogueV8} from './catalogue-v8';

const checkedAt='2026-10-12T07:55:01.000Z';
const source='https://www.seplatenergy.com/careers/career-opportunities/';
const form='https://forms.office.com/r/74pgSBd18F';

/** Official programme evidence, awaiting a check that the external form accepts applications. */
export const catalogueV81:Opportunity[]=[{
 ...catalogueV8[1],
 id:'review-seplat-undergraduate-internship',
 title:'Seplat Energy Undergraduate Internship Scheme',
 provider:'Seplat Energy',
 category:'SIWES / Industrial training',
 summary:'Seplat describes an undergraduate internship scheme and links an application form. The current application window has not been confirmed.',
 benefits:'Practical work on projects and exposure to the energy industry; stipend or compensation is not specified on the official page.',
 location:'Not specified',mode:'Not specified',funding:'Not specified',
 education:['Undergraduate'],nationalities:[],countries:[],fields:[],skills:[],academicYears:[],
 criteria:{minAcademicYear:2},
 requirements:['University student who has completed at least one year of undergraduate study.'],
 documents:['SIWES letter issued by the Head of Department and addressed to Seplat HR.'],
 process:['Owner must confirm the linked form accepts current applications before publishing a live listing.','Applicants should read the official Seplat instructions and use only the form linked there.'],
 sourceUrl:source,officialSourceUrl:source,applyUrl:form,
 deadline:null,deadlineDate:null,deadlinePrecision:'unknown',deadlineType:'unknown',
 availability:'Awaiting verification',reviewState:'Awaiting verification',reviewConfirmed:false,
 verification:'Needs review',workflow:'Needs Review',published:false,eligibilityComplete:false,
 extraEligibility:'The official page does not state nationality, accepted disciplines, stipend, current round dates or a closing date. Form acceptance was not confirmed.',
 verificationNote:'Official Seplat career page describes minimum study duration, SIWES letter and a linked Microsoft Forms application. The form link resolves, but a current accepting window was not verified; an old third-party reference is not evidence of a 2026 round.',
 sourceEvidence:[{url:source,checkedAt,summary:'Official careers page names the undergraduate internship scheme, completed first year, SIWES letter and 3, 6 or 12 month duration; it links the application form.',fields:['provider','education','eligibility','documents','application link']},{url:form,checkedAt,summary:'The form destination is linked directly from Seplat; current form acceptance and a round deadline remain unverified.',fields:['application destination']}],
 checkedAt,addedAt:checkedAt,tags:['Nigerian provider','Undergraduate','SIWES','Needs current round review'],
}];
