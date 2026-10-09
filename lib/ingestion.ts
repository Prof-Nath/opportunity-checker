import type {Opportunity} from './domain';
import {programmeKey,sameProgramme} from './duplicates';
import {opportunitySchema} from './validation';
import {normalizeOpportunity} from './domain';
/** Strict CSV parser: quoted commas/newlines and escaped quotes; no formula evaluation. */
export function parseCsv(text:string){const rows:string[][]=[];let row:string[]=[],value='',quoted=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){value+='"';i++}else if(!value||quoted)quoted=!quoted;else throw new Error('Unexpected quote')}else if(c===','&&!quoted){row.push(value);value=''}else if((c==='\n'||c==='\r')&&!quoted){if(c==='\r'&&text[i+1]==='\n')i++;row.push(value);if(row.some(v=>v.trim()))rows.push(row);row=[];value=''}else value+=c;}if(quoted)throw new Error('Unclosed CSV quote');row.push(value);if(row.some(v=>v.trim()))rows.push(row);if(!rows.length)return [];const keys=rows.shift()!.map(v=>v.trim());if(new Set(keys).size!==keys.length||keys.some(v=>!v||['__proto__','constructor','prototype'].includes(v)))throw new Error('Invalid CSV headers');return rows.map((values,i)=>{if(values.length!==keys.length)throw new Error(`Row ${i+2}: column count differs from headers`);return Object.fromEntries(keys.map((k,j)=>[k,values[j]]))})}
const arrayFields=['education','nationalities','fields','skills','academicYears','requirements','documents','process','countries','experiences','graduationStatuses','tags'];
export function validateImport(format:'json'|'csv',text:string){
 let records:unknown;try{records=format==='csv'?parseCsv(text):JSON.parse(text)}catch(e){return {records:[],errors:[{row:0,error:e instanceof Error?e.message:'Invalid import format'}]};}
 if(!Array.isArray(records)||records.length<1||records.length>50)return {records:[],errors:[{row:0,error:'Import 1–50 records per batch'}]};
 const errors:{row:number;error:string}[]=[];const accepted:Opportunity[]=[];
 for(let i=0;i<records.length;i++){
  const raw=records[i];if(!raw||typeof raw!=='object'||Array.isArray(raw)){errors.push({row:i+1,error:'Expected an opportunity object'});continue}
  const r={...raw};if(Array.isArray(r.preparationRequirements))r.preparationRequirements=r.preparationRequirements.map((v:unknown)=>v&&typeof v==='object'?{...v,classification:'Needs verification'}:v);
  if(format==='csv'){for(const f of arrayFields)if(f in r)r[f]=r[f]?String(r[f]).split('|').map(v=>v.trim()).filter(Boolean):[];for(const f of ['sample','eligibilityComplete'])if(f in r){if(!['true','false',''].includes(r[f])){errors.push({row:i+1,error:`${f}: use true or false`});}r[f]=r[f]==='true'}for(const f of ['opens','deadline','checkedAt','deadlineDate'])if(r[f]==='')r[f]=null;}
  const base={id:crypto.randomUUID(),title:'',provider:'',category:'Other',summary:'',benefits:'',location:'Not specified',mode:'Not specified',funding:'Not specified',education:[],nationalities:[],fields:[],skills:[],academicYears:[],requirements:[],documents:[],process:[],opens:null,deadline:null,deadlineType:'unknown',sourceUrl:'',applyUrl:'',sourceType:'Manual review',checkedAt:null,verificationNote:'Imported candidate; source statements require human review.',eligibilityComplete:false,extraEligibility:'',sample:false,addedAt:new Date().toISOString()};
  // Imports never transfer publication or verification authority.
  const parsed=opportunitySchema.safeParse({...base,...r,published:false,workflow:'Needs Review',verification:'Needs review',reviewConfirmed:false,reviewState:'Awaiting verification',checkedAt:null});
  if(!parsed.success)errors.push({row:i+1,error:parsed.error.issues.map(v=>`${v.path.join('.')}: ${v.message}`).join('; ')});
  else accepted.push(normalizeOpportunity(parsed.data));
 }
 const signatures=accepted.filter(o=>!o.sample).map(o=>programmeKey(o.provider,o.title));if(new Set(signatures).size!==signatures.length)errors.push({row:0,error:'Duplicate provider/title candidates in this import'});
 if(accepted.some((o,i)=>accepted.slice(i+1).some(other=>sameProgramme(o,other))))errors.push({row:0,error:'Duplicate or near-duplicate programme/source candidates'});
 const ids=accepted.map(o=>o.id);if(new Set(ids).size!==ids.length)errors.push({row:0,error:'Duplicate record IDs in import'});
 return {records:errors.length?[]:accepted,errors};
}
export interface OpportunityIngestionProvider { readCandidates():Promise<unknown[]>; }
