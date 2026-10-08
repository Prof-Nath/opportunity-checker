"""Operational read/write verification. Input credential stays only in memory/stdin."""
import sys,json,urllib.request,termios
if sys.stdin.isatty():
    state=termios.tcgetattr(sys.stdin.fileno());state[3]&=~termios.ECHO;termios.tcsetattr(sys.stdin.fileno(),termios.TCSANOW,state)
print('Ready for hidden service verification JSON',flush=True)
p=json.loads(sys.stdin.readline());base=p['url'].rstrip('/');token=p['token']
assert base.startswith('https://') and base.endswith('.chatgpt.site')
headers={'OAI-Sites-Authorization':'Bearer '+token}
def call(path,method='GET'):
    req=urllib.request.Request(base+path,headers=headers,method=method)
    with urllib.request.urlopen(req,timeout=30) as r:return json.load(r)
if p.get('mode')=='read':
    data=call('/api/data?dataset=real&limit=24');print(json.dumps({'realIds':[o['id'] for o in data.get('opportunities',[]) if o['id'].startswith('real-')],'profilePresent':bool(data.get('profile'))}))
else:
    result=None
    for _ in range(100):
        result=call('/api/scheduled-alerts','POST')['job']
        if not result['hasMore']:break
        if result['status'] in ['failed','busy']:break
    readback=call('/api/scheduled-alerts')['job'];assert readback==result
    print(json.dumps({'write':result,'readbackMatches':True}))
