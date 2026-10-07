import {env} from 'cloudflare:workers';
import {fixtures} from './fixtures';
import {isAdmin} from './domain';
export function database(){if(!env.DB)throw new Error('Database temporarily unavailable');return env.DB;}
export function adminFor(email:string){return isAdmin(email,(env as unknown as {ADMIN_EMAILS?:string}).ADMIN_EMAILS);}
export async function ensureFixtures(){const db=database();await db.batch(fixtures.map(o=>db.prepare('INSERT OR IGNORE INTO opportunities (id,data,published,updated_at) VALUES (?,?,?,?)').bind(o.id,JSON.stringify(o),1,o.addedAt)));}
export function eventStatement(type:string,userId:string|null,payload:unknown){return database().prepare('INSERT INTO events (id,user_id,type,payload,created_at) VALUES (?,?,?,?,?)').bind(crypto.randomUUID(),userId,type,JSON.stringify(payload),new Date().toISOString());}
