"""Read-only V7 catalogue and trust checks against the built local Worker."""
import json,urllib.request,urllib.error
base='http://127.0.0.1:8788'
learner={'oai-authenticated-user-id':'v7-local-reader','oai-authenticated-user-email':'v7-reader@sites.test'}
owner={'oai-authenticated-user-id':'v7-local-owner','oai-authenticated-user-email':'admin-test@sites.test'}
def get(path,headers=learner):
 try:
  with urllib.request.urlopen(urllib.request.Request(base+path,headers=headers),timeout=15) as r:return r.status,json.load(r)
 except urllib.error.HTTPError as e:return e.code,json.load(e)
def check(name,ok):
 assert ok,name
 print('PASS',name)
status,real=get('/api/data?view=discover&dataset=real&limit=24')
ids={o['id'] for o in real['opportunities']}
check('real catalogue includes source-reviewed training and historical scholarship',status==200 and real['pagination']['total']>=10 and {'real-seplat-ug-scholarship-2026','real-cisco-intro-cybersecurity','real-cisco-python-essentials-1'}<=ids)
check('unverified cohort excluded from learner catalogue', 'review-3mtt-deeptech-ready' not in ids)
check('learner cannot open unpublished cohort',get('/api/data?view=detail&id=review-3mtt-deeptech-ready')[1]['opportunities']==[])
owner_status,queue=get('/api/data?view=admin&limit=24&reviewState=Awaiting%20verification',owner)
check('owner sees unpublished review candidate',owner_status==200 and any(o['id']=='review-3mtt-deeptech-ready' and not o['published'] for o in queue['opportunities']))
_,demo=get('/api/data?view=discover&dataset=sample&limit=24')
check('eight fictional examples remain labeled and separate',demo['pagination']['total']==8 and all(o['sample'] for o in demo['opportunities']))
_,detail=get('/api/data?view=detail&id=real-seplat-ug-scholarship-2026')
o=detail['opportunities'][0]
check('historical round has source evidence, no stale apply link and date-only cutoff',o['deadlineDate']=='2026-03-13' and not o['applyUrl'] and o['rounds'][0]['availability']=='Historical' and len(o['sourceEvidence'])==2)
