import type {Opportunity,Application,OpportunityRound} from './domain';
/** Round IDs are stable. Legacy listings retain their existing single-window behavior. */
export function roundWindow(o:Opportunity):Opportunity {
 const r=o.rounds?.find(r=>r.id===o.activeRoundId);if(!r)return o;
 return {...o,deadline:r.deadline,deadlineDate:r.deadlineDate,deadlinePrecision:r.deadlinePrecision,deadlineTimezone:r.deadlineTimezone||'',deadlineType:r.deadlineType,opens:r.opens||null,openingDate:r.openingDate||null,cycle:r.label,availability:r.availability,acceptsLateApplications:!!r.acceptsLateApplications};
}
export function snapshotRound(o:Opportunity):OpportunityRound {
 const r=o.rounds?.find(r=>r.id===o.activeRoundId);if(r)return {...r};
 return {id:'legacy',label:o.cycle||'Recorded application window',sourceUrl:o.sourceUrl,checkedAt:o.checkedAt,deadline:o.deadline,deadlineDate:o.deadlineDate||null,deadlinePrecision:o.deadlinePrecision||(o.deadline?'timestamp':'unknown'),deadlineType:o.deadlineType,deadlineTimezone:o.deadlineTimezone||'',opens:o.opens,openingDate:o.openingDate||null,availability:o.availability||'Announced',acceptsLateApplications:o.acceptsLateApplications};
}
export function applicationWindow(o:Opportunity,a:Application|undefined):Opportunity {
 const r=a?.roundSnapshot;return r?{...o,rounds:[r],activeRoundId:r.id,closedOverride:false,workflow:o.workflow==='Expired'?'Published':o.workflow}:o;
}
