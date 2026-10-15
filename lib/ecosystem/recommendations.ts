import {previewPassport,type BoundAccounts} from './consent';
import {deadlineState,type Opportunity} from '../domain';

const labels:Record<string,string>={python:'python',cybersecurity:'cybersecurity',ai:'artificial intelligence',web:'web development',design:'ui/ux'};
/** Synthetic preview helper only; no profile merge, background sync or delivery. */
export function previewRecommendations(snapshot:unknown,consent:unknown,accounts:BoundAccounts,opportunities:Opportunity[],now:string){
 const passport=previewPassport(snapshot,consent,accounts,now);
 return opportunities.filter(o=>o.published&&!o.sample&&o.reviewState==='Verified'&&
  ['Scholarship','Internship','SIWES / Industrial training'].includes(o.category)&&
  ['Open','Closing soon','Rolling'].includes(deadlineState(o,new Date(now)).label))
  .flatMap(o=>{
   const terms=o.skills.map(s=>s.trim().toLowerCase());
   const skills=passport.skills.filter(s=>terms.includes(labels[s])||terms.includes(s));
   return skills.length?[{opportunityId:o.id,sharedSkills:skills,reason:'Matches explicitly shared skills; confirm all official eligibility requirements.'}]:[];
  });
}
