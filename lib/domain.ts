export type Profile = {
 name?: string; education?: string; institution?: string; field?: string; academicYear?: string;
 country?: string; nationality?: string; ageRange?: string; interests?: string; skills?: string;
 career?: string; categories?: string[]; locations?: string; mode?: string; funding?: string;
 relocate?: string; experience?: string; graduationYear?: string; readyDocuments?: string[];
};
export type Opportunity = {
 id: string; title: string; provider: string; category: string; summary: string; benefits: string;
 location: string; mode: string; funding: string; education: string[]; nationalities: string[];
 fields: string[]; skills: string[]; academicYears: string[]; requirements: string[];
 documents: string[]; process: string[]; opens: string | null; deadline: string | null;
 deadlineType: 'fixed'|'rolling'|'unknown'|'reopen'; sourceUrl: string; applyUrl: string;
 sourceType: string; verification: 'Needs review'|'Official source'|'Verified'|'Potential issue';
 checkedAt: string | null; verificationNote: string; eligibilityComplete: boolean;
 extraEligibility: string; sample: boolean; published: boolean; addedAt: string;
};
export type Application = { id: string; opportunityId: string; stage: string; notes: string; checklist: {label:string;done:boolean}[]; importantDate: string; applicationUrl: string; updatedAt: string };
export function deadlineState(o: Opportunity, now = new Date()) {
 const t=now.getTime();
 if(o.opens && Date.parse(o.opens)>t) return {label:'Opening soon',tone:'blue',days:null};
 if(o.deadlineType==='rolling') return {label:'Rolling',tone:'blue',days:null};
 if(o.deadlineType==='reopen') return {label:'Expected to reopen',tone:'muted',days:null};
 if(!o.deadline) return {label:'Deadline not specified',tone:'muted',days:null};
 const days=Math.ceil((Date.parse(o.deadline)-t)/86400000);
 if(days<=0) return {label:'Closed',tone:'muted',days:0};
 return {label:days<=14?'Closing soon':'Open',tone:days<=14?'amber':'green',days};
}
export function matchOpportunity(o: Opportunity, p: Profile | null, now = new Date()) {
 const reasons: {text:string;kind:'match'|'conflict'|'unknown'}[]=[];
 const check=(values:string[],value:string|undefined,label:string)=>{
  if(!values.length) return;
  if(!value) reasons.push({text:`Add your ${label} to check this requirement`,kind:'unknown'});
  else if(values.map(v=>v.toLowerCase()).includes(value.toLowerCase())) reasons.push({text:`${value} accepted`,kind:'match'});
  else reasons.push({text:`Requires ${label}: ${values.join(', ')}; your profile: ${value}`,kind:'conflict'});
 };
 check(o.education,p?.education,'education level'); check(o.nationalities,p?.nationality,'nationality');
 check(o.fields,p?.field,'field of study'); check(o.academicYears,p?.academicYear,'academic year');
 for(const skill of o.skills){const have=(p?.skills||'').split(',').map(s=>s.trim().toLowerCase()).includes(skill.toLowerCase());reasons.push({text:have?`${skill} listed in your skills`:`${skill} skill needs confirmation`,kind:have?'match':'unknown'});}
 if(!o.eligibilityComplete) reasons.push({text:'Source requirements are incomplete; eligibility needs review',kind:'unknown'});
 if(o.extraEligibility) reasons.push({text:o.extraEligibility,kind:'unknown'});
 const status=deadlineState(o,now);
 if(status.label==='Closed') reasons.push({text:'Application deadline has passed',kind:'conflict'});
 else if(status.label==='Opening soon'||status.label==='Expected to reopen') reasons.push({text:'Applications are not currently open',kind:'unknown'});
 else if(status.label==='Deadline not specified') reasons.push({text:'Confirm the application window with the provider',kind:'unknown'});
 else reasons.push({text:'Application window open',kind:'match'});
 const conflicts=reasons.filter(r=>r.kind==='conflict').length;
 const unknown=reasons.filter(r=>r.kind==='unknown').length;
 const label=conflicts?'Not eligible':!p?'Unknown':unknown?(reasons.some(r=>r.kind==='match'&&r.text!=='Application window open')?'Possible match':'Unknown'):'Strong match';
 return {label,reasons};
}
export function isAdmin(email:string, allowlist:string|undefined){return !!allowlist && allowlist.split(',').map(s=>s.trim().toLowerCase()).filter(Boolean).includes(email.toLowerCase());}
export function safeUrl(value:string){if(!value)return true;try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
