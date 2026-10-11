"""V8 catalogue boundaries against the local built Worker."""
import json,urllib.request,urllib.error
base='http://127.0.0.1:8788'
learner={'oai-authenticated-user-id':'v8-local-reader','oai-authenticated-user-email':'v8-reader@sites.test'}
owner={'oai-authenticated-user-id':'v8-local-owner','oai-authenticated-user-email':'admin-test@sites.test'}
def get(path,headers=learner):
 try:
  with urllib.request.urlopen(urllib.request.Request(base+path,headers=headers),timeout=15) as r:return r.status,json.load(r)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
def check(name,ok):
 assert ok,name
 print('PASS',name)

status,real=get('/api/data?view=discover&dataset=real&limit=24')
ids={o['id'] for o in real['opportunities']}
check('V8 historical MTN is source reviewed and public',status==200 and 'real-mtn-stem-scholarship-2026' in ids and real['pagination']['total']>=11)
check('Microsoft vacancy review stays unpublished','review-microsoft-nigeria-university-interns' not in ids)
_,historical=get('/api/data?view=discover&dataset=real&status=Historical%20round&limit=24')
check('historical filter includes old MTN round',any(o['id']=='real-mtn-stem-scholarship-2026' for o in historical['opportunities']))
_,open_now=get('/api/data?view=discover&dataset=real&status=Open&limit=24')
check('historical MTN never appears as currently open',all(o['id']!='real-mtn-stem-scholarship-2026' for o in open_now['opportunities']))
_,accepting=get('/api/data?view=discover&dataset=real&status=Accepting%20applications&limit=24')
check('accepting shortcut includes open, closing and rolling only',all(o['id']!='real-mtn-stem-scholarship-2026' for o in accepting['opportunities']) and len(accepting['opportunities'])>=len(open_now['opportunities']))
_,detail=get('/api/data?view=detail&id=real-mtn-stem-scholarship-2026')
o=detail['opportunities'][0]
check('closed official form has no live apply action or invented deadline',not o['applyUrl'] and not o['deadline'] and not o['deadlineDate'] and len(o['sourceEvidence'])==2)
check('unpublished Microsoft cannot be opened by learner',get('/api/data?view=detail&id=review-microsoft-nigeria-university-interns')[1]['opportunities']==[])
_,review=get('/api/data?view=admin&limit=24&reviewState=Awaiting%20verification',owner)
check('Microsoft programme remains visible to owner',any(o['id']=='review-microsoft-nigeria-university-interns' and not o['published'] for o in review['opportunities']))
_,samples=get('/api/data?view=discover&dataset=sample&limit=24')
check('eight fictional samples remain separate',samples['pagination']['total']==8)
