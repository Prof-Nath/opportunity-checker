"""Operational read/write verification. Input credential stays only in memory/stdin."""
import sys,json,urllib.request,urllib.error,termios,hmac,hashlib,time,uuid
if sys.stdin.isatty():
    state=termios.tcgetattr(sys.stdin.fileno());state[3]&=~termios.ECHO;termios.tcsetattr(sys.stdin.fileno(),termios.TCSANOW,state)
print('Ready for hidden service verification JSON',flush=True)
p=json.loads(sys.stdin.readline());base=p['url'].rstrip('/');token=p['token']
assert base.startswith('https://') and base.endswith('.chatgpt.site')
headers={'OAI-Sites-Authorization':'Bearer '+token}
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args):return None
opener=urllib.request.build_opener(NoRedirect)
def call(path,method='GET'):
    job_headers=dict(headers)
    if path=='/api/scheduled-alerts':
        timestamp=str(int(time.time()));nonce=str(uuid.uuid4());message='\n'.join(['opportunity-alerts-v1',method,path,timestamp,nonce]);signature=hmac.new(token.encode(),message.encode(),hashlib.sha256).hexdigest();job_headers.update({'x-opportunity-job-time':timestamp,'x-opportunity-job-nonce':nonce,'x-opportunity-job-signature':signature})
    req=urllib.request.Request(base+path,headers=job_headers,method=method)
    with opener.open(req,timeout=30) as r:return json.load(r)
if p.get('mode')=='acceptance':
    passed=[]
    def probe(path,method='GET',proof=False,nonce=None,timestamp=None,key=None,body=None):
        hs=dict(headers)
        if proof:
            ts=timestamp or str(int(time.time()));n=nonce or str(uuid.uuid4());message='\n'.join(['opportunity-alerts-v1',method,path,ts,n]);hs.update({'x-opportunity-job-time':ts,'x-opportunity-job-nonce':n,'x-opportunity-job-signature':hmac.new((key or token).encode(),message.encode(),hashlib.sha256).hexdigest()})
        req=urllib.request.Request(base+path,headers=hs,method=method,data=body)
        try:
            with opener.open(req,timeout=30) as r:content=r.read();return r.status,json.loads(content) if r.headers.get('Content-Type','').startswith('application/json') else content.decode(),dict(r.headers)
        except urllib.error.HTTPError as e:return e.code,json.load(e),dict(e.headers)
    def check(name,condition):assert condition,name;passed.append(name)
    check('unsigned processor denied',probe('/api/scheduled-alerts')[0]==403)
    check('incorrect service signing material denied',probe('/api/scheduled-alerts',proof=True,key='incorrect-but-long-production-probe-key')[0]==403)
    check('expired signature denied',probe('/api/scheduled-alerts',proof=True,timestamp=str(int(time.time())-301))[0]==403)
    n=str(uuid.uuid4());ts=str(int(time.time()));first=probe('/api/scheduled-alerts',proof=True,nonce=n,timestamp=ts)
    check('signed aggregate read is private',first[0]==200 and first[2].get('Cache-Control')=='private, no-store')
    check('production nonce replay denied',probe('/api/scheduled-alerts',proof=True,nonce=n,timestamp=ts)[0]==409)
    check('recipient/body injection denied',probe('/api/scheduled-alerts','POST',proof=True,body=b'{"userId":"not-a-recipient"}')[0]==400)
    write=probe('/api/scheduled-alerts','POST',proof=True);readback=probe('/api/scheduled-alerts',proof=True)
    check('signed processor invocation and durable readback',write[0]==200 and readback[0]==200 and write[1]['job']==readback[1]['job'])
    data=call('/api/data?dataset=real&limit=24');ids=[o['id'] for o in data['opportunities']]
    check('seven real primary-source records published',len(ids)==7 and all(not o['sample'] and o['sourceEvidence'] and o['reviewConfirmed'] for o in data['opportunities']))
    check('anonymous service has no private user identity/activity',not data['profile'] and not data['applications'] and not data['saved'] and not data['admin'])
    samples=call('/api/data?dataset=sample&limit=24');check('eight original fictional records retained',len(samples['opportunities'])==8 and all(o['sample'] and not o['applyUrl'] for o in samples['opportunities']))
    defaults=call('/api/data');check('default discovery is real-only',len(defaults['opportunities'])==7 and all(not o['sample'] for o in defaults['opportunities']))
    filtered=call('/api/data?audience=Nigeria&category=Internship');check('Nigeria and internship filters combine',len(filtered['opportunities'])==1 and filtered['opportunities'][0]['id']=='real-au-internship-2026')
    check('owner workspace protected without user identity',probe('/api/data?view=admin')[0]==403)
    check('Passport writes protected without user identity',probe('/api/data','POST',body=b'{"action":"profile","data":{}}')[0]==401)
    check('private preparation rejects service access without learner identity',probe('/api/prepare?opportunityId=real-commonwealth-masters-2027')[0]==401)
    check('private Passport Plus rejects service access without learner identity',probe('/api/prepare?view=passport')[0]==401)
    check('private preparation writes reject service identity',probe('/api/prepare','POST',body=b'{"action":"start","opportunityId":"real-commonwealth-masters-2027","expectedRevision":""}')[0]==401)
    check('public landing renders HTTP successfully',probe('/')[0]==200)
    print(json.dumps({'checksPassed':len(passed),'checks':passed,'realCount':len(ids),'realRecords':[{'id':o['id'],'title':o['title'],'sourceUrl':o['sourceUrl'],'checkedAt':o['checkedAt'],'category':o['category']} for o in data['opportunities']],'fictionalCount':len(samples['opportunities']),'manualProcessor':write[1]['job'],'readbackMatches':True,'actualScheduledOccurrenceObserved':False,'browserAcceptancePerformed':False}))
elif p.get('mode')=='read':
    data=call('/api/data?dataset=real&limit=24');print(json.dumps({'realIds':[o['id'] for o in data.get('opportunities',[]) if o['id'].startswith('real-')],'profilePresent':bool(data.get('profile'))}))
else:
    result=None
    for _ in range(100):
        result=call('/api/scheduled-alerts','POST')['job']
        if not result['hasMore']:break
        if result['status'] in ['failed','busy']:break
    readback=call('/api/scheduled-alerts')['job'];assert readback==result
    print(json.dumps({'write':result,'readbackMatches':True}))
