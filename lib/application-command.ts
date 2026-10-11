import type {Application,ApplicationActivity,Opportunity} from './domain';
import {applicationWindow} from './rounds';
import {deadlineState} from './domain';

/** Store a bounded, owner-private change log. Notes and custom URLs never enter the log. */
export function applicationActivity(previous:Application|null,next:Application,at:string):ApplicationActivity[]{
 const entries:ApplicationActivity[]=previous?.activity?.slice(-39)||[];
 const add=(kind:ApplicationActivity['kind'],from?:string,to?:string)=>entries.push({at,kind,...(from?{from}:{}),...(to?{to}:{})});
 if(!previous)add('created',undefined,next.stage);
 else {
  if(previous.stage!==next.stage)add('stage',previous.stage,next.stage);
  if((previous.followUpDate||'')!==(next.followUpDate||''))add('follow-up',previous.followUpDate||undefined,next.followUpDate||undefined);
  if(previous.importantDate!==next.importantDate)add('date',previous.importantDate||undefined,next.importantDate||undefined);
  if(previous.dateApplied!==next.dateApplied)add('date',previous.dateApplied||undefined,next.dateApplied||undefined);
  if(previous.notes!==next.notes)add('notes');
  if((previous.nextAction||'')!==(next.nextAction||''))add('action');
  if(JSON.stringify(previous.checklist)!==JSON.stringify(next.checklist))add('checklist');
  if(previous.applicationUrl!==next.applicationUrl)add('link');
 }
 return entries.slice(-40);
}

const finished=new Set(['Offer/Award','Offer received','Rejected','Withdrawn','Closed / expired']);
export function personalToday(now:Date,timeZone='UTC'){
 try{const parts=new Intl.DateTimeFormat('en-US',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const get=(type:string)=>parts.find(p=>p.type===type)?.value||'';return `${get('year')}-${get('month')}-${get('day')}`;}catch{return now.toISOString().slice(0,10);}
}
export function applicationPriority(a:Application,o:Opportunity|undefined,now=new Date(),timeZone='UTC'){
 const today=personalToday(now,timeZone);
 const overdue=a.preparationBrief?.overdueTasks||(a.preparation?.tasks||[]).filter(t=>t.state!=='Ready'&&t.targetDate&&t.targetDate<today).map(t=>({label:t.label,targetDate:t.targetDate}));
 const followUpDue=!!a.followUpDate&&a.followUpDate<=today;
 const window=o?deadlineState(applicationWindow(o,a),now):null;
 const deadlineSoon=!!window&&window.label==='Closing soon';
 const closed=!!window&&['Closed','Historical round'].includes(window.label);
 const done=finished.has(a.stage),score=done?9:overdue.length?0:followUpDue?1:deadlineSoon?2:closed?3:4;
 return {score,overdue:done?[]:overdue,followUpDue:!done&&followUpDue,deadlineSoon:!done&&deadlineSoon,closed,window};
}
