import {safeUrl} from './domain';
import type {Opportunity} from './domain';
/** Curated hosts only. Additional hosts require an explicit server-side operational allowlist. */
export const reviewedLinkHosts=['aws.amazon.com','www.awseducate.com','www.ycombinator.com','apply.ycombinator.com','www.startupschool.org','www.ox.ac.uk','jobs.au.int','au.int','careers.au.int','career2.successfactors.eu','thepollinationproject.org','thepollinationproject.smapply.us','cscuk.fcdo.gov.uk','portal.csccentralonline.org.uk'];
export async function checkSourceLink(url:string,kind:'source'|'application',hosts:readonly string[],fetcher:typeof fetch=fetch):Promise<NonNullable<Opportunity['linkChecks']>[number]>{
 const record:NonNullable<Opportunity['linkChecks']>[number]={kind,url,finalUrl:url,checkedAt:new Date().toISOString(),status:'Unavailable',redirects:[]};
 const permitted=(value:string)=>safeUrl(value)&&!!value&&hosts.includes(new URL(value).hostname.toLowerCase());if(!permitted(url))return record;
 let current=url;
 try{for(let hop=0;hop<=3;hop++){const response=await fetcher(current,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(8000),headers:{Accept:'text/html'}});record.httpStatus=response.status;record.finalUrl=current;
 if([301,302,303,307,308].includes(response.status)){const location=response.headers.get('location');if(!location)return record;const next=new URL(location,current).href;if(!permitted(next))return record;if(hop===3){record.status='Redirect limit';return record;}record.redirects.push(next);current=next;continue;}
 record.status=response.status>=200&&response.status<300?'Reachable':[404,410].includes(response.status)?'Broken':'Unavailable';return record;}
 }catch{/* Timeout, access wall and transient network errors never mean closed. */}
 return record;
}
