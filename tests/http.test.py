"""Run only against the local built Worker. Synthetic identity headers simulate dispatch."""
import json, urllib.request, urllib.error, uuid, time
BASE='http://127.0.0.1:8788'
passed=[]
def request(path='/api/data',body=None,user=None,origin=BASE,raw=None,ctype='application/json',attempt=0):
    headers={}
    if user:
        headers.update({'oai-authenticated-user-id':user[0],'oai-authenticated-user-email':user[1]})
    payload=None
    if body is not None or raw is not None:
        payload=raw if raw is not None else json.dumps(body).encode()
        headers.update({'Origin':origin,'Content-Type':ctype})
    req=urllib.request.Request(BASE+path,data=payload,headers=headers)
    try:
        with urllib.request.urlopen(req,timeout=20) as r:
            content=r.read().decode();return r.status,json.loads(content) if r.headers.get('content-type','').startswith('application/json') else content,dict(r.headers)
    except urllib.error.HTTPError as e:
        content=e.read().decode();
        try: data=json.loads(content)
        except Exception: data={'error':content}
        if e.code==503 and 'worker restarted mid-request' in str(data) and attempt<3:
            print('LOCAL RUNTIME RETRY: worker restarted before response')
            time.sleep(.2)
            return request(path,body,user,origin,raw,ctype,attempt+1)
        return e.code,data,dict(e.headers)
def check(name,condition):
    assert condition,name
    passed.append(name);print('PASS',name)
suffix=str(uuid.uuid4())
a=('a-'+suffix,'a-test@sites.test');b=('b-'+suffix,'b-test@sites.test');admin=('admin-'+suffix,'admin-test@sites.test')
s,d,h=request(path='/api/data?dataset=sample&limit=24');check('anonymous discovery exposes only published listings, no private data',s==200 and sum(o['id'].startswith('demo-') for o in d['opportunities'])==8 and d['profile'] is None and not d['saved'] and not d['applications'] and not d['admin']);check('API data is private/no-store',h.get('Cache-Control')=='private, no-store')
check('anonymous mutation denied',request(body={'action':'profile','data':{}})[0]==401)
check('foreign origin mutation denied',request(body={'action':'profile','data':{}},user=a,origin='https://untrusted.example')[0]==403)
check('malformed origin denied',request(body={'action':'profile','data':{}},user=a,origin='not-a-url')[0]==403)
check('invalid JSON rejected',request(user=a,raw=b'{oops')[0]==400)
check('non-JSON writes rejected',request(user=a,raw=b'hello',ctype='text/plain')[0]==415)
check('oversized request rejected',request(user=a,raw=b'x'*66000)[0]==413)
check('profile ownership injection rejected',request(body={'action':'profile','data':{'userId':b[0]}},user=a)[0]==400)
profile={'name':'Test learner','education':'Undergraduate','nationality':'Nigeria','country':'Nigeria','field':'Engineering','academicYear':'300','readyDocuments':['CV / Resume']}
check('onboarding profile saved',request(body={'action':'profile','data':profile},user=a)[0]==200)
check('profile survives fresh HTTP load',request(user=a)[1]['profile']==profile)
check('account B cannot see account A profile',request(user=b)[1]['profile'] is None)
check('save persists across fresh HTTP load',request(body={'action':'save','opportunityId':'demo-engineering','saved':True},user=a)[0]==200 and request(user=a)[1]['saved']==['demo-engineering'])
check('saved opportunities are isolated',request(user=b)[1]['saved']==[])
application={'opportunityId':'demo-engineering','stage':'Preparing','notes':'Private test notes','checklist':[{'label':'Transcript','done':False}],'importantDate':'2026-10-18','applicationUrl':''}
check('application preparation saved',request(body={'action':'application','data':application},user=a)[0]==200)
application['stage']='Applied';application['checklist'][0]['done']=True
check('application stage checklist and notes persist',request(body={'action':'application','data':application},user=a)[0]==200 and request(user=a)[1]['applications'][0]['stage']=='Applied' and request(user=a)[1]['applications'][0]['notes']=='Private test notes')
check('account B cannot see account A applications',request(user=b)[1]['applications']==[])
check('invalid stage rejected',request(body={'action':'application','data':{**application,'stage':'Bogus'}},user=a)[0]==400)
check('missing opportunity cannot be saved',request(body={'action':'save','opportunityId':'nonexistent','saved':True},user=a)[0]==404)
check('normal account has no admin',not request(user=a)[1]['admin'])
check('configured admin identity recognized',request(user=admin)[1]['admin'])
fixture=d['opportunities'][0]
draft={**fixture,'id':'test-curation-'+suffix,'title':'Test draft fixture','published':False}
check('normal account admin write denied',request(body={'action':'opportunity','data':draft},user=a)[0]==403)
check('admin can create draft',request(body={'action':'opportunity','data':draft},user=admin)[0]==200)
check('draft hidden from ordinary and anonymous catalogue',not any(o['id']==draft['id'] for o in request(user=a)[1]['opportunities']) and not any(o['id']==draft['id'] for o in request(path='/api/data?dataset=sample')[1]['opportunities']))
check('admin can inspect draft',any(o['id']==draft['id'] for o in request(path='/api/data?view=admin&sort=newest&limit=24',user=admin)[1]['opportunities']))
draft=request(path='/api/data?view=detail&id='+draft['id'],user=admin)[1]['opportunities'][0]
draft['published']=True
draft['workflow']='Published'
check('admin can publish without changing source code',request(body={'action':'opportunity','data':draft},user=admin)[0]==200 and any(o['id']==draft['id'] for o in request(path='/api/data?dataset=sample')[1]['opportunities']))
draft=request(path='/api/data?view=detail&id='+draft['id'],user=admin)[1]['opportunities'][0]
draft['published']=False
draft['workflow']='Draft'
check('admin can unpublish',request(body={'action':'opportunity','data':draft},user=admin)[0]==200 and not any(o['id']==draft['id'] for o in request(path='/api/data?dataset=sample')[1]['opportunities']))
check('sample cannot be falsely verified',request(body={'action':'opportunity','data':{**draft,'verification':'Verified'}},user=admin)[0]==400)
check('unsafe application link rejected',request(body={'action':'application','data':{**application,'applicationUrl':'javascript:alert(1)'}},user=a)[0]==400)
check('unsaving persists',request(body={'action':'save','opportunityId':'demo-engineering','saved':False},user=a)[0]==200 and not request(user=a)[1]['saved'])
for route in ['/','/home','/discover','/onboarding','/passport','/saved','/tracker','/admin','/opportunities/demo-engineering']:
    status,html,_=request(path=route)
    check('route renders '+route,status==200 and '<html' in html)
check('landing uses configured identity', 'Opportunity Checker' in request(path='/')[1] and 'THE BLUES' in request(path='/')[1])
print(f'\n{len(passed)} HTTP checks passed')

with open('.sites-runtime/http-test-state.json','w') as f:json.dump({'user':a,'profile':profile,'notes':application['notes']},f)
