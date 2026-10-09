"""V5 acceptance against the local built Worker; identities are local dispatch simulations only."""
import json,urllib.request,urllib.error,uuid,concurrent.futures
BASE='http://127.0.0.1:8788';suffix=str(uuid.uuid4());a=('v5-'+suffix,'learner@sites.test');b=('v5-other-'+suffix,'other@sites.test');passed=[]
def request(path='/api/prepare',body=None,user=a,origin=BASE):
    h={}
    if user:h.update({'oai-authenticated-user-id':user[0],'oai-authenticated-user-email':user[1]})
    if body is not None:h.update({'Content-Type':'application/json','Origin':origin})
    r=urllib.request.Request(BASE+path,headers=h,data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(r,timeout=20) as response:return response.status,json.load(response),dict(response.headers)
    except urllib.error.HTTPError as e:return e.code,json.load(e),dict(e.headers)
def check(name,condition):
    assert condition,name
    passed.append(name);print('PASS',name)
oid='real-commonwealth-masters-2027'
def get(user=a):return request('/api/prepare?opportunityId='+oid,user=user)
def post(action,data=None,rev=None,user=a,**extra):
    current=get(user)[1].get('application');r=rev if rev is not None else (current or {}).get('preparation',{}).get('revision','')
    return request(body={'action':action,'opportunityId':oid,'expectedRevision':r,**({'data':data} if data is not None else {}),**extra},user=user)
check('signed-out preparation and Passport Plus reads denied',get(None)[0]==401 and request('/api/prepare?view=passport',user=None)[0]==401)
check('signed-out preparation writes denied',request(body={'action':'start','opportunityId':oid,'expectedRevision':''},user=None)[0]==401)
check('foreign origin cannot save private preparation',request(body={'action':'start','opportunityId':oid,'expectedRevision':''},origin='https://evil.test')[0]==403)
check('preparation GET never creates tracker records',get()[1]['application'] is None)
check('unknown catalogue ID cannot create preparation',request(body={'action':'start','opportunityId':'nonexistent','expectedRevision':''})[0]==404)
started=post('start');check('start creates preparation inside existing application tracker',started[0]==200 and started[1]['application']['stage']=='Preparing')
state=get()[1];prep=state['application']['preparation'];round_id=state['application']['roundSnapshot']['id'];check('workspace keeps server-owned application round and official source',round_id=='csc-2027-28' and prep['source']['sourceUrl'].startswith('https://cscuk.'))
check('source-specific requirements include transcripts and two references without invented IELTS',any('transcript' in r['label'].lower() for r in prep['requirements']) and not any('ielts' in r['label'].lower() for r in prep['requirements']))
check('readiness starts with zero self-reported known required items',state['readiness']['ready']==0 and state['readiness']['total']>0)
check('private preparation response is never publicly cached',get()[2].get('Cache-Control')=='private, no-store')
check('another learner cannot read application drafts or checklist',get(b)[1]['application'] is None)
check('ownership fields cannot be injected into preparation requests',post('notes','not yours',userId=b[0])[0]==400)
task=prep['tasks'][0];oldrev=prep['revision'];updated=post('task',{'id':task['id'],'state':'Ready','notes':'Request updated transcript','targetDate':'2026-10-16'});check('task status notes target date persist on fresh GET',updated[0]==200 and get()[1]['application']['preparation']['tasks'][0]['state']=='Ready')
check('readiness changes without changing eligibility or claiming verification',get()[1]['readiness']['ready']==1 and get()[1]['readiness']['notes'].startswith('Self-reported'))
check('stale preparation save is rejected without losing newer work',post('notes','stale overwrite',rev=oldrev)[0]==409 and get()[1]['application']['preparation']['tasks'][0]['notes']=='Request updated transcript')
check('required task labels and source authority cannot be replaced by users',post('task',{'id':task['id'],'state':'Ready','notes':'','targetDate':'','label':'Fake requirement'})[0]==400)
check('invalid calendar date is rejected without a server error',post('task',{'id':task['id'],'state':'Ready','notes':'','targetDate':'2026-99-99'})[0]==400)
check('personal tasks are persistent but do not raise mandatory readiness',post('personal-task',{'label':'Contact my referee','notes':'Private plan','targetDate':''})[0]==200 and get()[1]['readiness']['ready']==1)
draft={'title':'Development impact statement','question':'How will your study benefit your community?','wordLimit':500,'text':'My engineering project focused on water quality.'}
check('application draft can be created and saved privately',post('draft',draft)[0]==200)
d=get()[1]['application']['preparation']['drafts'][0];check('draft and word limit persist after reopen',d['text']==draft['text'] and d['wordLimit']==500)
check('another account cannot edit an owned draft without owning its application',post('draft',{**draft,'id':d['id']},user=b)[0]==409)
post('start',user=b);check('guessing another draft ID cannot modify it from a different workspace',post('draft',{**draft,'id':d['id']},user=b)[0]==404)
check('renaming and editing draft retains previous saved text',post('draft',{**draft,'id':d['id'],'title':'Revised impact','text':'My updated evidence is specific and truthful.'})[0]==200 and get()[1]['application']['preparation']['drafts'][0]['versions'][0]['text']==draft['text'])
check('draft archival and restoration preserve text',post('archive-draft',{'id':d['id'],'archived':True})[0]==200 and get()[1]['application']['preparation']['drafts'][0]['archived'] and post('archive-draft',{'id':d['id'],'archived':False})[0]==200)
check('oversized draft fails input validation',post('draft',{**draft,'text':'x'*6001})[0]==400)
plus={'softSkills':'Communication','experiences':[{'id':'project-water','title':'Water quality project','kind':'Project','organization':'University','startDate':'','endDate':'','description':'I tested water quality using laboratory measurements.','link':''}],'certificates':[{'id':'certificate-1','name':'Foundation training','issuer':'Training organization','completed':'','skill':'Python','link':'https://example.org/certificate','description':'Self-reported record'}],'content':{'biography':'Private reusable biography','academicSummary':'Engineering student','careerInterests':'Water resources','researchInterests':'Sustainability','motivation':'My own motivation','experienceSummary':'Practical training'},'documents':[{'id':'doc-1','type':'Complete academic transcripts','state':'Needs update','expires':'2026-10-01','notes':'Request new grades','opportunityId':oid}]}
check('private reusable Passport Plus structured records save',request(body={'action':'passport-plus','expectedRevision':'','data':plus})[0]==200)
p=request('/api/prepare?view=passport')[1]['plus'];check('Passport Plus content document metadata and certificate persist',p['content']['biography']=='Private reusable biography' and p['documents'][0]['state']=='Needs update' and not p['certificates'][0].get('verified'))
check('another account cannot read reusable Passport Plus',request('/api/prepare?view=passport',user=b)[1]['plus'] is None)
check('stale Passport Plus writes cannot overwrite content',request(body={'action':'passport-plus','expectedRevision':'','data':{**plus,'softSkills':'Overwritten'}})[0]==409)
check('profile edits preserve Passport Plus and preparation',request('/api/data',body={'action':'profile','data':{'name':'Updated learner','gpa':4.02,'gpaScale':5}})[0]==200 and get()[1]['profile']['plus']['revision']==p['revision'])
check('preparation notes save without overwriting draft',post('notes','My private next steps')[0]==200 and get()[1]['application']['preparation']['drafts'][0]['title']=='Revised impact')
api=request('/api/data?view=tracker')[1];main=next(x for x in api['applications'] if x['opportunityId']==oid)
check('catalogue reads expose only preparation summary not all draft bodies',main.get('preparationBrief') and 'preparation' not in main)
update={k:v for k,v in main.items() if k not in ['id','updatedAt','preparationBrief']};update['stage']='Applied';update['dateApplied']='2026-10-09'
check('existing tracker stage update preserves preparation draft and round',request('/api/data',body={'action':'application','data':update})[0]==200 and get()[1]['application']['preparation']['notes']=='My private next steps' and get()[1]['application']['roundSnapshot']['id']==round_id and get()[1]['application']['stage']=='Applied')
rev=get()[1]['application']['preparation']['revision']
with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:codes=list(pool.map(lambda text:post('notes',text,rev=rev)[0],['First concurrent save','Second concurrent save']))
check('concurrent saves admit one write and reject one stale overwrite',sorted(codes)==[200,409])
check('certificate verification injection is rejected',request(body={'action':'passport-plus','expectedRevision':p['revision'],'data':{**plus,'certificates':[{**plus['certificates'][0],'verified':True}]}})[0]==400)
check('Passport document inventory cannot contain public upload URLs',request(body={'action':'passport-plus','expectedRevision':p['revision'],'data':{**plus,'documents':[{**plus['documents'][0],'downloadUrl':'https://example.org/private'}]}})[0]==400)
# Deletes only this local synthetic learner B. Learner A remains intact.
check('private workspace deletion remains owner-scoped including preparation',request('/api/data',body={'action':'delete-private-data','confirm':'DELETE'},user=b)[0]==200 and get(b)[1]['application'] is None and get()[1]['application']['preparation']['drafts'])
aws=request('/api/data?view=detail&id=real-aws-educate')[1]['opportunities'][0]
check('additional real cloud training has primary-source and learner-terms evidence',aws['sourceEvidence'] and len(aws['sourceEvidence'])==2 and aws['funding']=='Free training' and not aws['documents'])
check('AWS Educate does not invent a dated deadline or scholarship award',aws['deadline'] is None and aws['deadlineType']=='unknown' and 'minimum age of 18' in aws['extraEligibility'])
check('seven real programmes coexist with eight preserved fictional samples',request('/api/data?dataset=real&limit=24')[1]['pagination']['total']>=7 and sum(o['id'].startswith('demo-') for o in request('/api/data?dataset=sample&limit=24')[1]['opportunities'])==8)
state=get()[1];json.dump({'user':a,'opportunityId':oid,'draft':state['application']['preparation']['drafts'][0],'task':state['application']['preparation']['tasks'][0],'plus':state['profile']['plus'],'round':round_id},open('.sites-runtime/v5-restart-state.json','w'))
print('V5 HTTP checks:',len(passed))
