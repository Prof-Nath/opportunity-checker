"""An unconfirmed official SIWES programme stays in the private review queue."""
import urllib.request,json

base='http://127.0.0.1:8788'
learner={'oai-authenticated-user-id':'v81-local-reader','oai-authenticated-user-email':'v81-reader@sites.test'}
owner={'oai-authenticated-user-id':'v81-local-owner','oai-authenticated-user-email':'admin-test@sites.test'}
def get(path,headers):
    with urllib.request.urlopen(urllib.request.Request(base+path,headers=headers),timeout=15) as response:return json.load(response)

id='review-seplat-undergraduate-internship'
for path in ['/api/data?view=discover&dataset=real&limit=24','/api/data?view=discover&dataset=real&status=Accepting%20applications&limit=24','/api/data?view=detail&id='+id]:
    data=get(path,learner)
    assert id not in {o['id'] for o in data['opportunities']},'Unconfirmed SIWES record escaped the review queue'
print('PASS unconfirmed internship excluded from learner discovery, accepting and detail views')
data=get('/api/data?view=admin&reviewState=Awaiting%20verification&limit=24',owner)
o=next(o for o in data['opportunities'] if o['id']==id)
assert o['published'] is False and o['sample'] is False
assert o['deadline'] is None and o['funding']=='Not specified' and not o['nationalities']
assert len(o['sourceEvidence'])==2 and o['reviewState']=='Awaiting verification'
print('PASS Seplat source evidence and unresolved window visible only to owner')
