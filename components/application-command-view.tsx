import Link from 'next/link';
import type {Application,Opportunity} from '@/lib/domain';
import {applicationPriority,personalToday} from '@/lib/application-command';

const activityLabel:Record<string,string>={created:'Added to applications',stage:'Stage changed', 'follow-up':'Follow-up date changed',date:'Personal date changed',notes:'Private notes updated',action:'Next action updated',checklist:'Checklist updated',link:'Personal application URL updated'};

export function ApplicationSignals({application:a,opportunity:o,timeZone}:{application:Application;opportunity?:Opportunity;timeZone?:string}){
 const p=applicationPriority(a,o,new Date(),timeZone),today=personalToday(new Date(),timeZone);
 return <div className="command-signals">
  {p.overdue.length>0&&<div className="notice"><strong>{p.overdue.length} preparation {p.overdue.length===1?'task is':'tasks are'} past your target date.</strong> {p.overdue.slice(0,2).map(t=>t.label).join(', ')}. <Link href={`/opportunities/${a.opportunityId}/prepare`}>Review tasks</Link></div>}
  {p.followUpDue&&<div className="notice"><strong>Follow-up due {a.followUpDate===today?'today':'since '+a.followUpDate}.</strong> This is an in-app reminder, not a delivered message.</div>}
  {p.deadlineSoon&&!o?.sample&&<div className="notice"><strong>Recorded round closing soon.</strong> Check the provider source for changes before applying.</div>}
  {p.closed&&<div className="notice">The recorded application round is closed or historical. Your preparation and prior progress stay available.</div>}
  {o&&!o.sample&&<div className="command-source"><span>Source: {o.sourceType} · {o.checkedAt?'Checked '+o.checkedAt.slice(0,10):'Check date unknown'} · {o.reviewState||'Needs review'}</span><Link href={`/opportunities/${o.id}`}>Review eligibility, evidence and source</Link>{a.roundSnapshot&&<small>Application linked to: {a.roundSnapshot.label}. Current catalogue details may have changed.</small>}</div>}
 </div>;
}

export function ApplicationHistory({application:a}:{application:Application}){
 const entries=[...(a.activity||[])].reverse();
 return <details className="command-history"><summary>Activity history ({entries.length} recorded changes)</summary>{entries.length?<ol>{entries.map((entry,i)=><li key={i}><strong>{activityLabel[entry.kind]||'Application updated'}</strong>{entry.kind==='stage'&&<span>: {entry.from?entry.from+' → ':''}{entry.to}</span>}{['follow-up','date'].includes(entry.kind)&&<span>: {entry.to||'Removed'}</span>}<small>{new Date(entry.at).toLocaleString()}</small></li>)}</ol>:<p className="muted">Activity tracking begins with your next saved application change. Earlier stages and notes remain intact.</p>}<p className="muted">History records changes without copying private note or draft text.</p></details>;
}
