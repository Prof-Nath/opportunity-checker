"""A fresh synthetic applicant receives deadline and follow-up alerts from the job."""
import datetime, glob, json, os, signal, sqlite3, subprocess, time, urllib.request, urllib.error, uuid
base='http://127.0.0.1:8788';stamp=str(uuid.uuid4())
user={'oai-authenticated-user-id':'focus-alert-'+stamp,'oai-authenticated-user-email':'focus-alert@synthetic.invalid'}
admin={'oai-authenticated-user-id':'focus-owner-'+stamp,'oai-authenticated-user-email':'admin-test@sites.test'}
cmd=['node','--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','dev','--config','dist/server/wrangler.json','--local','--persist-to','.wrangler/state','--ip','127.0.0.1','--port','8788','--inspector-port','0','--var','ADMIN_EMAILS:admin-test@sites.test']
def req(path='/api/data',who=None,body=None):
 h=who or {};h={**h,**({'Origin':base,'Content-Type':'application/json'} if body is not None else {})}
 r=urllib.request.Request(base+path,headers=h,data=json.dumps(body).encode() if body is not None else None)
 try:
  with urllib.request.urlopen(r,timeout=15) as response:return response.status,json.load(response)
 except urllib.error.HTTPError as error:return error.code,json.load(error)
paths=[path for path in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not path.endswith('metadata.sqlite')]
assert len(paths)==1
with sqlite3.connect(paths[0]) as db:db.execute("DELETE FROM metadata WHERE key LIKE 'job:alerts:%' OR key='lock:alerts'")
with open('.sites-runtime/alert-focus-server.log','a') as log:
 p=subprocess.Popen(cmd,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
 try:
  for _ in range(60):
   try:req();break
   except Exception:time.sleep(.3)
  now=datetime.datetime.now(datetime.timezone.utc)
  assert req(who=user,body={'action':'profile','data':{'timezone':'Africa/Lagos','education':'Undergraduate'}})[0]==200
  template=req('/api/data?view=detail&id=real-yc-winter-2027',user)[1]['opportunities'][0]
  oid='synthetic-alert-'+stamp
  source='https://example.test/'+stamp
  listing={**template,'id':oid,'title':'Synthetic local alert opportunity '+stamp,'sourceUrl':source,'officialSourceUrl':source,'applyUrl':'https://example.test/apply','revision':'','rounds':[],'activeRoundId':'','availability':'Announced','deadline':(now+datetime.timedelta(days=2)).isoformat(),'deadlineDate':None,'deadlinePrecision':'timestamp','deadlineType':'fixed','closedOverride':False,'sourceEvidence':[{'url':source,'checkedAt':now.isoformat(),'summary':'Synthetic local alert test, never a real opportunity.','fields':['deadline']}],'verificationNote':'Synthetic local test only; no application exists.','checkedAt':now.isoformat()}
  assert req(who=admin,body={'action':'opportunity','data':listing})[0]==200
  assert req(who=user,body={'action':'save','opportunityId':oid,'saved':True})[0]==200
  a={'opportunityId':oid,'stage':'Preparing','notes':'Synthetic alert check','checklist':[],'importantDate':'','applicationUrl':listing['applyUrl'],'followUpDate':now.date().isoformat()}
  assert req(who=user,body={'action':'application','data':a})[0]==200
  for _ in range(25):
   status,result=req(who=admin,body={'action':'process-alerts'})
   assert status==200,(status,result)
   if not result['job']['hasMore']:break
  assert result['job']['status']=='completed'
  # Passport view reads notifications without demand-driven alert generation.
  notices=req('/api/data?view=passport',user)[1]['notifications']
  kinds={n['type'] for n in notices if n['opportunity_id']==oid}
  assert {'application.deadline','application.followup'}<=kinds,(result,kinds)
  again=req('/api/data?view=alerts',user)[1]['notifications']
  assert len(again)==len(notices)
  print('PASS scheduled job creates deadline and follow-up alerts; reload does not duplicate them')
 finally:
  os.killpg(p.pid,signal.SIGTERM)
  try:p.wait(timeout=10)
  except subprocess.TimeoutExpired:os.killpg(p.pid,signal.SIGKILL)
