import {getChatGPTUser} from '../../chatgpt-auth';
import {database,ensureFixtures,adminFor,eventStatement} from '@/lib/store';
import {profileSchema,opportunitySchema,applicationSchema} from '@/lib/validation';
export const dynamic='force-dynamic';
function json(value:unknown,status=200){return Response.json(value,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});}
export async function GET(){
 try{
  const user=await getChatGPTUser(); const admin=user?adminFor(user.email):false;
  await ensureFixtures();const db=database();
  const all=await db.prepare(admin?'SELECT data FROM opportunities ORDER BY updated_at DESC':'SELECT data FROM opportunities WHERE published = 1 ORDER BY updated_at DESC').all<{data:string}>();
  let profile=null;let saved:string[]=[];let applications:unknown[]=[];
  if(user){const row=await db.prepare('SELECT data FROM profiles WHERE user_id = ?').bind(user.userId).first<{data:string}>();profile=row?JSON.parse(row.data):null;
   const s=await db.prepare('SELECT opportunity_id FROM saves WHERE user_id = ?').bind(user.userId).all<{opportunity_id:string}>();saved=s.results.map(v=>v.opportunity_id);
   const a=await db.prepare('SELECT data FROM applications WHERE user_id = ? ORDER BY updated_at DESC').bind(user.userId).all<{data:string}>();applications=a.results.map(v=>JSON.parse(v.data));}
  return json({opportunities:all.results.map(v=>JSON.parse(v.data)),profile,saved,applications,admin,user:user?{displayName:user.displayName}:null});
 }catch(e){console.error('Data read failed',e);return json({error:'We could not load your workspace. Please try again.'},503);}
}
export async function POST(request:Request){
 try{
  const user=await getChatGPTUser();if(!user)return json({error:'Sign in to continue.'},401);
  const origin=request.headers.get('origin');let sameOrigin=false;try{sameOrigin=!!origin&&new URL(origin).origin===new URL(request.url).origin}catch{}if(!sameOrigin)return json({error:'Request origin not allowed.'},403);
  if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'JSON required.'},415);
  if(Number(request.headers.get('content-length')||0)>65536)return json({error:'Request too large.'},413);
  const text=await request.text();if(text.length>65536)return json({error:'Request too large.'},413);
  let body;try{body=JSON.parse(text)}catch{return json({error:'Invalid JSON.'},400)}
  if(!body||typeof body!=='object'||Array.isArray(body))return json({error:'Invalid request.'},400);
  const db=database();const now=new Date().toISOString();
  if(body.action==='profile'){
   const parsed=profileSchema.safeParse(body.data);if(!parsed.success)return json({error:parsed.error.issues.map(v=>`${v.path.join('.')}: ${v.message}`).join('; ')},400);
   await db.batch([db.prepare('INSERT INTO profiles (user_id,data,updated_at) VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at').bind(user.userId,JSON.stringify(parsed.data),now),eventStatement('profile.updated',user.userId,{})]);
  }else if(body.action==='save'){
   if(typeof body.opportunityId!=='string'||typeof body.saved!=='boolean')return json({error:'Invalid save request.'},400);
   const o=await db.prepare('SELECT id FROM opportunities WHERE id = ? AND published = 1').bind(body.opportunityId).first();if(!o)return json({error:'Opportunity unavailable.'},404);
   await (body.saved?db.prepare('INSERT OR IGNORE INTO saves (user_id,opportunity_id,created_at) VALUES (?,?,?)').bind(user.userId,body.opportunityId,now):db.prepare('DELETE FROM saves WHERE user_id = ? AND opportunity_id = ?').bind(user.userId,body.opportunityId)).run();
  }else if(body.action==='application'){
   const parsed=applicationSchema.safeParse(body.data);if(!parsed.success)return json({error:parsed.error.issues.map(v=>`${v.path.join('.')}: ${v.message}`).join('; ')},400);
   const o=await db.prepare('SELECT id FROM opportunities WHERE id = ? AND published = 1').bind(parsed.data.opportunityId).first();if(!o)return json({error:'Opportunity unavailable.'},404);
   const existing=await db.prepare('SELECT id FROM applications WHERE user_id = ? AND opportunity_id = ?').bind(user.userId,parsed.data.opportunityId).first<{id:string}>();
   const id=existing?.id||crypto.randomUUID();const data={...parsed.data,id,updatedAt:now};
   await db.batch([db.prepare('INSERT INTO applications (id,user_id,opportunity_id,data,updated_at) VALUES (?,?,?,?,?) ON CONFLICT(user_id,opportunity_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at').bind(id,user.userId,data.opportunityId,JSON.stringify(data),now),eventStatement('application.updated',user.userId,{opportunityId:data.opportunityId,stage:data.stage})]);
  }else if(body.action==='opportunity'){
   if(!adminFor(user.email))return json({error:'Administrator access required.'},403);
   const parsed=opportunitySchema.safeParse(body.data);if(!parsed.success)return json({error:parsed.error.issues.map(v=>`${v.path.join('.')}: ${v.message}`).join('; ')},400);
   const data=parsed.data;
   await db.batch([db.prepare('INSERT INTO opportunities (id,data,published,updated_at) VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data,published=excluded.published,updated_at=excluded.updated_at').bind(data.id,JSON.stringify(data),data.published?1:0,now),db.prepare('INSERT INTO audits (id,actor,action,target,created_at) VALUES (?,?,?,?,?)').bind(crypto.randomUUID(),user.userId,'opportunity.upsert',data.id,now),eventStatement('opportunity.updated',null,{opportunityId:data.id})]);
  }else return json({error:'Unknown action.'},400);
  return json({ok:true});
 }catch(e){console.error('Data write failed',e);return json({error:'We could not save this change. Your input is still here; please retry.'},503);}
}
