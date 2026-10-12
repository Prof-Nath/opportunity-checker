"""Execute HTTP checks against the built Worker, restart it, and verify durable state."""
import subprocess,os,signal,time,urllib.request,json,sqlite3,glob,uuid,hashlib
command=['node','--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','dev','--config','dist/server/wrangler.json','--local','--persist-to','.wrangler/state','--ip','127.0.0.1','--port','8788','--inspector-port','0','--var','ADMIN_EMAILS:admin-test@sites.test','--var','ALERT_SERVICE_SIGNING_KEY:local-only-v45-synthetic-signing-key-123456789']
def start():
    log=open('.sites-runtime/restart-server.log','a')
    process=subprocess.Popen(command,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
    for _ in range(50):
        try:urllib.request.urlopen('http://127.0.0.1:8788/api/data',timeout=2);return process
        except Exception:time.sleep(.3)
    stop(process);raise RuntimeError('Local worker failed to start')
def stop(process):
    # Workerd persists local D1 changes asynchronously; let recent responses
    # settle before terminating the whole process group for restart assertions.
    time.sleep(1)
    os.killpg(process.pid,signal.SIGTERM)
    try:process.wait(timeout=10)
    except subprocess.TimeoutExpired:os.killpg(process.pid,signal.SIGKILL)
    time.sleep(.3)
# Seed expired operational rows locally; prove cleanup never expires private records.
paths=[p for p in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not p.endswith('metadata.sqlite')]
assert len(paths)==1,'Expected one local application database'
retention_id='retention-'+str(uuid.uuid4())
c=sqlite3.connect(paths[0]);
# Isolate shared local-only request budgets between repeated suites, not production or user records.
for principal,scope in [('alert-service','admin'),('service-auth:shared','read'),('public:shared','read')]:
    c.execute('DELETE FROM rate_limits WHERE key LIKE ?',(scope+':'+hashlib.sha256(principal.encode()).hexdigest()+':%',))
c.execute("UPDATE profiles SET data='{}' WHERE user_id LIKE '000-v4-corrupt-%' AND data='{broken'");old='2000-01-01T00:00:00.000Z'
c.execute("UPDATE opportunities SET published=0,data=json_set(data,'$.published',json('false'),'$.workflow','Archived'),workflow='Archived' WHERE id LIKE 'local-source-test-%' OR id LIKE 'v45-round-%'")
c.execute('INSERT INTO profiles (user_id,data,updated_at) VALUES (?,?,?)',(retention_id,'{}',old))
c.execute('INSERT INTO notifications (id,user_id,dedupe_key,type,title,message,created_at) VALUES (?,?,?,?,?,?,?)',(retention_id,retention_id,retention_id,'test','Development only','Retention test',old))
c.execute('INSERT INTO notification_keys (user_id,key,created_at) VALUES (?,?,?)',(retention_id,retention_id,old))
c.execute('INSERT INTO audits (id,actor,action,target,created_at) VALUES (?,?,?,?,?)',(retention_id,retention_id,'test',retention_id,old))
c.execute('INSERT INTO imports (id,actor,accepted,rejected,errors,created_at) VALUES (?,?,0,0,?,?)',(retention_id,retention_id,'[]',old))
c.execute('INSERT INTO rate_limits (key,count,expires_at) VALUES (?,1,0)',(retention_id,))
c.execute("DELETE FROM metadata WHERE key LIKE 'maintenance:%'");c.commit();c.close()
# Scale testing writes directly to SQLite while the local Worker is live.
# Run it separately on a disposable database; the persistence suite must not
# expose private test records to concurrent direct SQLite writes.
p=start()
try:
    subprocess.run(['python3','tests/http-v45.test.py'],check=True)
    subprocess.run(['python3','tests/http-v5.test.py'],check=True)
    subprocess.run(['python3','tests/http-v6.test.py'],check=True)
    subprocess.run(['python3','tests/http-v7.test.py'],check=True)
    subprocess.run(['python3','tests/http-v8.test.py'],check=True)
    subprocess.run(['python3','tests/http-v81.test.py'],check=True)
finally:stop(p)
c=sqlite3.connect(paths[0])
for table,column in [('notifications','id'),('audits','id'),('imports','id'),('rate_limits','key')]:
    assert not c.execute('SELECT 1 FROM '+table+' WHERE '+column+'=?',(retention_id,)).fetchone(),'Expired operational row retained: '+table
assert c.execute('SELECT 1 FROM profiles WHERE user_id=?',(retention_id,)).fetchone(),'Private profile automatically expired'
assert c.execute('SELECT 1 FROM notification_keys WHERE user_id=?',(retention_id,)).fetchone(),'Deduplication tombstone lost'
c.close();print('PASS retention cleanup expires operational rows and retains private profiles and dedupe keys')
p=start()
try:
    state=json.load(open('.sites-runtime/http-test-state.json'))
    req=urllib.request.Request('http://127.0.0.1:8788/api/data',headers={'oai-authenticated-user-id':state['user'][0],'oai-authenticated-user-email':state['user'][1]})
    with urllib.request.urlopen(req,timeout=10) as r:data=json.loads(r.read())
    assert data['profile']==state['profile'],'Profile lost after runtime restart'
    assert data['applications'][0]['notes']==state['notes'],'Notes lost after runtime restart'
    assert data['applications'][0]['stage']=='Preparing','Stage lost after runtime restart'
    assert data['applications'][0]['nextAction']=='Request an updated transcript','Next action lost after restart'
    alert_req=urllib.request.Request('http://127.0.0.1:8788/api/data?view=alerts',headers={'oai-authenticated-user-id':state['user'][0],'oai-authenticated-user-email':state['user'][1]})
    with urllib.request.urlopen(alert_req,timeout=10) as r:alerts=json.loads(r.read())
    assert any(n['id']==state['notificationId'] and n['read_at'] for n in alerts['notifications']),'Notification/read state lost after restart'
    print('PASS rich application workspace and notification/read state persist across a full Worker restart')
    job_req=urllib.request.Request('http://127.0.0.1:8788/api/scheduled-alerts',headers={'oai-authenticated-user-id':'restart-admin','oai-authenticated-user-email':'admin-test@sites.test'})
    with urllib.request.urlopen(job_req,timeout=10) as r:job=json.loads(r.read())
    assert job['job']['status']=='completed','Job checkpoint lost after restart'
    print('PASS daily job completion persists across Worker restart')
    state45=json.load(open('.sites-runtime/v45-restart-state.json'))
    req45=urllib.request.Request('http://127.0.0.1:8788/api/data?view=tracker',headers={'oai-authenticated-user-id':state45['user'][0],'oai-authenticated-user-email':state45['user'][1]})
    with urllib.request.urlopen(req45,timeout=10) as r:workspace45=json.load(r)
    assert next(a for a in workspace45['applications'] if a['opportunityId']==state45['opportunityId'])['roundSnapshot']['id']==state45['roundId'],'Recorded application round lost on restart'
    c=sqlite3.connect(paths[0]);assert c.execute('SELECT 1 FROM metadata WHERE key=?',('service-nonce:'+state45['nonce'],)).fetchone(),'Replay protection lost after restart';c.close()
    print('PASS application round and service replay nonce survive Worker restart')

    state5=json.load(open('.sites-runtime/v5-restart-state.json'))
    req5=urllib.request.Request('http://127.0.0.1:8788/api/prepare?opportunityId='+state5['opportunityId'],headers={'oai-authenticated-user-id':state5['user'][0],'oai-authenticated-user-email':state5['user'][1]})
    with urllib.request.urlopen(req5,timeout=10) as r:workspace5=json.load(r)
    assert workspace5['profile']['plus']==state5['plus'],'Passport Plus lost on restart'
    assert workspace5['application']['preparation']['drafts'][0]==state5['draft'],'Draft/history lost on restart'
    assert workspace5['application']['preparation']['tasks'][0]==state5['task'],'Task lost on restart'
    assert workspace5['application']['roundSnapshot']['id']==state5['round'],'V5 round lost on restart'
    print('PASS Passport Plus, draft/history, readiness/task and application round persist across Worker restart')
    state6=json.load(open('.sites-runtime/v6-restart-state.json'))
    req6=urllib.request.Request('http://127.0.0.1:8788/api/data?view=tracker',headers={'oai-authenticated-user-id':state6['user'][0],'oai-authenticated-user-email':state6['user'][1]})
    with urllib.request.urlopen(req6,timeout=10) as r:workspace6=json.load(r)
    app6=next(a for a in workspace6['applications'] if a['opportunityId']==state6['opportunityId'])
    assert app6['activity']==state6['activity'] and app6['notes']==state6['notes'] and app6['stage']==state6['stage'] and app6['followUpDate']==state6['followUpDate'] and app6['roundSnapshot']['id']==state6['roundId'],'V6 command history or application state lost after restart'
    assert app6['preparationBrief']['overdueTasks'],'V6 preparation due state lost after restart'
    print('PASS V6 stage, private history, follow-up and overdue tasks survive Worker restart')
    print('PASS profile, checklist, application notes and stage persist across a full Worker restart')
finally:stop(p)
