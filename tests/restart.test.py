"""Execute HTTP checks against the built Worker, restart it, and verify durable state."""
import subprocess,os,signal,time,urllib.request,json
command=['node','--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','dev','--config','dist/server/wrangler.json','--local','--persist-to','.wrangler/state','--ip','127.0.0.1','--port','8788','--inspector-port','0','--var','ADMIN_EMAILS:admin-test@sites.test']
def start():
    log=open('.sites-runtime/restart-server.log','a')
    process=subprocess.Popen(command,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
    for _ in range(50):
        try:urllib.request.urlopen('http://127.0.0.1:8788/api/data',timeout=2);return process
        except Exception:time.sleep(.3)
    stop(process);raise RuntimeError('Local worker failed to start')
def stop(process):
    os.killpg(process.pid,signal.SIGTERM)
    try:process.wait(timeout=10)
    except subprocess.TimeoutExpired:os.killpg(process.pid,signal.SIGKILL)
p=start()
try:subprocess.run(['python3','tests/http.test.py'],check=True)
finally:stop(p)
p=start()
try:
    state=json.load(open('.sites-runtime/http-test-state.json'))
    req=urllib.request.Request('http://127.0.0.1:8788/api/data',headers={'oai-authenticated-user-id':state['user'][0],'oai-authenticated-user-email':state['user'][1]})
    with urllib.request.urlopen(req,timeout=10) as r:data=json.loads(r.read())
    assert data['profile']==state['profile'],'Profile lost after runtime restart'
    assert data['applications'][0]['notes']==state['notes'],'Notes lost after runtime restart'
    assert data['applications'][0]['stage']=='Applied','Stage lost after runtime restart'
    print('PASS profile, checklist, application notes and stage persist across a full Worker restart')
finally:stop(p)
