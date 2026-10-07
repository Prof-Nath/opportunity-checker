/** Contracts only. No paid providers, delivery workers, uploads, or external integrations are active. */
export type OpportunityEventType='opportunity.matched'|'deadline.approaching'|'opportunity.updated'|'opportunity.opened'|'opportunity.reopened'|'requirement.changed';
export type AlertChannel='in-app'|'email'|'mobile-push';
export interface NotificationDelivery { deliver(event:{type:OpportunityEventType;recipientId:string;opportunityId:string},channel:AlertChannel):Promise<void> }
export interface ApplicationAssistant { explainEligibility(input:{requirements:string[];profileFacts:string[]}):Promise<{explanation:string;unknowns:string[]}> }
export interface SkillsEvidenceProvider { getConsentedEvidence(userId:string):Promise<{skill:string;source:string;verifiedAt:string|null}[]> }
export interface EntitlementProvider { hasAccess(userId:string,feature:'application-tools'|'institutional-access'|'advanced-matching'):Promise<boolean> }
