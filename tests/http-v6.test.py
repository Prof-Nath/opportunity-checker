"""V6 owner-isolated application journey against the local built Worker."""
import json,urllib.request,urllib.error,uuid
BASE='http://127.0.0.1:8788';suffix=str(uuid.uuid4());a=('v6-'+suffix,'v6@sites.test');b=('v6-other-'+suffix,'other@sites.test');passed=[]
def request(path='/api/data?view=tracker',body=None,user=a):
 headers={}
 if user:headers.update({'oai-authenticated-user-id':user[0],'oai-authenticated-user-email':user[1]})
 if body is not None:headers.update({'Content-Type':'application/json','Origin':BASE})
 req=urllib.request.Request(BASE+path,headers=headers,data=json.dumps(body).encode() if body is not None else None)
 try:
  with urllib.request.urlopen(req,timeout=20) as r:return r.status,json.load(r),dict(r.headers)
 except urllib.error.HTTPError as e:return e.code,json.load(e),dict(e.headers)
def check(name,ok):
 assert ok,name
 passed.append(name);print('PASS',name)
oid='real-commonwealth-masters-2027'
initial=request()[1]
check('V6 starts with seven real source-reviewed records and private account',initial['user'] is not None and request('/api/data?dataset=real&limit=24')[1]['pagination']['total']>=7)
check('signed-out application workspace has no account records',not request(user=None)[1]['applications'])
check('another account begins with no applications',not request(user=b)[1]['applications'])
profile={'name':'V6 learner','education':'Undergraduate','academicYear':'300','nationality':'Nigeria','field':'Engineering'}
check('Passport persists for matching',request('/api/data',{'action':'profile','data':profile})[0]==200 and request()[1]['profile']['academicYear']=='300')
check('real scholarship retains original official source and deadline uncertainty',request('/api/data?view=detail&id='+oid)[1]['opportunities'][0]['sourceEvidence'])
check('bookmark is private',request('/api/data',{'action':'save','opportunityId':oid,'saved':True})[0]==200 and oid in request()[1]['saved'] and oid not in request(user=b)[1]['saved'])
basic={'opportunityId':oid,'stage':'Interested','notes':'Only my account sees this note','checklist':[],'importantDate':'','applicationUrl':''}
check('learner creates application without pretending to submit',request('/api/data',{'action':'application','data':basic,'expectedUpdatedAt':''})[0]==200 and request()[1]['applications'][0]['stage']=='Interested')
first=request()[1]['applications'][0];check('creation records server-owned activity and round',first['activity'][0]['kind']=='created' and first['roundSnapshot']['id']=='csc-2027-28')
check('other account cannot read notes and private activity',not request(user=b)[1]['applications'])
updated={**basic,'stage':'Submitted','notes':'Changed private note','followUpDate':'2026-10-17','dateApplied':'2026-10-11','nextAction':'Check the provider portal'}
check('manual submission and follow-up persist',request('/api/data',{'action':'application','data':updated,'expectedUpdatedAt':first['updatedAt']})[0]==200 and request()[1]['applications'][0]['followUpDate']=='2026-10-17')
second=request()[1]['applications'][0]
check('activity records status and date without copying note text',any(e['kind']=='stage' and e['to']=='Submitted' for e in second['activity']) and any(e['kind']=='follow-up' for e in second['activity']) and 'Changed private note' not in json.dumps(second['activity']))
check('old browser revision cannot overwrite newer status',request('/api/data',{'action':'application','data':{**updated,'stage':'Rejected'},'expectedUpdatedAt':first['updatedAt']})[0]==409 and request()[1]['applications'][0]['stage']=='Submitted')
check('client cannot inject history or owner identity',request('/api/data',{'action':'application','data':{**updated,'activity':[{'kind':'stage'}]},'expectedUpdatedAt':second['updatedAt']})[0]==400)
check('anonymous application write denied',request('/api/data',{'action':'application','data':updated},user=None)[0]==401)
check('prepare workspace extends the same application and keeps status',request('/api/prepare',{'action':'start','opportunityId':oid,'expectedRevision':''})[0]==200 and request()[1]['applications'][0]['stage']=='Submitted')
prep=request('/api/prepare?opportunityId='+oid)[1]['application']['preparation']
check('source-specific requirements remain attached',len(prep['requirements'])>0 and prep['source']['sourceUrl'].startswith('https://'))
task=prep['tasks'][0]
check('overdue task is reflected in bounded tracker summary',request('/api/prepare',{'action':'task','opportunityId':oid,'expectedRevision':prep['revision'],'data':{'id':task['id'],'state':'Missing','notes':'My own plan','targetDate':'2026-10-01'}})[0]==200 and request()[1]['applications'][0]['preparationBrief']['overdueTasks'])
check('notes, stage, activity and round survive preparation edit',request()[1]['applications'][0]['notes']=='Changed private note' and request()[1]['applications'][0]['roundSnapshot']['id']=='csc-2027-28')
check('second user still cannot access preparation or tracker',request('/api/prepare?opportunityId='+oid,user=b)[1]['application'] is None and not request(user=b)[1]['applications'])
state=request()[1]['applications'][0]
json.dump({'user':a,'opportunityId':oid,'activity':state['activity'],'stage':state['stage'],'notes':state['notes'],'roundId':state['roundSnapshot']['id'],'followUpDate':state['followUpDate']},open('.sites-runtime/v6-restart-state.json','w'))
print('V6 HTTP checks:',len(passed))
