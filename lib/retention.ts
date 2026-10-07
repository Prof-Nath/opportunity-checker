import {env} from 'cloudflare:workers';
import {operations} from './config';
import {database} from './store';
export function retentionPolicy(){const e=env as unknown as Record<string,string>;const days=(key:string,fallback:number)=>{const v=Number(e[key]);return Number.isInteger(v)&&v>=7&&v<=3650?v:fallback};return {notificationDays:days('NOTIFICATION_RETENTION_DAYS',operations.notificationDays),auditDays:days('AUDIT_RETENTION_DAYS',operations.auditDays),importDays:days('IMPORT_RETENTION_DAYS',operations.importLogDays),privateRecords:'Retained until you delete them. No automatic deletion of profiles, saved listings, or application notes.'};}
export async function maintenance(){const db=database(),now=Date.now(),key=`maintenance:${Math.floor(now/3600000)}`;const lock=await db.prepare('INSERT OR IGNORE INTO metadata (key,value) VALUES (?,?)').bind(key,'1').run();if(!lock.meta.changes)return;const p=retentionPolicy();const cutoff=(days:number)=>new Date(now-days*86400000).toISOString();await db.batch([
 db.prepare('DELETE FROM notifications WHERE id IN (SELECT id FROM notifications WHERE created_at<? LIMIT 500)').bind(cutoff(p.notificationDays)),
 db.prepare('DELETE FROM audits WHERE id IN (SELECT id FROM audits WHERE created_at<? LIMIT 500)').bind(cutoff(p.auditDays)),
 db.prepare('DELETE FROM opportunity_versions WHERE id IN (SELECT id FROM opportunity_versions WHERE created_at<? LIMIT 500)').bind(cutoff(p.auditDays)),
 db.prepare('DELETE FROM events WHERE id IN (SELECT id FROM events WHERE created_at<? LIMIT 500)').bind(cutoff(p.notificationDays)),
 db.prepare('DELETE FROM imports WHERE id IN (SELECT id FROM imports WHERE created_at<? LIMIT 500)').bind(cutoff(p.importDays)),
 db.prepare('DELETE FROM rate_limits WHERE key IN (SELECT key FROM rate_limits WHERE expires_at<? LIMIT 500)').bind(now),
 db.prepare("DELETE FROM metadata WHERE key LIKE 'maintenance:%' AND key<>?").bind(key)
 ]);}
