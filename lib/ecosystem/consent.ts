import {z} from 'zod';

// Shared v1 contract prototype, byte-identical in both repositories.
// Not a signature verifier or production identity bridge. No transport/storage.
export const connectionEnabled = false;
export const sharedSkill = z.enum(['python','cybersecurity','ai','web','design']);
const opaque = z.string().regex(/^[A-Za-z0-9_-]{8,128}$/);
const instant = z.string().datetime();
const unique = <T>(items:T[]) => new Set(items).size === items.length;
export const consentSchema = z.object({
 version:z.literal(1), linkId:z.string().uuid(), revision:z.number().int().positive(),
 nathlabSubject:opaque, opportunitySubject:opaque,
 purpose:z.literal('passport-and-recommendations'),
 selectedSkills:z.array(sharedSkill).max(5).refine(unique),
 selectedProjects:z.array(opaque).max(20).refine(unique),
 grantedAt:instant, expiresAt:instant, revokedAt:instant.nullable(),
}).strict();
export const snapshotSchema = z.object({
 version:z.literal(1),issuer:z.literal('nathlab'),audience:z.literal('opportunity-checker'),
 linkId:z.string().uuid(),consentRevision:z.number().int().positive(),subject:opaque,
 issuedAt:instant,expiresAt:instant,
 skills:z.array(sharedSkill).max(5).refine(unique),
 projects:z.array(z.object({id:opaque,title:z.string().trim().min(1).max(160),skill:sharedSkill,
  reviewedAt:instant,provenance:z.literal('owner-reviewed-project')}).strict()).max(20)
  .refine(items=>unique(items.map(p=>p.id))),
 // No credential issuer/verification registry exists yet. Reject all certificates.
 certificates:z.tuple([]),
}).strict();
export type Consent = z.infer<typeof consentSchema>;
export type Snapshot = z.infer<typeof snapshotSchema>;
export type BoundAccounts = Pick<Consent,'linkId'|'revision'|'nathlabSubject'|'opportunitySubject'>;

function authorized(raw:unknown, accounts:BoundAccounts, now:string):Consent {
 const c=consentSchema.parse(raw),time=Date.parse(now);
 if(!Number.isFinite(time)||c.revokedAt||Date.parse(c.grantedAt)>time||Date.parse(c.expiresAt)<=time||
  Date.parse(c.expiresAt)-Date.parse(c.grantedAt)>30*86400000||
  c.linkId!==accounts.linkId||c.revision!==accounts.revision||
  c.nathlabSubject!==accounts.nathlabSubject||c.opportunitySubject!==accounts.opportunitySubject)
  throw new Error('Consent is unavailable, expired, revoked or belongs to different accounts.');
 return c;
}

/** Pure preview only. A future server MUST authenticate transport/provenance first. */
export function previewPassport(raw:unknown, consent:unknown, accounts:BoundAccounts, now:string) {
 const c=authorized(consent,accounts,now),s=snapshotSchema.parse(raw),time=Date.parse(now);
 if(s.linkId!==c.linkId||s.consentRevision!==c.revision||s.subject!==c.opportunitySubject||
  Date.parse(s.issuedAt)>time||Date.parse(s.issuedAt)<Date.parse(c.grantedAt)||Date.parse(s.expiresAt)<=time||
  Date.parse(s.expiresAt)>Date.parse(c.expiresAt)||Date.parse(s.expiresAt)-Date.parse(s.issuedAt)>300000||
  s.skills.some(skill=>!c.selectedSkills.includes(skill))||
  s.projects.some(p=>!c.selectedProjects.includes(p.id)||Date.parse(p.reviewedAt)>Date.parse(s.issuedAt)))
  throw new Error('Snapshot exceeds the selected consent, account or freshness bounds.');
 return {skills:s.skills,projects:s.projects.map(p=>({...p,label:'NathLab owner-reviewed learning project; not an accredited certificate'})),certificates:[]};
}

/** Pure revocation model: production must persist atomically and purge cached imports. */
export function disconnectPreview(raw:unknown, opportunitySubject:string, now:string) {
 const c=consentSchema.parse(raw);
 if(c.opportunitySubject!==opportunitySubject||!Number.isFinite(Date.parse(now))||Date.parse(now)<Date.parse(c.grantedAt))throw new Error('Invalid disconnect principal or time.');
 if(c.revokedAt)return {consent:c,audit:null};
 return {consent:{...c,revision:c.revision+1,revokedAt:new Date(now).toISOString(),selectedSkills:[],selectedProjects:[]},
  audit:{kind:'connection.revoked',linkId:c.linkId,revision:c.revision+1,at:new Date(now).toISOString()}};
}
