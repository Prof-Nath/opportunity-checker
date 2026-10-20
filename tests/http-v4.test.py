"""Local-only synthetic identities, primary-source seeds, job processing and isolation."""
import runpy,json,uuid,datetime,sqlite3,glob
v=runpy.run_path('tests/http-v2.test.py');request=v['request'];check=v['check'];suffix=str(uuid.uuid4());admin=('v4-admin-'+suffix,'admin-test@sites.test');a=('v4-'+suffix,'v4-user@sites.test');b=('v4-other-'+suffix,'other@sites.test')
def post(action,user=admin,**data):return request(body={'action':action,**data},user=user)
def get(view='discover',user=a,extra=''):return request(path='/api/data?view='+view+extra,user=user)
seeds=[get('detail',None,'&id='+oid)[1]['opportunities'][0] for oid in ['real-yc-winter-2027','real-yc-startup-school','real-oxford-clarendon']]
check('three real primary-source seed records carry evidence and remain distinct from demo',len(seeds)==3 and all(not o['sample'] and o['sourceEvidence'] and o['reviewConfirmed'] for o in seeds))
check('eight original fictional samples remain labeled and link-free',sum(o['id'].startswith('demo-') and o['sample'] and not o['applyUrl'] for o in get(extra='&dataset=sample&limit=24')[1]['opportunities'])==8)
check('recently checked sorting and source filter preserve provenance',all(o['verification']=='Official source' for o in get(extra='&verification=Official%20source&sort=verified')[1]['opportunities']))
check('anonymous service job route is closed without configured private boundary',request(path='/api/scheduled-alerts')[0]==403)
check('normal account cannot run global jobs',post('process-alerts',a)[0]==403 and request(path='/api/scheduled-alerts',raw=b'',user=a)[0]==403)
check('job status is private no-store',request(path='/api/scheduled-alerts',user=admin)[2].get('Cache-Control')=='private, no-store')
p={'education':'Undergraduate','nationality':'Nigeria','field':'Engineering','academicYear':'300','skills':'Python','age':21,'gpa':3.7,'gpaScale':4,'languages':'English','timezone':'Africa/Lagos'}
check('optional Matching V3 Passport fields persist privately',post('profile',a,data=p)[0]==200 and get('passport')[1]['profile']==p and get('passport',b)[1]['profile'] is None)
check('malformed GPA and timezone cannot persist',post('profile',a,data={**p,'gpaScale':3})[0]==400 and post('profile',a,data={**p,'timezone':'Bogus/Zone'})[0]==400)
check('private source destinations cannot be recorded',post('opportunity',data={**seeds[0],'id':'badurl-'+suffix,'published':False,'sourceUrl':'https://127.0.0.1/'})[0]==400)
now=datetime.datetime.now(datetime.timezone.utc);local={**get('detail',a,'&id=demo-engineering')[1]['opportunities'][0],'id':'v4-job-'+suffix,'title':'Synthetic job opportunity '+suffix,'sample':False,'sourceType':'Official organization','sourceUrl':'https://example.test/'+suffix,'applyUrl':'https://example.test/apply','verification':'Official source','checkedAt':now.isoformat(),'verificationNote':'Synthetic local test only; not an actual opportunity','reviewConfirmed':True,'reviewState':'Verified','sourceEvidence':[{'url':'https://example.test/'+suffix,'checkedAt':now.isoformat(),'summary':'Synthetic local job test evidence, not a real opportunity.','fields':['deadline']}],'deadline':(now+datetime.timedelta(days=2)).isoformat(),'deadlineDate':None,'deadlinePrecision':'timestamp','deadlineType':'fixed','rounds':[],'activeRoundId':'','closedOverride':False,'availability':'Announced','published':True,'revision':'','workflow':'Published'}
check('real publication without structured evidence is rejected',post('opportunity',data={**local,'sourceEvidence':[]})[0]==400)
check('reviewed local record can publish',post('opportunity',data=local)[0]==200)
check('duplicate publication is rejected without overwriting verified fields',post('opportunity',data={**local,'id':'duplicate-'+suffix})[0]==409)
check('saved filter uses only current account bookmarks',post('save',a,opportunityId=local['id'],saved=True)[0]==200 and len(get(extra='&saved=true')[1]['opportunities'])==1 and not get(user=b,extra='&saved=true')[1]['opportunities'])
app={'opportunityId':local['id'],'stage':'Preparing','notes':'V4 private test notes','checklist':[],'importantDate':'','applicationUrl':local['applyUrl'],'followUpDate':now.date().isoformat()}
check('application follow-up is stored without opening Alerts',post('application',a,data=app)[0]==200)
check('scheduled matching respects explicit notification opt-out',post('preferences',a,data={'matches':False,'deadlines':True,'updates':True,'requirements':True,'reopened':True,'includeSamples':False})[0]==200)
# Local-only deletion of today's job checkpoint allows repeated test runs without touching private user data.
path=[p for p in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not p.endswith('metadata.sqlite')][0];c=sqlite3.connect(path);c.execute("DELETE FROM metadata WHERE key LIKE 'job:alerts:%' OR key='lock:alerts'");c.commit();c.close()
job=None
for _ in range(25):
    status,result,_=post('process-alerts');assert status==200,result;job=result['job']
    if not job['hasMore']:break
check('background job processes accounts to a durable completion checkpoint',job['status']=='completed' and job['processed']>=1 and job['failures']==0)
# SQL inspection proves alerts exist before any demand-driven GET /alerts.
c=sqlite3.connect(path);rows=c.execute('SELECT id,type,read_at FROM notifications WHERE user_id=?',(a[0],)).fetchall()
check('background processing actually creates deadline and follow-up notifications',any(r[1]=='application.deadline' for r in rows) and any(r[1]=='application.followup' for r in rows))
check('background processing cannot leak these alerts to another account',not c.execute('SELECT id FROM notifications WHERE user_id=? AND opportunity_id=?',(b[0],local['id'])).fetchone())
count=len(rows);nid=rows[0][0];c.close();post('notification',a,id=nid);again=post('process-alerts')[1]['job'];c=sqlite3.connect(path)
check('completed daily retry creates no duplicates and preserves read state',again['processed']==job['processed'] and c.execute('SELECT count(*) FROM notifications WHERE user_id=?',(a[0],)).fetchone()[0]==count and c.execute('SELECT read_at FROM notifications WHERE id=?',(nid,)).fetchone()[0])
deleted_key=c.execute('SELECT dedupe_key FROM notifications WHERE id=?',(nid,)).fetchone()[0];c.execute('DELETE FROM notifications WHERE id=?',(nid,));c.commit();c.close();get('alerts');c=sqlite3.connect(path)
check('retained notification keys prevent alert resurrection after cleanup',not c.execute('SELECT id FROM notifications WHERE user_id=? AND dedupe_key=?',(a[0],deleted_key)).fetchone() and c.execute('SELECT key FROM notification_keys WHERE user_id=? AND key=?',(a[0],deleted_key)).fetchone())
c.close()
check('owner operations show aggregate job status without Passport or notes',get('admin',admin)[1]['operations']['jobs']['status']=='completed' and 'V4 private test notes' not in json.dumps(get('admin',admin)[1]['operations']))
check('admin verification queue returns only requested review state',all(o.get('reviewState')=='Verified' for o in get('admin',admin,'&reviewState=Verified')[1]['opportunities']))
# Force local lease and retry conditions without modifying production or resetting user data.
admin=('v4-retry-admin-'+suffix,'admin-test@sites.test')
c=sqlite3.connect(path);c.execute("INSERT OR REPLACE INTO metadata(key,value) VALUES('lock:alerts',?)",(json.dumps({'lease':'local-test','expires':int(now.timestamp()*1000)+120000}),));c.commit();c.close()
check('live job lease prevents overlapping processors',post('process-alerts')[1]['job']['status']=='busy')
corrupt='000-v4-corrupt-'+suffix;c=sqlite3.connect(path);c.execute("DELETE FROM metadata WHERE key LIKE 'job:alerts:%' OR key='lock:alerts'");c.execute('INSERT INTO profiles(user_id,data,updated_at) VALUES(?,?,?)',(corrupt,'{broken',now.isoformat()));c.commit();c.close()
failed=post('process-alerts')[1]['job']
check('per-account failures persist sanitized failed-job status',failed['status']=='failed' and failed['failures']==1 and failed['processed']>=0 and corrupt not in json.dumps(failed))
c=sqlite3.connect(path);c.execute('UPDATE profiles SET data=? WHERE user_id=?',('{}',corrupt));c.commit();c.close()
for _ in range(25):
    status,result,_=post('process-alerts');assert status==200,result;retry=result['job']
    if not retry['hasMore']:break
check('failed jobs resume safely after repair and retain attempt history',retry['status']=='completed' and retry['failures']==1 and retry['attempts']>1)
print('V4 HTTP checks including regression:',len(v['base']['passed']))
