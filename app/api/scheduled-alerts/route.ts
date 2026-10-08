import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {adminFor,ensureFixtures,structuredError} from '@/lib/store';
import {processAlertBatch,alertJobStatus} from '@/lib/jobs';
export const dynamic='force-dynamic';
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
async function authorized(){const user=await getChatGPTUser();if(user)return adminFor(user.email); // Signed-in non-admins never gain service privileges.
 // Sites consumes its service credential at dispatch. This opt-in is valid ONLY behind the confirmed owner-private platform boundary.
 return (env as unknown as {SCHEDULED_OWNER_PRIVATE?:string}).SCHEDULED_OWNER_PRIVATE==='1';}
export async function GET(){if(!await authorized())return reply({error:'Owner or configured private service access required'},403);return reply({job:await alertJobStatus()});}
export async function POST(request:Request){if(!await authorized())return reply({error:'Owner or configured private service access required'},403);if(request.headers.get('content-length')&&request.headers.get('content-length')!=='0')return reply({error:'This processor accepts no recipient or job parameters'},400);try{await ensureFixtures();return reply({job:await processAlertBatch()})}catch(e){const requestId=crypto.randomUUID();structuredError('alerts.service',e,requestId);return reply({error:'Processing unavailable; retry this batch safely',requestId},503)}}
