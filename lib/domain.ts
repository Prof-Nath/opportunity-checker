export type Profile = {
 name?: string; education?: string; institution?: string; field?: string; academicYear?: string;
 country?: string; nationality?: string; ageRange?: string; interests?: string; skills?: string;
 career?: string; categories?: string[]; locations?: string; mode?: string; funding?: string;
 relocate?: string; experience?: string; graduationYear?: string; graduationStatus?: string; experienceMonths?: number; readyDocuments?: string[]; documentStates?: Record<string, ReadinessState>;
};
export type ReadinessState = 'Ready'|'Missing'|'Needs update'|'Not specified';
export type Opportunity = {
 id: string; title: string; provider: string; category: string; summary: string; benefits: string;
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
export type Application = { id: string; opportunityId: string; stage: string; notes: string; checklist: {label:string;done:boolean;state?:ReadinessState;origin?:'document'|'requirement'|'custom'}[]; importantDate: string; applicationUrl: string; updatedAt: string; dateApplied?:string; followUpDate?:string; nextAction?:string };
export function normalizeOpportunity(o:Opportunity):Opportunity{return {...o,description:o.description||'',countries:o.countries||[],experiences:o.experiences||[],graduationStatuses:o.graduationStatuses||[],tags:o.tags||[],rules:o.rules||[],deadlinePrecision:o.deadlinePrecision||(o.deadline?'timestamp':'unknown'),deadlineDate:o.deadlineDate||null,deadlineTimezone:o.deadlineTimezone||'',cycle:o.cycle||'',workflow:o.workflow==='Published'&&!o.published?'Draft':o.workflow||(o.published?'Published':'Draft'),closedOverride:!!o.closedOverride,paymentRequest:o.paymentRequest||'Not specified',officialSourceUrl:o.officialSourceUrl||(['Official organization','Government','University','Recognized program'].includes(o.sourceType)?o.sourceUrl:''),reviewConfirmed:!!o.reviewConfirmed};}
export function deadlineState(o: Opportunity, now = new Date()) {
 const t=now.getTime();const state=(label:string,tone:string,days:number|null=null,calendarDays:number|null=null)=>({label,tone,days,calendarDays});
 if(o.closedOverride||o.workflow==='Expired')return state('Closed','muted',0);
 if(o.opens && Date.parse(o.opens)>t) return state('Opening soon','blue');
 if(o.deadlineType==='rolling') return state('Rolling','blue');
 if(o.deadlineType==='reopen') return state('Expected to reopen','muted');
 if(o.deadlinePrecision==='date'&&o.deadlineDate){
  let today=now.toISOString().slice(0,10);
  if(o.deadlineTimezone){try{today=new Intl.DateTimeFormat('en-CA',{timeZone:o.deadlineTimezone,year:'numeric',month:'2-digit',day:'2-digit'}).format(now)}catch{}}
  const calendarDays=Math.round((Date.parse(o.deadlineDate+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
  // Without a source timezone, allow the latest calendar day worldwide before declaring it closed.
  const certainlyPast=o.deadlineTimezone?calendarDays<0:t>=Date.parse(o.deadlineDate+'T00:00:00Z')+36*3600000;
  return state(certainlyPast?'Closed':calendarDays<=14?'Closing soon':'Open',certainlyPast?'muted':calendarDays<=14?'amber':'green',null,calendarDays);
 }
 if(!o.deadline) return state('Deadline not specified','muted');
 const days=Math.ceil((Date.parse(o.deadline)-t)/86400000);
 if(days<=0) return state('Closed','muted',0);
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
 check(o.education,p?.education,'education level','education');check(o.nationalities,p?.nationality,'nationality','nationality');check(o.countries,p?.country,'country of residence','country');check(o.fields,p?.field,'field of study','field');check(o.academicYears,p?.academicYear,'academic year','academicYear');check(o.experiences,p?.experience,'experience level','experience');check(o.graduationStatuses,p?.graduationStatus,'graduation status','graduationStatus');
 if(o.minExperienceMonths!=null){if(p?.experienceMonths==null)reasons.push({text:`Confirm at least ${o.minExperienceMonths} months of experience`,kind:'unknown',basis:'missing-profile',field:'experienceMonths'});else reasons.push({text:`${p.experienceMonths} months recorded; ${o.minExperienceMonths} required`,kind:p.experienceMonths>=o.minExperienceMonths?'match':'conflict',basis:p.experienceMonths>=o.minExperienceMonths?'confirmed-profile':'conflict',field:'experienceMonths'});}
 for(const r of o.rules||[])check(r.values,p?.[r.field] as string|undefined,r.note||r.field,r.field);
 for(const skill of o.skills){const have=(p?.skills||'').split(',').map(s=>s.trim().toLowerCase()).includes(skill.toLowerCase());reasons.push({text:have?`${skill} listed in your skills`:`${skill} skill needs confirmation`,kind:have?'match':'unknown',basis:have?'confirmed-profile':'missing-profile',field:'skills'});}
 if(!o.eligibilityComplete)reasons.push({text:'Source requirements are incomplete; eligibility needs review',kind:'unknown',basis:'source-unspecified'});
 if(o.extraEligibility)reasons.push({text:o.extraEligibility,kind:'unknown',basis:'source-unspecified'});
 const status=deadlineState(o,now);
 if(status.label==='Closed')reasons.push({text:'Application window has closed',kind:'conflict',basis:'conflict'});
 else if(['Opening soon','Expected to reopen','Deadline not specified'].includes(status.label))reasons.push({text:status.label==='Deadline not specified'?'Confirm the application window with the provider':'Applications are not currently open',kind:'unknown',basis:'source-unspecified'});
 else reasons.push({text:'Application window open',kind:'match',basis:'confirmed-profile'});
 const conflicts=reasons.some(r=>r.kind==='conflict');const unknown=reasons.some(r=>r.kind==='unknown');
 const label=conflicts?'Not eligible':!p?'Needs confirmation':unknown?(reasons.some(r=>r.kind==='match'&&r.field)?'Possible match':'Needs confirmation'):'Strong match';
 return {label,reasons};
}
export function readinessChecklist(o:Opportunity,p:Profile|null){return [...o.documents.map(label=>({label,origin:'document' as const,state:p?.documentStates?.[label]||(p?.readyDocuments?.includes(label)?'Ready':'Missing') as ReadinessState,done:(p?.documentStates?.[label]||(p?.readyDocuments?.includes(label)?'Ready':'Missing'))==='Ready'})),...o.requirements.map(label=>({label,origin:'requirement' as const,state:'Missing' as ReadinessState,done:false}))];}
export function trustSignals(o:Opportunity,now=new Date()){const signals:string[]=[];if(o.sample)return ['Fictional sample; no real application'];if(!o.officialSourceUrl&&(!o.sourceUrl||!['Official organization','Government','University','Recognized program'].includes(o.sourceType)))signals.push('Needs verification: official source is missing');if(!o.provider.trim())signals.push('Provider identity is unclear');if(o.paymentRequest==='Unclear payment request')signals.push('Potential concern: payment request needs official confirmation');if(!o.checkedAt||now.getTime()-Date.parse(o.checkedAt)>30*86400000)signals.push('Source check is missing or older than 30 days');try{const a=new URL(o.officialSourceUrl||o.sourceUrl),b=new URL(o.applyUrl);if(a.hostname!==b.hostname)signals.push('Source and application use different domains; external application portals may be legitimate')}catch{}return signals;}
export function meaningfulChanges(before:Opportunity|null,after:Opportunity){if(!before)return ['created'];const changes:string[]=[];const groups:Record<string,(keyof Opportunity)[]>={deadline:['deadline','deadlineDate','deadlineTimezone','deadlinePrecision','opens','deadlineType'],eligibility:['education','nationalities','countries','fields','skills','academicYears','experiences','graduationStatuses','minExperienceMonths','rules','requirements','extraEligibility','eligibilityComplete'],funding:['funding','benefits'],application:['applyUrl','process','documents'],review:['verification','checkedAt','verificationNote','officialSourceUrl','sourceUrl'],publication:['published','workflow'],content:['title','provider','summary','description','tags','cycle']};for(const [label,keys]of Object.entries(groups))if(keys.some(k=>JSON.stringify(before[k])!==JSON.stringify(after[k])))changes.push(label);const prev=deadlineState(before),next=deadlineState(after);if(prev.label==='Closed'&&['Open','Closing soon','Rolling'].includes(next.label))changes.push('reopened');if(prev.label!=='Closed'&&next.label==='Closed')changes.push('closed');return changes;}
export function isAdmin(email:string, allowlist:string|undefined){return !!allowlist && allowlist.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());}
export function safeUrl(value:string){if(!value)return true;try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
