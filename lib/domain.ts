import type {PassportPlus,Preparation,PreparationRequirement} from './preparation';
import {roundWindow} from './rounds';
export type Profile = {
 linkedinUrl?: string;
 plus?: PassportPlus;
 age?: number; gpa?: number; gpaScale?: number; languages?: string; studentStatus?: string; studyDestination?: string; programme?: string; timezone?: string;
 name?: string; education?: string; institution?: string; field?: string; academicYear?: string;
 country?: string; nationality?: string; ageRange?: string; interests?: string; skills?: string;
 career?: string; categories?: string[]; locations?: string; mode?: string; funding?: string;
 relocate?: string; experience?: string; graduationYear?: string; graduationStatus?: string; experienceMonths?: number; readyDocuments?: string[]; documentStates?: Record<string, ReadinessState>;
};
export type ReadinessState = 'Ready'|'Missing'|'Needs update'|'Not specified';
export type OpportunityRound={id:string;label:string;sourceUrl:string;checkedAt:string|null;deadline:string|null;deadlineDate:string|null;deadlinePrecision:'timestamp'|'date'|'unknown';deadlineType:'fixed'|'rolling'|'unknown'|'reopen';deadlineTimezone?:string;opens?:string|null;openingDate?:string|null;availability?:'Announced'|'Historical'|'Unannounced'|'Source unavailable'|'Awaiting verification';acceptsLateApplications?:boolean};
export type Opportunity = {
 preparationRequirements?:PreparationRequirement[];
 rounds?:OpportunityRound[];activeRoundId?:string;openingDate?:string|null;availability?:OpportunityRound['availability']; geographicEligibility?:'Worldwide'|'African Union member states';linkChecks?:{kind:'source'|'application';url:string;finalUrl:string;checkedAt:string;status:'Reachable'|'Broken'|'Unavailable'|'Redirect limit';httpStatus?:number;redirects:string[]}[];
 id: string; title: string; provider: string; category: string; summary: string; benefits: string;
 criteria?: {ageByResidence?:{countries:string[];minAge:number}[];minAge?:number;maxAge?:number;minAcademicYear?:number;minGpa?:number;gpaScale?:number;graduationYearMin?:number;graduationYearMax?:number;languages?:string[];studentStatuses?:string[];studyDestinations?:string[];programmes?:string[]};
 sourceEvidence?: {url:string;checkedAt:string;summary:string;fields:string[]}[]; reviewState?: 'Awaiting verification'|'Verified'|'Needs recheck'|'Rejected'; acceptsLateApplications?: boolean;
 revision?: string; description?: string; countries?: string[]; experiences?: string[]; graduationStatuses?: string[]; minExperienceMonths?: number|null; tags?: string[];
 deadlinePrecision?: 'timestamp'|'date'|'unknown'; deadlineDate?: string|null; deadlineTimezone?: string; cycle?: string;
 workflow?: 'Draft'|'Needs Review'|'Reviewed'|'Published'|'Expired'|'Archived'; closedOverride?: boolean; paymentRequest?: 'Not specified'|'None'|'Published official fee'|'Unclear payment request'; officialSourceUrl?: string; reviewConfirmed?: boolean;
 rules?: {field: 'country'|'nationality'|'education'|'field'|'academicYear'|'graduationStatus'|'experience';values:string[];note:string}[];
 location: string; mode: string; funding: string; education: string[]; nationalities: string[];
 fields: string[]; skills: string[]; academicYears: string[]; requirements: string[];
 documents: string[]; process: string[]; opens: string | null; deadline: string | null;
 deadlineType: 'fixed'|'rolling'|'unknown'|'reopen'; sourceUrl: string; applyUrl: string;
 sourceType: string; verification: 'Needs review'|'Official source'|'Verified'|'Potential issue';
 checkedAt: string | null; verificationNote: string; eligibilityComplete: boolean;
 extraEligibility: string; sample: boolean; published: boolean; addedAt: string;
};
export type ApplicationActivity={at:string;kind:'created'|'stage'|'follow-up'|'date'|'notes'|'action'|'checklist'|'link';from?:string;to?:string};
export type Application = { activity?:ApplicationActivity[]; preparation?:Preparation; preparationBrief?:{ready:number;total:number;unknown:number;rows:{label:string;ready:boolean}[];nextTask?:string;updatedAt:string;overdueTasks?:{label:string;targetDate:string}[]}; id: string; opportunityId: string; stage: string; notes: string; checklist: {label:string;done:boolean;state?:ReadinessState;origin?:'document'|'requirement'|'custom'}[]; importantDate: string; applicationUrl: string; updatedAt: string; roundSnapshot?:OpportunityRound; dateApplied?:string; followUpDate?:string; nextAction?:string };
export function normalizeOpportunity(o:Opportunity):Opportunity{o=roundWindow(o);return {...o,description:o.description||'',countries:o.countries||[],experiences:o.experiences||[],graduationStatuses:o.graduationStatuses||[],tags:o.tags||[],rules:o.rules||[],deadlinePrecision:o.deadlinePrecision||(o.deadline?'timestamp':'unknown'),deadlineDate:o.deadlineDate||null,deadlineTimezone:o.deadlineTimezone||'',cycle:o.cycle||'',workflow:o.workflow==='Published'&&!o.published?'Draft':o.workflow||(o.published?'Published':'Draft'),closedOverride:!!o.closedOverride,paymentRequest:o.paymentRequest||'Not specified',officialSourceUrl:o.officialSourceUrl||(['Official organization','Government','University','Recognized program'].includes(o.sourceType)?o.sourceUrl:''),reviewConfirmed:!!o.reviewConfirmed};}
export function deadlineState(o: Opportunity, now = new Date()) {
 o=roundWindow(o);const t=now.getTime();const state=(label:string,tone:string,days:number|null=null,calendarDays:number|null=null)=>({label,tone,days,calendarDays});
 if(o.availability==='Historical')return state('Historical round','muted');
 if(o.availability==='Source unavailable'||o.availability==='Awaiting verification')return state(o.availability,'muted');
 if(o.availability==='Unannounced')return state('Deadline not announced','muted');
 if(o.closedOverride||o.workflow==='Expired')return state('Closed','muted',0);
 if(o.openingDate&&now.toISOString().slice(0,10)<o.openingDate)return state('Opening soon','blue');
 if(o.opens && Date.parse(o.opens)>t) return state('Opening soon','blue');
 if(o.deadlineType==='rolling') return state('Rolling','blue');
 if(o.deadlineType==='reopen') return state('Expected to reopen','muted');
 if(o.deadlinePrecision==='date'&&o.deadlineDate){
  let today=now.toISOString().slice(0,10);
  if(o.deadlineTimezone){try{today=new Intl.DateTimeFormat('en-CA',{timeZone:o.deadlineTimezone,year:'numeric',month:'2-digit',day:'2-digit'}).format(now)}catch{}}
  const calendarDays=Math.round((Date.parse(o.deadlineDate+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
  // Without a source timezone, allow the latest calendar day worldwide before declaring it closed.
  const certainlyPast=o.deadlineTimezone?calendarDays<0:t>=Date.parse(o.deadlineDate+'T00:00:00Z')+36*3600000;
  if(certainlyPast&&o.acceptsLateApplications)return state('Rolling','blue');
  return state(certainlyPast?'Closed':calendarDays<=14?'Closing soon':'Open',certainlyPast?'muted':calendarDays<=14?'amber':'green',null,calendarDays);
 }
 if(!o.deadline) return state('Deadline not specified','muted');
 const days=Math.ceil((Date.parse(o.deadline)-t)/86400000);
 if(days<=0) return o.acceptsLateApplications?state('Rolling','blue'):state('Closed','muted',0);
 return state(days<=14?'Closing soon':'Open',days<=14?'amber':'green',days);
}
export type MatchReason={text:string;kind:'match'|'conflict'|'unknown';basis:'confirmed-profile'|'missing-profile'|'source-unspecified'|'conflict';field?:string};
export function matchOpportunity(o: Opportunity, p: Profile | null, now = new Date()) {
 const reasons:MatchReason[]=[];
 const check=(values:string[]|undefined,value:string|undefined,label:string,field:string)=>{
  if(!values?.length)return;
  if(!value)reasons.push({text:`Add your ${label} to check this requirement`,kind:'unknown',basis:'missing-profile',field});
  else if(values.map(v=>v.trim().toLowerCase()).includes(value.trim().toLowerCase()))reasons.push({text:`${value} accepted`,kind:'match',basis:'confirmed-profile',field});
  else reasons.push({text:`Requires ${label}: ${values.join(', ')}; your profile: ${value}`,kind:'conflict',basis:'conflict',field});
 };
 if(o.geographicEligibility==='Worldwide')reasons.push({text:'Applicants worldwide accepted; other requirements still apply',kind:'match',basis:'confirmed-profile'});
 if(o.geographicEligibility==='African Union member states'){const value=p?.nationality?.trim().toLowerCase();const members=['algeria','angola','benin','botswana','burkina faso','burundi','cabo verde','cameroon','central african republic','chad','comoros','congo','democratic republic of the congo','djibouti','egypt','equatorial guinea','eritrea','eswatini','ethiopia','gabon','gambia','ghana','guinea','guinea-bissau','ivory coast','kenya','lesotho','liberia','libya','madagascar','malawi','mali','mauritania','mauritius','morocco','mozambique','namibia','niger','nigeria','rwanda','sahrawi arab democratic republic','sao tome and principe','senegal','seychelles','sierra leone','somalia','south africa','south sudan','sudan','tanzania','togo','tunisia','uganda','zambia','zimbabwe'];const ok=!!value&&members.includes(value);reasons.push({text:ok?'Your citizenship is in an African Union member state':'Confirm African Union member-state citizenship; unrecognized country names are not treated as ineligible',kind:ok?'match':'unknown',basis:ok?'confirmed-profile':'missing-profile',field:'nationality'});}
 check(o.education,p?.education,'education level','education');check(o.nationalities,p?.nationality,'nationality','nationality');check(o.countries,p?.country,'country of residence','country');check(o.fields,p?.field,'field of study','field');check(o.academicYears,p?.academicYear,'academic year','academicYear');check(o.experiences,p?.experience,'experience level','experience');check(o.graduationStatuses,p?.graduationStatus,'graduation status','graduationStatus');
 if(o.minExperienceMonths!=null){if(p?.experienceMonths==null)reasons.push({text:`Confirm at least ${o.minExperienceMonths} months of experience`,kind:'unknown',basis:'missing-profile',field:'experienceMonths'});else reasons.push({text:`${p.experienceMonths} months recorded; ${o.minExperienceMonths} required`,kind:p.experienceMonths>=o.minExperienceMonths?'match':'conflict',basis:p.experienceMonths>=o.minExperienceMonths?'confirmed-profile':'conflict',field:'experienceMonths'});}
 const c=o.criteria||{};
 if(c.minAcademicYear!=null){const raw=p?.academicYear?.trim()||'';const parsed=/^[1-9]00$/.test(raw)?Number(raw)/100:/^[1-9]$/.test(raw)?Number(raw):/^year [1-9]$/i.test(raw)?Number(raw.slice(-1)):null;reasons.push({field:'academicYear',kind:parsed==null?'unknown':parsed>=c.minAcademicYear?'match':'conflict',basis:parsed==null?'missing-profile':parsed>=c.minAcademicYear?'confirmed-profile':'conflict',text:parsed==null?`Add your academic year to check the published minimum of year ${c.minAcademicYear}`:`Academic year ${raw}; published minimum is year ${c.minAcademicYear}`});}
 check(c.studentStatuses,p?.studentStatus,'current student status','studentStatus');check(c.studyDestinations,p?.studyDestination,'study destination','studyDestination');check(c.programmes,p?.programme,'academic programme','programme');
 const numeric=(field:'age'|'graduationYear',value:number|undefined,min:number|undefined,max:number|undefined,label:string)=>{if(min==null&&max==null)return;const ok=value!=null&&Number.isFinite(value);const matches=ok&&(min==null||value!>=min)&&(max==null||value!<=max);reasons.push({field,kind:!ok?'unknown':matches?'match':'conflict',basis:!ok?'missing-profile':matches?'confirmed-profile':'conflict',text:!ok?`Add your ${label} to check the published range`:`${label}: ${value}; published range ${min??'not specified'} to ${max??'not specified'}`});};
 numeric('age',p?.age,c.minAge,c.maxAge,'age');for(const rule of c.ageByResidence||[]){if(p?.country&&rule.countries.some(v=>v.toLowerCase()===p.country!.trim().toLowerCase()))numeric('age',p?.age,rule.minAge,undefined,`minimum age for residents of ${p.country}`);else if(!p?.country)reasons.push({field:'country',text:'Add country of residence to evaluate country-specific age rules',kind:'unknown',basis:'missing-profile'});}numeric('graduationYear',p?.graduationYear?.trim()?Number(p.graduationYear):undefined,c.graduationYearMin,c.graduationYearMax,'graduation year');
 if(c.minGpa!=null){const comparable=p?.gpa!=null&&p?.gpaScale===c.gpaScale;const passed=comparable&&p!.gpa!>=c.minGpa;reasons.push({field:'gpa',kind:!comparable?'unknown':passed?'match':'conflict',basis:!comparable?'missing-profile':passed?'confirmed-profile':'conflict',text:!comparable?`Confirm GPA on the published ${c.gpaScale}-point scale; no conversion is assumed`:`GPA ${p!.gpa}/${p!.gpaScale}; minimum ${c.minGpa}/${c.gpaScale}`});}
 if(c.languages?.length){const supplied=(p?.languages||'').split(',').map(v=>v.trim().toLowerCase()).filter(Boolean);const known=c.languages.some(v=>supplied.includes(v.toLowerCase()));reasons.push({field:'languages',kind:known?'match':'unknown',basis:known?'confirmed-profile':'missing-profile',text:known?'A required language is recorded':`Confirm proficiency in at least one of: ${c.languages.join(', ')}`});}
 for(const r of o.rules||[])check(r.values,p?.[r.field] as string|undefined,r.note||r.field,r.field);
 for(const skill of o.skills){const have=(p?.skills||'').split(',').map(s=>s.trim().toLowerCase()).includes(skill.toLowerCase());reasons.push({text:have?`${skill} listed in your skills`:`${skill} skill needs confirmation`,kind:have?'match':'unknown',basis:have?'confirmed-profile':'missing-profile',field:'skills'});}
 if(!o.eligibilityComplete)reasons.push({text:'Source requirements are incomplete; eligibility needs review',kind:'unknown',basis:'source-unspecified'});
 if(o.extraEligibility)reasons.push({text:o.extraEligibility,kind:'unknown',basis:'source-unspecified'});
 const status=deadlineState(o,now);
 if(['Closed','Historical round'].includes(status.label))reasons.push({text:'Application window has closed; this is availability, not a qualification conflict',kind:'unknown',basis:'source-unspecified'});
 else if(['Opening soon','Expected to reopen','Deadline not specified','Deadline not announced','Source unavailable','Awaiting verification'].includes(status.label))reasons.push({text:status.label==='Deadline not specified'?'Confirm the application window with the provider':'Applications are not currently open',kind:'unknown',basis:'source-unspecified'});
 else reasons.push({text:'Recorded application window open; confirm with the source',kind:'match',basis:'confirmed-profile'});
 const conflicts=reasons.some(r=>r.kind==='conflict');const unknown=reasons.some(r=>r.kind==='unknown');
 const label=conflicts?'Not eligible':!p?'Needs confirmation':unknown?(reasons.some(r=>r.kind==='match'&&r.field)?'Possible match':'Needs confirmation'):'Strong match';
 const eligibility=conflicts?'KNOWN ELIGIBILITY CONFLICT':!p?'MORE INFORMATION NEEDED':unknown?'POTENTIALLY ELIGIBLE':'ELIGIBLE BASED ON KNOWN DATA';
 return {label:['Closed','Historical round'].includes(status.label)?'Expired or closed':label,reasons,eligibility:['Closed','Historical round'].includes(status.label)?'EXPIRED OR CLOSED':eligibility,deadline:status,preferences:preferenceAlignment(o,p),nextAction:status.label==='Closed'?'Review the recorded cycle and reopening information':conflicts?'Check the published conflict before applying':unknown?'Confirm missing facts and source requirements':'Review the source and start your readiness checklist'};
}
export function readinessChecklist(o:Opportunity,p:Profile|null){return [...o.documents.map(label=>({label,origin:'document' as const,state:p?.documentStates?.[label]||(p?.readyDocuments?.includes(label)?'Ready':'Missing') as ReadinessState,done:(p?.documentStates?.[label]||(p?.readyDocuments?.includes(label)?'Ready':'Missing'))==='Ready'})),...o.requirements.map(label=>({label,origin:'requirement' as const,state:'Missing' as ReadinessState,done:false}))];}
export function trustSignals(o:Opportunity,now=new Date()){const signals:string[]=[];if(o.sample)return ['Fictional sample; no real application'];if(!o.officialSourceUrl&&(!o.sourceUrl||!['Official organization','Government','University','Recognized program'].includes(o.sourceType)))signals.push('Needs verification: official source is missing');if(o.reviewState==='Needs recheck'||o.reviewState==='Awaiting verification'||o.reviewState==='Rejected')signals.push('Source review: '+o.reviewState);if(!o.provider.trim())signals.push('Provider identity is unclear');if(o.paymentRequest==='Unclear payment request')signals.push('Potential concern: payment request needs official confirmation');if(!o.checkedAt||now.getTime()-Date.parse(o.checkedAt)>30*86400000)signals.push('Source check is missing or older than 30 days');try{const a=new URL(o.officialSourceUrl||o.sourceUrl),b=new URL(o.applyUrl);if(a.hostname!==b.hostname)signals.push('Source and application use different domains; external application portals may be legitimate')}catch{}return signals;}
export function meaningfulChanges(before:Opportunity|null,after:Opportunity){if(!before)return ['created'];const changes:string[]=[];const groups:Record<string,(keyof Opportunity)[]>={deadline:['rounds','activeRoundId','availability','openingDate','deadline','deadlineDate','deadlineTimezone','deadlinePrecision','opens','deadlineType','acceptsLateApplications'],eligibility:['geographicEligibility','education','nationalities','countries','fields','skills','academicYears','experiences','graduationStatuses','minExperienceMonths','rules','criteria','requirements','extraEligibility','eligibilityComplete'],funding:['funding','benefits'],application:['applyUrl','process','documents','preparationRequirements'],review:['linkChecks','verification','checkedAt','verificationNote','sourceEvidence','reviewState','officialSourceUrl','sourceUrl'],publication:['published','workflow'],content:['title','provider','summary','description','tags','cycle']};for(const [label,keys]of Object.entries(groups))if(keys.some(k=>JSON.stringify(before[k])!==JSON.stringify(after[k])))changes.push(label);const prev=deadlineState(before),next=deadlineState(after);if(['Closed','Historical round'].includes(prev.label)&&['Open','Closing soon','Rolling'].includes(next.label))changes.push('reopened');if(prev.label!=='Closed'&&next.label==='Closed')changes.push('closed');return changes;}
export function isAdmin(email:string, allowlist:string|undefined){return !!allowlist && allowlist.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());}
export function safeUrl(value:string){if(!value)return true;try{const u=new URL(value),host=u.hostname.toLowerCase();return u.protocol==='https:'&&!u.username&&!u.password&&host.includes('.')&&!host.endsWith('.local')&&!host.endsWith('.internal')&&host!=='localhost'&&!/^\d+\.\d+\.\d+\.\d+$/.test(host)&&!host.includes(':')&&!u.hash;}catch{return false;}}
export function preferenceAlignment(o:Opportunity,p:Profile|null){const result:string[]=[];if(p?.funding&&p.funding!=='Any funding')result.push(o.funding===p.funding?`${o.funding} matches your funding preference`:`Funding preference: ${p.funding}; this listing: ${o.funding||'Not specified'}`);if(p?.mode&&p.mode!=='Any')result.push(o.mode===p.mode?`${o.mode} matches your format preference`:`Format preference: ${p.mode}; this listing: ${o.mode}`);if(p?.categories?.includes(o.category))result.push(`${o.category} is in your interests`);return result;}

export function sourceReviewLabel(o:Opportunity,now=new Date()){
 if(o.sample)return 'Fictional sample';
 if(o.reviewState==='Rejected')return 'Rejected review';
 if(o.reviewState==='Awaiting verification')return 'Awaiting verification';
 if(o.reviewState==='Needs recheck')return 'Needs recheck';
 if(o.verification==='Potential issue')return 'Potential issue';
 // A stored curator label alone is not current review evidence. Keep older records
 // visible, but do not present them as freshly checked when evidence is absent.
 if(!o.checkedAt||!Number.isFinite(Date.parse(o.checkedAt))||!o.reviewConfirmed||!o.sourceEvidence?.length)return 'Needs review';
 if(now.getTime()-Date.parse(o.checkedAt)>30*86400000)return 'Needs recheck';
 return o.verification;
}
