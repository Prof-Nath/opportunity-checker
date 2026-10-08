import {env} from 'cloudflare:workers';
import {curatedCatalogue} from './curated-catalogue';
import {opportunitySchema} from './validation';
import {fixtures} from './fixtures';
import {isAdmin,normalizeOpportunity} from './domain';
import type {Opportunity} from './domain';
export function database(){if(!env.DB)throw new Error('Database temporarily unavailable');return env.DB;}
export function adminFor(email:string){return isAdmin(email,(env as unknown as {ADMIN_EMAILS?:string}).ADMIN_EMAILS);}
export function indexValues(o:Opportunity){return [o.category,o.location,o.mode,o.funding,[o.title,o.provider,o.summary,...o.skills,...(o.tags||[])].join(' ').toLowerCase(),o.deadline||o.deadlineDate||null,o.sample?1:0,o.workflow||(o.published?'Published':'Draft')];}
export async function ensureFixtures(){
 const db=database();const seeded=await db.prepare('SELECT value FROM metadata WHERE key=?').bind('fixtures-v2').first();
 if(!seeded)await db.batch([...fixtures.map(o=>db.prepare('INSERT OR IGNORE INTO opportunities (id,data,published,updated_at) VALUES (?,?,?,?)').bind(o.id,JSON.stringify(o),1,o.addedAt)),db.prepare('INSERT OR IGNORE INTO metadata (key,value) VALUES (?,?)').bind('fixtures-v2','1')]);
 const curated=await db.prepare("SELECT value FROM metadata WHERE key='catalogue-curation-2026-10-08'").first();
 if(!curated){const now=new Date().toISOString();const rows=curatedCatalogue.map(input=>({...opportunitySchema.parse(input),revision:crypto.randomUUID()}));await db.batch([...rows.flatMap(o=>[db.prepare('INSERT OR IGNORE INTO opportunities (id,data,published,updated_at,revision,category,location,mode,funding,search,deadline,sample,workflow,indexed) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,1)').bind(o.id,JSON.stringify(o),1,now,o.revision,...indexValues(o)),db.prepare('INSERT INTO opportunity_versions (id,opportunity_id,actor,before,after,changes,created_at) SELECT ?,?,?,NULL,?,?,? WHERE EXISTS(SELECT 1 FROM opportunities WHERE id=? AND revision=?)').bind(crypto.randomUUID(),o.id,'primary-source-curation',JSON.stringify(o),'["created","source-reviewed"]',now,o.id,o.revision),db.prepare('INSERT INTO audits (id,actor,action,target,created_at) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM opportunities WHERE id=? AND revision=?)').bind(crypto.randomUUID(),'primary-source-curation','opportunity.source-reviewed',o.id,now,o.id,o.revision)]),db.prepare("INSERT OR IGNORE INTO metadata(key,value) VALUES('catalogue-curation-2026-10-08','1')")]);}
 // Bounded compatibility backfill; source JSON and publication are not overwritten.
 const rows=await db.prepare('SELECT id,data FROM opportunities WHERE indexed=0 LIMIT 100').all<{id:string;data:string}>();
 if(rows.results.length)await db.batch(rows.results.map(r=>{const o=normalizeOpportunity(JSON.parse(r.data));return db.prepare('UPDATE opportunities SET category=?,location=?,mode=?,funding=?,search=?,deadline=?,sample=?,workflow=?,indexed=1 WHERE id=? AND indexed=0').bind(...indexValues(o),r.id)}));
}
export function eventStatement(type:string,userId:string|null,payload:unknown){return database().prepare('INSERT INTO events (id,user_id,type,payload,created_at) VALUES (?,?,?,?,?)').bind(crypto.randomUUID(),userId,type,JSON.stringify(payload),new Date().toISOString());}
export function structuredError(operation:string,error:unknown,requestId:string){console.error(JSON.stringify({level:'error',operation,requestId,code:error instanceof Error?error.name:'UnknownError'}));}
