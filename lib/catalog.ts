import {database} from './store';
import {normalizeOpportunity,matchOpportunity,deadlineState} from './domain';
import type {Profile,Opportunity} from './domain';
import {operations} from './config';
import {HttpError} from './protection';
export async function catalogue(params:URLSearchParams,userId:string|null,admin:boolean,profile:Profile|null){
 const view=params.get('view')||'discover';if(['passport','onboarding','alerts'].includes(view))return {items:[] as Opportunity[],pagination:{page:1,limit:12,total:0,hasMore:false,bounded:false}};const limit=Math.min(Number(params.get('limit')||operations.pageSize),operations.maxPageSize);const page=Number(params.get('page')||1);if(!Number.isInteger(limit)||limit<1||!Number.isInteger(page)||page<1||page>100000)throw new HttpError(400,'Invalid pagination.');
 const where:string[]=[];const bindings:(string|number)[]=[];const add=(sql:string,...v:(string|number)[])=>{where.push(sql);bindings.push(...v)};
 if(!(admin&&['admin','detail'].includes(view)))add('o.published=1');
 const id=params.get('id');if(view==='detail'){if(!id||id.length>80)throw new HttpError(400,'Opportunity ID required.');add('o.id=?',id)}
 if(view==='saved'){if(!userId)add('1=0');else add('EXISTS(SELECT 1 FROM saves s WHERE s.user_id=? AND s.opportunity_id=o.id)',userId)}
 if(view==='tracker'){if(!userId)add('1=0');else add('EXISTS(SELECT 1 FROM applications a WHERE a.user_id=? AND a.opportunity_id=o.id)',userId)}
 const q=params.get('q')||'';if(q.length>200)throw new HttpError(400,'Search is too long.');if(q)add("o.search LIKE ? ESCAPE '\\'",'%'+q.toLowerCase().replace(/[\\%_]/g,'\\$&')+'%');
 for(const key of ['category','location','mode','funding'] as const){const v=params.get(key);if(v){if(v.length>300)throw new HttpError(400,'Filter is too long.');add(`o.${key}=?`,v)}}
 const dataset=params.get('dataset')||(['discover','home'].includes(view)?'real':'');if(dataset==='real')add('o.sample=0');if(dataset==='sample')add('o.sample=1');
 const audience=params.get('audience');if(audience==='Nigeria')add("(json_extract(o.data,'$.geographicEligibility') IN ('Worldwide','African Union member states') OR EXISTS(SELECT 1 FROM json_each(json_extract(o.data,'$.nationalities')) n WHERE lower(n.value)='nigeria') OR EXISTS(SELECT 1 FROM json_each(json_extract(o.data,'$.countries')) n WHERE lower(n.value)='nigeria'))");
 for(const [param,path]of [['education','education'],['field','fields']] as const){const v=params.get(param);if(v)add(`(json_array_length(json_extract(o.data,'$.${path}'))=0 OR EXISTS(SELECT 1 FROM json_each(json_extract(o.data,'$.${path}')) e WHERE lower(e.value)=lower(?)))`,v)}
 const reviewState=params.get('reviewState');if(admin&&view==='admin'&&reviewState)add("json_extract(o.data,'$.reviewState')=?",reviewState);
 const verification=params.get('verification');if(verification)add("json_extract(o.data,'$.verification')=?",verification);const savedFilter=params.get('saved');if(savedFilter==='true'){if(!userId)add('1=0');else add('EXISTS(SELECT 1 FROM saves s WHERE s.user_id=? AND s.opportunity_id=o.id)',userId)}
 const workflow=params.get('workflow');if(workflow&&admin)add('o.workflow=?',workflow);const provider=params.get('provider');if(provider)add("json_extract(o.data,'$.provider')=?",provider);
 const sort=params.get('sort')||'relevant';const scoreParts:string[]=[],scoreArgs:(string|number)[]=[];
 for(const [path,value]of [['education',profile?.education],['nationalities',profile?.nationality],['fields',profile?.field],['academicYears',profile?.academicYear],['countries',profile?.country],['experiences',profile?.experience],['graduationStatuses',profile?.graduationStatus]]){if(value){scoreParts.push(`CASE WHEN json_array_length(json_extract(o.data,'$.${path}'))>0 THEN CASE WHEN EXISTS(SELECT 1 FROM json_each(json_extract(o.data,'$.${path}')) x WHERE lower(trim(x.value))=lower(trim(?))) THEN 2 ELSE -8 END ELSE 0 END`);scoreArgs.push(value);}}
 const score=scoreParts.length?scoreParts.join('+'):'0.0';const order=sort==='saved'&&view==='saved'?"(SELECT s.created_at FROM saves s WHERE s.user_id=? AND s.opportunity_id=o.id) DESC,o.id ASC":sort==='verified'?"json_extract(o.data,'$.checkedAt') DESC,o.id ASC":sort==='deadline'?"CASE WHEN o.deadline IS NULL THEN 1 ELSE 0 END,o.deadline ASC,o.id ASC":sort==='relevant'?`(${score}) DESC,o.updated_at DESC,o.id ASC`:'o.updated_at DESC,o.id ASC';
 const args=sort==='saved'&&view==='saved'?[...bindings,userId||'']:sort==='relevant'?[...bindings,...scoreArgs]:bindings;const db=database();const clause=where.length?where.join(' AND '):'1=1';const match=params.get('match'),status=params.get('status');
 const count=await db.prepare(`SELECT count(*) AS total FROM opportunities o WHERE ${clause}`).bind(...bindings).first<{total:number}>();
 if(!match&&!status){const r=await db.prepare(`SELECT o.data,o.revision FROM opportunities o WHERE ${clause} ORDER BY ${order} LIMIT ? OFFSET ?`).bind(...args,limit,(page-1)*limit).all<{data:string;revision:string}>();return {items:r.results.map(r=>({...normalizeOpportunity(JSON.parse(r.data)),revision:r.revision})),pagination:{page,limit,total:count?.total||0,hasMore:(count?.total||0)>page*limit,bounded:false}};}
 // Exact dynamic match/status filters inspect small batches, stopping after one page plus a lookahead.
 let offset=0,accepted=0,more=true;const items:Opportunity[]=[];const skip=(page-1)*limit;
 while(more&&offset<1000&&items.length<=limit){const batch=await db.prepare(`SELECT o.data,o.revision FROM opportunities o WHERE ${clause} ORDER BY ${order} LIMIT 50 OFFSET ?`).bind(...args,offset).all<{data:string;revision:string}>();more=batch.results.length===50;offset+=50;for(const r of batch.results){const o={...normalizeOpportunity(JSON.parse(r.data)),revision:r.revision};if((!match||matchOpportunity(o,profile).label===match)&&(!status||deadlineState(o).label===status)){if(accepted++>=skip)items.push(o);if(items.length>limit)break;}}}
 const hasMore=items.length>limit;return {items:items.slice(0,limit),pagination:{page,limit,total:null,hasMore,bounded:more&&offset>=1000}};
}
