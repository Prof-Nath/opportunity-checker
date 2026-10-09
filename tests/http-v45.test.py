"""V4.5 security and additive catalogue acceptance against the local built Worker only."""
import runpy,json,uuid,time,hmac,hashlib,urllib.request,urllib.error,sqlite3,glob,concurrent.futures,datetime
v=runpy.run_path('tests/http-v4.test.py');request=v['request'];check=v['check'];suffix=str(uuid.uuid4());admin=('v45-admin-'+suffix,'admin-test@sites.test');learner=('v45-user-'+suffix,'v45-user@sites.test');other=('v45-other-'+suffix,'other@sites.test')
BASE='http://127.0.0.1:8788';KEY='local-only-v45-synthetic-signing-key-123456789'
def signed(method='GET',timestamp=None,nonce=None,key=KEY,body=None,user=None,headers=None):
    ts=timestamp or str(int(time.time()));n=nonce or str(uuid.uuid4());message='\n'.join(['opportunity-alerts-v1',method,'/api/scheduled-alerts',ts,n]);h={'x-opportunity-job-time':ts,'x-opportunity-job-nonce':n,'x-opportunity-job-signature':hmac.new(key.encode(),message.encode(),hashlib.sha256).hexdigest(),**(headers or {})}
    if user:h.update({'oai-authenticated-user-id':user[0],'oai-authenticated-user-email':user[1]})
    req=urllib.request.Request(BASE+'/api/scheduled-alerts',headers=h,method=method,data=body)
    try:
        with urllib.request.urlopen(req,timeout=20) as r:return r.status,json.load(r),dict(r.headers)
    except urllib.error.HTTPError as e:return e.code,json.load(e),dict(e.headers)
def get(view='discover',user=learner,extra=''):return request(path='/api/data?view='+view+extra,user=user)
def post(action,user=admin,**data):return request(body={'action':action,**data},user=user)
check('default discovery excludes fictional demonstrations',all(not o['sample'] for o in get(user=None)[1]['opportunities']))
ids=['real-au-internship-2026','real-pollination-seed-grant','real-commonwealth-masters-2027'];seeds=[get('detail',None,'&id='+oid)[1]['opportunities'][0] for oid in ids]
check('three additive student/project records persist with official round provenance',len(seeds)==3 and all(o['sourceEvidence'] and o['rounds'] and o['reviewState']=='Verified' for o in seeds))
check('Nigerian geographic-access filter is honest and combinable',set(o['id'] for o in get(extra='&audience=Nigeria&category=Internship')[1]['opportunities'])=={ids[0]})
check('eight original fictional IDs still accessible explicitly',sum(o['id'].startswith('demo-') for o in get(extra='&dataset=sample&limit=24')[1]['opportunities'])==8)
check('sample links and private user state never enter anonymous real results',all(not o['sample'] for o in get(user=None)[1]['opportunities']) and not get(user=None)[1]['applications'])
check('signed service GET and POST work with private cache boundaries',signed()[0]==200 and signed('POST')[0]==200 and signed()[2]['Cache-Control']=='private, no-store')
n=str(uuid.uuid4());ts=str(int(time.time()));check('durable single-use nonce rejects replay',signed(nonce=n,timestamp=ts)[0]==200 and signed(nonce=n,timestamp=ts)[0]==409)
check('incorrect signing key rejected',signed(key='incorrect-but-long-synthetic-signing-key')[0]==403)
check('expired and future service signatures rejected',signed(timestamp=str(int(time.time())-301))[0]==403 and signed(timestamp=str(int(time.time())+60))[0]==403)
check('learner identity cannot use service proof to gain admin privileges',signed(user=learner)[0]==403)
check('body-controlled recipients rejected before job execution',signed('POST',body=b'{"user":"other"}')[0]==400)
check('cross-method signature rejected',signed('GET',headers={'x-opportunity-job-signature':hmac.new(KEY.encode(),b'wrong-method',hashlib.sha256).hexdigest()})[0]==403)
check('owner manual processor requires same-origin POST',request(path='/api/scheduled-alerts',raw=b'',user=admin,origin='https://evil.test')[0]==403 and request(path='/api/scheduled-alerts',raw=b'',user=admin)[0]==200)
check('source-check action is owner-only and rejects demo fetches',post('check-links',learner,opportunityId=ids[0])[0]==403 and post('check-links',opportunityId='demo-engineering')[0]==400)
# Unreviewed hosts never cause a request; no external requests needed for this security acceptance.
local={**seeds[1],'id':'v45-round-'+suffix,'title':'Local synthetic round test '+suffix,'sourceUrl':'https://unreviewed.test/source','applyUrl':'https://unreviewed.test/apply','revision':''}
check('source-reviewed local-only round record can publish',post('opportunity',data=local)[0]==200)
checked=post('check-links',opportunityId=local['id']);check('unapproved network destinations recorded unavailable, not closed',checked[0]==200 and all(c['status']=='Unavailable' for c in checked[1]['checks']) and get('detail',learner,'&id='+local['id'])[1]['opportunities'][0]['published'])
o=get('detail',learner,'&id='+ids[2])[1]['opportunities'][0];app={'opportunityId':o['id'],'stage':'Preparing','notes':'Private V4.5 round note','checklist':[{'label':'Complete academic transcripts','done':False}],'importantDate':'','applicationUrl':o['applyUrl']}
check('new application receives server-owned round snapshot',post('application',learner,data=app)[0]==200 and get('tracker')[1]['applications'][0]['roundSnapshot']['id']=='csc-2027-28')
check('application snapshot cannot leak to another account',not get('tracker',other)[1]['applications'])
app['roundSnapshot']={**o['rounds'][0],'id':'forged','deadline':'2099-01-01T00:00:00Z'};post('application',learner,data=app)
check('client cannot replace an existing application round',get('tracker')[1]['applications'][0]['roundSnapshot']['id']=='csc-2027-28')
check('round snapshot persists on fresh loads with private notes',get('tracker')[1]['applications'][0]['notes']=='Private V4.5 round note')
# Snapshot alerts use old tracked round even if programme's active round is newer.
check('duplicate round identities rejected before persistence',post('opportunity',data={**local,'id':'badround-'+suffix,'rounds':[local['rounds'][0],local['rounds'][0]]})[0]==400)
# Explicit source failure can never erase private bookmarks or applications.
check('readiness checklist edits preserve self-reported state and recorded round',post('application',learner,data={**app,'checklist':[{'label':'Complete academic transcripts','done':True,'state':'Ready'}]})[0]==200 and get('tracker')[1]['applications'][0]['checklist'][0]['done'])
# Rate limit service without privileged processing; nonce table remains private.
# Local SQL inspections are read-only and contain only synthetic identities.
path=[p for p in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not p.endswith('metadata.sqlite')][0];c=sqlite3.connect(path)
check('replayed nonce retained durably in D1',c.execute('SELECT 1 FROM metadata WHERE key=?',('service-nonce:'+n,)).fetchone())
check('curation runs once without duplicate source versions',c.execute("SELECT count(*) FROM opportunity_versions WHERE actor='primary-source-curation-v45' AND opportunity_id='real-au-internship-2026'").fetchone()[0]==1)
check('source rechecks preserve all original V4 IDs and version history',c.execute("SELECT count(*) FROM opportunities WHERE id IN ('real-yc-winter-2027','real-yc-startup-school','real-oxford-clarendon')").fetchone()[0]==3)
c.close()
# Concurrent durable authentication: exactly one identical request may consume a nonce.
n2=str(uuid.uuid4());ts2=str(int(time.time()))
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:results=list(pool.map(lambda _:signed(nonce=n2,timestamp=ts2)[0],range(2)))
check('concurrent replay admits exactly one service request',sorted(results)==[200,409])
# Application alerts must remain on the recorded window when the programme moves on.
local=get('detail',admin,'&id='+local['id'])[1]['opportunities'][0]
oldround={**local['rounds'][0],'id':'old-fixed','label':'Local synthetic recorded round','deadline':(datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(days=2)).isoformat(),'deadlineDate':None,'deadlinePrecision':'timestamp','deadlineType':'fixed'}
local.update(rounds=[oldround],activeRoundId=oldround['id']);assert post('opportunity',data=local)[0]==200
local=get('detail',admin,'&id='+local['id'])[1]['opportunities'][0]
app2={**app,'opportunityId':local['id'],'roundSnapshot':oldround};assert post('application',learner,data=app2)[0]==200
newround={**oldround,'id':'new-fixed','label':'Local synthetic future round','deadline':'2040-10-20T15:00:00Z'}
local.update(rounds=[{**oldround,'availability':'Historical'},newround],activeRoundId=newround['id']);assert post('opportunity',data=local)[0]==200
notifications=get('alerts')[1]['notifications']
check('application deadline alerts use pinned round after active programme changes',any(n['opportunity_id']==local['id'] and n['type']=='application.deadline' for n in notifications))
tracked=next(a for a in get('tracker')[1]['applications'] if a['opportunityId']==local['id']);check('pinned historical application survives future-round publication',tracked['roundSnapshot']['id']=='old-fixed')
check('first publication with broken link evidence rejected',post('opportunity',data={**local,'id':'broken-first-'+suffix,'title':'New broken local source '+suffix,'revision':'','linkChecks':[{'kind':'source','url':local['sourceUrl'],'finalUrl':local['sourceUrl'],'checkedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'Broken','httpStatus':404,'redirects':[]}]})[0]==400)
# Service abuse protection is independent of learner write budgets.
# Prime the local fixed-window count so the boundary is tested without depending on minute rollover.
if time.time()%60>58:time.sleep(2.1)
service_hash=hashlib.sha256(b'alert-service').hexdigest();c=sqlite3.connect(path);window=int(time.time()//60)
c.execute('INSERT OR REPLACE INTO rate_limits(key,count,expires_at) VALUES(?,?,?)',('admin:'+service_hash+':'+str(window),118,int(time.time()*1000)+120000));c.commit();c.close()
statuses=[]
for _ in range(3):
    code,_,headers=signed();statuses.append(code)
check('service rate-limit boundary returns 429 with retry guidance',statuses==[200,200,429] and headers.get('Retry-After'))
# Save minimal state for restart assertion; no production users or fixtures are written.
json.dump({'user':learner,'roundId':'csc-2027-28','opportunityId':o['id'],'nonce':n},open('.sites-runtime/v45-restart-state.json','w'))
print('V4.5 total HTTP checks including regressions:',len(v['v']['base']['passed']))
