"""V0 regression + Milestone 2 HTTP integration. Synthetic identities only on local Worker."""
import runpy,json,uuid,datetime,time
base=runpy.run_path('tests/http.test.py')
request,check=base['request'],base['check']
suffix=str(uuid.uuid4());admin=('v2-admin-'+suffix,'admin-test@sites.test');a=('v2-a-'+suffix,'learner-v2@sites.test');b=('v2-b-'+suffix,'other-v2@sites.test')
def get(view='discover',user=None,extra=''):return request(path='/api/data?view='+view+extra,user=user)
def post(action,user=admin,**kw):return request(body={'action':action,**kw},user=user)
def detail(oid,user=admin):return get('detail',user,'&id='+oid)[1]['opportunities'][0]
check('V2 admin read authorization enforced',get('admin',a)[0]==403)
check('V2 anonymous admin read denied',get('admin')[0]==403)
p1=get(extra='&sort=newest&limit=3&page=1')[1];p2=get(extra='&sort=newest&limit=3&page=2')[1]
check('pagination has bounded responses and disjoint stable pages',len(p1['opportunities'])==3 and len(p2['opportunities'])==3 and not set(o['id'] for o in p1['opportunities'])&set(o['id'] for o in p2['opportunities']) and p1['pagination']['hasMore'])
check('detail query loads one catalogue record',len(get('detail',a,'&id=demo-engineering')[1]['opportunities'])==1)
check('invalid pagination rejected',get(extra='&page=-1')[0]==400)
check('empty search and no-match page are honest',not get(extra='&q=no-such-opportunity-12345')[1]['opportunities'])
check('server search category and format filters work',all(o['mode']=='Remote' for o in get(extra='&mode=Remote')[1]['opportunities']) and len(get(extra='&dataset=sample&q=Engineering%20Futures')[1]['opportunities'])==1)
check('real/sample datasets separated',all(not o['sample'] for o in get(extra='&dataset=real')[1]['opportunities']) and all(o['sample'] for o in get(extra='&dataset=sample')[1]['opportunities']))
check('server relevance pages do not duplicate',not set(o['id'] for o in get(extra='&sort=relevant&limit=3&page=1')[1]['opportunities'])&set(o['id'] for o in get(extra='&sort=relevant&limit=3&page=2')[1]['opportunities']))
records=[{'id':'import-'+suffix+'-'+str(i),'title':'Development fixture '+str(i),'provider':'Demo test provider','category':'Scholarship','summary':'A fictional development fixture only, not a real opportunity.','sample':True,'sourceType':'Demo fixture','published':True,'verification':'Verified','documents':['CV / Resume'],'eligibilityComplete':True} for i in range(3)]
s,d,_=post('import',format='json',content=json.dumps(records),preview=True)
check('import preview strips publication and verification authority',s==200 and len(d['preview'])==3 and all(not o['published'] and o['workflow']=='Needs Review' and o['verification']=='Needs review' and not o['reviewConfirmed'] for o in d['preview']))
check('import preview has no persistence side effects',not get('detail',admin,'&id='+records[0]['id'])[1]['opportunities'])
check('bulk JSON commit creates only review drafts',post('import',format='json',content=json.dumps(records))[0]==200 and not get('detail',a,'&id='+records[0]['id'])[1]['opportunities'])
check('normal user cannot import',post('import',user=a,format='json',content=json.dumps(records))[0]==403)
check('duplicate import IDs rejected without overwrite',post('import',format='json',content=json.dumps(records))[0]==400)
check('mixed invalid batch rejects all records',post('import',format='json',content=json.dumps([{**records[0],'id':'would-be-valid-'+suffix},{'title':'invalid'}]))[0]==400 and not get('detail',admin,'&id=would-be-valid-'+suffix)[1]['opportunities'])
check('CSV invalid headers rejected',post('import',format='csv',content='title,title\nx,y')[0]==400)
check('CSV candidates enter review without trust claims',post('import',format='csv',content='title,provider,category,summary,sample,sourceType\nCSV development fixture,Demo provider,Grant,A fictional development fixture only,true,Demo fixture')[0]==200)
o=detail(records[0]['id']);check('admin can preview unpublished drafts',o['workflow']=='Needs Review' and not o['published'])
o.update(published=True,workflow='Published');check('admin can publish a reviewed demo fixture',post('opportunity',data=o)[0]==200)
latest=detail(o['id']);old=latest.copy();latest['benefits']='Updated sample benefits';check('admin edit succeeds with current revision',post('opportunity',data=latest)[0]==200)
check('stale revision cannot overwrite newer content',post('opportunity',data=old)[0]==409)
check('version history records before/after funding changes',any('funding' in json.loads(v['changes']) and v['before'] for v in get('detail',admin,'&id='+o['id'])[1]['history']))
check('sample cannot masquerade as real',post('opportunity',data={**detail(o['id']),'sample':False,'sourceType':'Manual review'})[0]==400)
check('duplicate action creates draft without exposing it',post('duplicate',opportunityId=o['id'])[0]==200)
archived=detail(o['id']);archived.update(published=False,workflow='Archived');check('archive keeps history but removes public listing',post('opportunity',data=archived)[0]==200 and not get('detail',a,'&id='+o['id'])[1]['opportunities'])
# Use a separate curator budget for the alert/version test scenario.
admin=('v2-curator-'+suffix,'admin-test@sites.test')
profile={'name':'V2 test learner','education':'Undergraduate','nationality':'Nigeria','country':'Nigeria','field':'Engineering','academicYear':'300','graduationStatus':'Currently studying','experienceMonths':6,'skills':'Python','documentStates':{'CV / Resume':'Ready','Transcript':'Needs update'}}
check('Passport V2 persists progressive facts and readiness states',post('profile',a,data=profile)[0]==200 and get('passport',a)[1]['profile']==profile)
check('Passport data remains isolated',get('passport',b)[1]['profile'] is None)
check('Passport does not load catalogue records',not get('passport',a)[1]['opportunities'])
# Local synthetic real-record validation scenario, never sent to production.
fixture=get('detail',a,'&id=demo-engineering')[1]['opportunities'][0]
now=datetime.datetime.now(datetime.timezone.utc);future=(now+datetime.timedelta(days=6)).isoformat().replace('+00:00','Z');past=(now-datetime.timedelta(days=2)).isoformat().replace('+00:00','Z')
real={**fixture,'id':'local-source-test-'+suffix,'title':'Local test record, not a real opportunity '+suffix,'sample':False,'sourceType':'Official organization','sourceUrl':'https://example.test/source','officialSourceUrl':'https://example.test/source','applyUrl':'https://example.test/apply','verification':'Official source','checkedAt':now.isoformat().replace('+00:00','Z'),'verificationNote':'Synthetic source evidence for local testing only','reviewConfirmed':False,'published':False,'workflow':'Draft','revision':'','deadline':future}
check('real draft is allowed without publication authority',post('opportunity',data=real)[0]==200)
real=detail(real['id']);real.update(published=True,workflow='Published');check('real publication blocked until review confirmed',post('opportunity',data=real)[0]==400)
real['reviewConfirmed']=True;real['reviewState']='Verified';real['sourceEvidence']=[{'url':real['sourceUrl'],'checkedAt':now.isoformat().replace('+00:00','Z'),'summary':'Local synthetic evidence only, never deployed.','fields':['eligibility','deadline']}];check('real publication requires recorded source review',post('opportunity',data=real)[0]==200)
check('saved opportunity registered for deadline alerts',post('save',a,opportunityId=real['id'],saved=True)[0]==200)
application={'opportunityId':real['id'],'stage':'Preparing','notes':'Private V2 notes','checklist':[{'label':'Transcript','done':False,'state':'Needs update','origin':'document'}],'importantDate':'','dateApplied':'','followUpDate':now.date().isoformat(),'nextAction':'Request an updated transcript','applicationUrl':real['applyUrl']}
check('application workspace preserves dates next-action and readiness',post('application',a,data=application)[0]==200 and any(v['nextAction']=='Request an updated transcript' and v['checklist'][0]['state']=='Needs update' for v in get('tracker',a)[1]['applications']))
first=get('alerts',a)[1];check('persistent real deadline and strong-match alerts generated',any(n['title']=='Application deadline approaching' for n in first['notifications']) and any(n['title']=='A strong profile match' for n in first['notifications']))
second=get('alerts',a)[1];check('repeated checks deduplicate identical events while delivering pending alerts',sum(n['type']=='application.deadline' and n['opportunity_id']==real['id'] for n in second['notifications'])==1 and set(n['id'] for n in first['notifications']).issubset(set(n['id'] for n in second['notifications'])))
check('notifications isolated by account',not get('alerts',b)[1]['notifications'])
id=first['notifications'][0]['id'];check('mark-read is private and persistent',post('notification',b,id=id)[0]==200 and not next(n for n in get('alerts',a)[1]['notifications'] if n['id']==id)['read_at'] and post('notification',a,id=id)[0]==200 and next(n for n in get('alerts',a)[1]['notifications'] if n['id']==id)['read_at'])
prefs=get('alerts',a)[1]['preferences'];prefs['updates']=False;check('notification preferences persist',post('preferences',a,data=prefs)[0]==200 and not get('alerts',a)[1]['preferences']['updates'])
real=detail(real['id']);real['education']=['Graduate'];check('eligibility update records a version',post('opportunity',data=real)[0]==200)
check('requirement-changed alert carries actual version event',any(n['title']=='Eligibility requirements changed' for n in get('alerts',a)[1]['notifications']))
real=detail(real['id']);real['deadline']=past;check('deadline can close while record remains historical',post('opportunity',data=real)[0]==200 and get('detail',a,'&id='+real['id'])[1]['opportunities'])
real=detail(real['id']);real['deadline']=future;real['education']=['Undergraduate'];check('reopening records actual history',post('opportunity',data=real)[0]==200)
check('reopened opportunity generates persistent alert',any(n['title']=='Opportunity reopened' for n in get('alerts',a)[1]['notifications']))
check('sample alerts are off by default',all(not n['title'].startswith('[Sample]') for n in get('alerts',a)[1]['notifications']))
check('admin operations expose aggregates without private notes',('users' in get('admin',admin)[1]['operations']['stats']) and 'Private V2 notes' not in json.dumps(get('admin',admin)[1]['operations']))
check('mark all read preserves records',post('notification',a,all=True)[0]==200 and all(n['read_at'] for n in get('alerts',a)[1]['notifications']))
check('private data deletion requires explicit confirmation',post('delete-private-data',b,confirm='no')[0]==400)
check('private data deletion cannot affect another account',post('delete-private-data',b,confirm='DELETE')[0]==200 and get('passport',a)[1]['profile']==profile)
check('private response caching remains no-store',get('alerts',a)[2].get('Cache-Control')=='private, no-store')
check('alerts route renders',request(path='/alerts')[0]==200)
# Durable per-identity abuse limit, with a separate account that has no meaningful user data.
limited=('rate-'+suffix,'rate-test@sites.test');statuses=[]
for _ in range(61):statuses.append(post('profile',limited,data={})[0])
check('write rate limiting returns 429 without blocking first 60 normal writes',statuses[:60]==[200]*60 and statuses[-1]==429)
response=post('profile',limited,data={});check('rate-limit response includes retry guidance and no-store',response[0]==429 and response[2].get('Retry-After') and response[2].get('Cache-Control')=='private, no-store')

# Independent read/admin/import budgets; invalid writes still consume abuse budget.
for scope,limit in [('read',120),('admin',30),('import',10)]:
    # A fixed-window budget must be tested within one wall-clock minute. A
    # boundary crossing otherwise yields a false failure even when limits work.
    for attempt in range(3):
        actor=('rate-'+scope+'-'+suffix+'-'+str(attempt),'admin-test@sites.test')
        start_window=int(time.time()//60);statuses=[]
        for _ in range(limit+1):
            if scope=='read':response=get('passport',actor)
            elif scope=='admin':response=post('opportunity',actor,data={})
            else:response=post('import',actor,format='json',content='[]',preview=True)
            statuses.append(response[0])
        if int(time.time()//60)==start_window:break
    assert int(time.time()//60)==start_window,scope+' rate test crossed three fixed windows'
    normal=400 if scope=='admin' else 200
    check(scope+' rate budget enforced independently',statuses[:limit]==[normal]*limit and statuses[-1]==429)

recent=('recent-saved-'+suffix,'recent-test@sites.test')
post('save',recent,opportunityId='demo-engineering',saved=True)
post('save',recent,opportunityId='demo-research',saved=True)
recent_response=get('saved',recent,'&sort=saved')[1]
check('Saved sorts by owner bookmark time rather than publication time',len(recent_response['opportunities'])==2 and recent_response['opportunities'][0]['id']==recent_response['saved'][0])
check('owner workflow filter returns only matching drafts',all(o['workflow']=='Needs Review' for o in get('admin',admin,'&workflow=Needs%20Review')[1]['opportunities']))
# Capture a real persistent notification and richer workspace for the restart assertion.
state={'user':a,'profile':profile,'notes':'Private V2 notes','notificationId':id}
with open('.sites-runtime/http-test-state.json','w') as f:json.dump(state,f)
print('V2 HTTP checks including baseline:',len(base['passed']))
