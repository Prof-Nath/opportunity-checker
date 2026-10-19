"""Private export and deletion checks using disposable local-only applicants."""
import json, os, signal, subprocess, time, urllib.error, urllib.request, uuid

base='http://127.0.0.1:8788'
identity=str(uuid.uuid4())
a={'oai-authenticated-user-id':'export-a-'+identity,'oai-authenticated-user-email':'a@synthetic.invalid'}
b={'oai-authenticated-user-id':'export-b-'+identity,'oai-authenticated-user-email':'b@synthetic.invalid'}
command=['node','--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','dev','--config','dist/server/wrangler.json','--local','--persist-to','.wrangler/state','--ip','127.0.0.1','--port','8788','--inspector-port','0']

def request(path, headers=None, body=None):
    h=headers or {}
    if body is not None:h={**h,'Origin':base,'Content-Type':'application/json'}
    req=urllib.request.Request(base+path,headers=h,data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req,timeout=15) as response:return response.status,json.load(response),response.headers
    except urllib.error.HTTPError as error:return error.code,json.load(error),error.headers

with open('.sites-runtime/export-server.log','a') as log:
    worker=subprocess.Popen(command,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
    try:
        for _ in range(60):
            try:request('/api/data');break
            except Exception:time.sleep(.3)
        else:raise RuntimeError('Local Worker did not start')
        assert request('/api/data',a,{'action':'profile','data':{'name':'Synthetic Applicant A','education':'Undergraduate'}})[0]==200
        assert request('/api/data',a,{'action':'save','opportunityId':'real-yc-winter-2027','saved':True})[0]==200
        note='Synthetic private draft '+identity
        application={'opportunityId':'real-yc-winter-2027','stage':'Preparing','notes':note,'checklist':[],'importantDate':'','applicationUrl':'https://apply.ycombinator.com/'}
        assert request('/api/data',a,{'action':'application','data':application})[0]==200
        status,own,h=request('/api/data?view=export',a)
        assert status==200 and h['Cache-Control']=='private, no-store' and 'attachment' in h['Content-Disposition']
        assert own['profile']['name']=='Synthetic Applicant A'
        assert any(s['opportunity_id']=='real-yc-winter-2027' for s in own['saved'])
        assert any(x['notes']==note for x in own['applications'])
        assert 'exportedAt' in own and isinstance(own['activity'],list)
        status,other,_=request('/api/data?view=export',b)
        assert status==200 and other['profile'] is None and not other['saved'] and note not in json.dumps(other)
        assert request('/api/data?view=export')[0]==401
        assert request('/api/data',a,{'action':'delete-private-data','confirm':'DELETE'})[0]==200
        status,deleted,_=request('/api/data?view=export',a)
        assert status==200 and deleted['profile'] is None and not deleted['saved'] and not deleted['applications']
        print('PASS account-scoped download includes full application notes, excludes another applicant, denies anonymous access, and reflects deletion')
    finally:
        os.killpg(worker.pid,signal.SIGTERM)
        try:worker.wait(timeout=10)
        except subprocess.TimeoutExpired:os.killpg(worker.pid,signal.SIGKILL)
