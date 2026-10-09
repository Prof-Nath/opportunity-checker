import type {Opportunity} from './domain';
/** Canonical programme identity, used for review safeguards; not a claim of equivalence across providers. */
export function programmeKey(provider:string,title:string){return [provider,title].map(v=>v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()).join('|');}
export function sameProgramme(a:Opportunity,b:Opportunity){if(a.sample||b.sample)return false;if(programmeKey(a.provider,a.title)===programmeKey(b.provider,b.title))return true;try{const x=new URL(a.sourceUrl),y=new URL(b.sourceUrl);return a.provider.trim().toLowerCase()===b.provider.trim().toLowerCase()&&x.origin===y.origin&&x.pathname.replace(/\/$/,'')===y.pathname.replace(/\/$/,'')&&x.pathname!=='/';}catch{return false;}}
