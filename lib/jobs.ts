import {database,structuredError} from './store';
import {syncAlerts,getPreferences} from './alerts';
import type {Profile} from './domain';
export type JobSummary={day:string;status:string;processed:number;attempts:number;failures:number;updatedAt:string;hasMore:boolean;trigger?:string};
type Checkpoint=JobSummary&{cursor:string};
/** One retry-safe slice, max 25 accounts. No recipient IDs or private profile data leave this module. */
export async function processAlertBatch(now=new Date(),trigger='owner-manual'):Promise<JobSummary>{
 const db=database(),day=now.toISOString().slice(0,10),key='job:alerts:'+day,lease=crypto.randomUUID();
 const lock=await db.prepare("INSERT INTO metadata(key,value) VALUES('lock:alerts',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value WHERE CAST(json_extract(metadata.value,'$.expires') AS INTEGER)<?").bind(JSON.stringify({lease,expires:Date.now()+120000}),Date.now()).run();
 if(!lock.meta.changes)return {day,status:'busy',processed:0,attempts:0,failures:0,updatedAt:now.toISOString(),hasMore:true};
 try{
 const old=await db.prepare('SELECT value FROM metadata WHERE key=?').bind(key).first<{value:string}>();
 const state:Checkpoint=old?JSON.parse(old.value):{day,status:'running',processed:0,attempts:0,failures:0,updatedAt:now.toISOString(),hasMore:true,cursor:''};
 if(state.status==='completed'){const {cursor,...summary}=state;return summary;}
 state.attempts++;state.status='running';state.trigger=trigger;
 const users=await db.prepare('SELECT user_id FROM (SELECT user_id FROM profiles UNION SELECT user_id FROM saves UNION SELECT user_id FROM applications UNION SELECT user_id FROM preferences) WHERE user_id>? ORDER BY user_id LIMIT 26').bind(state.cursor).all<{user_id:string}>();
 let failed=false;
 for(const u of users.results.slice(0,25)){try{const row=await db.prepare("SELECT json_remove(data,'$.plus') AS data FROM profiles WHERE user_id=?").bind(u.user_id).first<{data:string}>();const profile:Profile|null=row?JSON.parse(row.data):null;await syncAlerts(u.user_id,profile,await getPreferences(u.user_id),now);state.cursor=u.user_id;state.processed++;}catch(e){state.failures++;state.status='failed';failed=true;structuredError('alerts.batch',e,crypto.randomUUID());break;}}
 state.hasMore=failed||users.results.length>25;state.status=failed?'failed':state.hasMore?'running':'completed';state.updatedAt=new Date().toISOString();
 await db.batch([db.prepare('INSERT INTO metadata(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key,JSON.stringify(state)),db.prepare("INSERT INTO metadata(key,value) VALUES('job:alerts:latest',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(JSON.stringify((({cursor,...summary})=>summary)(state)))]);
 // Bounded housekeeping, operational summaries only. Dedupe tombstones are retained by existing policy.
 await db.prepare("DELETE FROM metadata WHERE key IN (SELECT key FROM metadata WHERE key LIKE 'job:alerts:2%' AND key<? LIMIT 100)").bind('job:alerts:'+new Date(now.getTime()-90*86400000).toISOString().slice(0,10)).run();
 const {cursor,...summary}=state;return summary;
 }finally{await db.prepare("DELETE FROM metadata WHERE key='lock:alerts' AND json_extract(value,'$.lease')=?").bind(lease).run();}
}
export async function alertJobStatus(){const row=await database().prepare("SELECT value FROM metadata WHERE key='job:alerts:latest'").first<{value:string}>();return row?JSON.parse(row.value) as JobSummary:null;}
