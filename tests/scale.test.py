"""Local-only 1,000-record catalogue exercise; removed in finally, never production content."""
import json,sqlite3,glob,time,uuid,urllib.request,urllib.parse
path=[p for p in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not p.endswith('metadata.sqlite')][0];prefix='scale-'+str(uuid.uuid4());provider='Local synthetic scale '+prefix
c=sqlite3.connect(path);template=json.loads(c.execute("SELECT data FROM opportunities WHERE id='demo-engineering'").fetchone()[0]);rows=[]
for i in range(1000):
    o={**template,'id':prefix+'-'+str(i),'title':f'Local synthetic opportunity {i:04d}','provider':provider,'deadline':None,'deadlineType':'rolling','eligibilityComplete':False,'published':True,'workflow':'Published'}
    rows.append((o['id'],json.dumps(o),1,o['addedAt'],o['category'],o['location'],o['mode'],o['funding'],(o['title']+' '+provider).lower(),None,1,'Published'))
c.executemany('INSERT INTO opportunities(id,data,published,updated_at,category,location,mode,funding,search,deadline,sample,workflow,indexed) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1)',rows);c.commit();c.close()
def get(**params):
    q=urllib.parse.urlencode({'dataset':'sample','provider':provider,**params});start=time.perf_counter();req=urllib.request.Request('http://127.0.0.1:8788/api/data?'+q,headers={'oai-authenticated-user-id':prefix,'oai-authenticated-user-email':'scale@sites.test'})
    with urllib.request.urlopen(req,timeout=30) as r:data=json.load(r)
    return data,round((time.perf_counter()-start)*1000,2)
try:
    a,t1=get(page=1,limit=24,sort='newest');b,t2=get(page=2,limit=24,sort='newest');assert a['pagination']['total']==1000 and len(a['opportunities'])==24;assert not set(o['id'] for o in a['opportunities'])&set(o['id'] for o in b['opportunities'])
    search,t3=get(q='Local synthetic opportunity 0940');assert len(search['opportunities'])==1
    filtered,t4=get(match='Not eligible');assert not filtered['opportunities'] and filtered['pagination']['bounded'] and filtered['pagination']['total'] is None
    print('PASS local 1000-record pagination, exact search, stable pages and bounded matching')
    print(json.dumps({'environment':'local built Worker, warm development database','records':1000,'page1Ms':t1,'page2Ms':t2,'searchMs':t3,'boundedMatchScanMs':t4}))
    json.dump({'records':1000,'page1Ms':t1,'page2Ms':t2,'searchMs':t3,'boundedMatchScanMs':t4},open('.sites-runtime/v45-scale.json','w'))
finally:
    c=sqlite3.connect(path);c.execute('DELETE FROM opportunities WHERE id LIKE ?',(prefix+'-%',));c.commit();c.close()
