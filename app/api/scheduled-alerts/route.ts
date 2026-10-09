import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {database,adminFor,ensureFixtures,structuredError} from '@/lib/store';
import {processAlertBatch,alertJobStatus} from '@/lib/jobs';
import {verifyJobSignature} from '@/lib/service-auth';
import {HttpError,rateLimit} from '@/lib/protection';
export const dynamic='force-dynamic';
const reply=(data:unknown,status=200,retryAfter?:number)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',...(retryAfter?{'Retry-After':String(retryAfter)}:{})}});
async function authorize(request:Request){
 const user=await getChatGPTUser();
 if(user){if(!adminFor(user.email))throw new HttpError(403,'Owner access required.');if(request.method==='POST'&&request.headers.get('origin')!==new URL(request.url).origin)throw new HttpError(403,'Request origin not allowed.');await rateLimit(user.userId,'admin');return 'owner-manual';}
 await rateLimit('service-auth:'+(request.headers.get('cf-connecting-ip')||'shared'),'read',300);
 const proof=await verifyJobSignature(request,(env as unknown as {ALERT_SERVICE_SIGNING_KEY?:string}).ALERT_SERVICE_SIGNING_KEY);
 if(!proof)throw new HttpError(403,'Signed service authorization required.');
 await rateLimit('alert-service','admin',120);
 const used=await database().prepare('INSERT OR IGNORE INTO metadata(key,value) VALUES(?,?)').bind('service-nonce:'+proof.nonce,String(proof.expires)).run();if(!used.meta.changes)throw new HttpError(409,'Service request already used. Sign a fresh retry.');
 await database().prepare("DELETE FROM metadata WHERE key IN (SELECT key FROM metadata WHERE key LIKE 'service-nonce:%' AND CAST(value AS INTEGER)<? LIMIT 200)").bind(Date.now()).run();
 return 'signed-service';
}
async function handle(request:Request){try{const trigger=await authorize(request);if(request.method==='POST'){const reader=request.body?.getReader();if(reader){for(;;){const chunk=await reader.read();if(chunk.done)break;if(chunk.value?.length){await reader.cancel();throw new HttpError(400,'This processor accepts no recipient or job parameters.');}}}await ensureFixtures();return reply({job:await processAlertBatch(new Date(),trigger)});}return reply({job:await alertJobStatus()});}catch(e){if(e instanceof HttpError)return reply({error:e.message},e.status,e.retryAfter);const requestId=crypto.randomUUID();structuredError('alerts.service',e,requestId);return reply({error:'Processing unavailable; sign a fresh request and retry.',requestId},503);}}
export async function GET(request:Request){return handle(request)}
export async function POST(request:Request){return handle(request)}
