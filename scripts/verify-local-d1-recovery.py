"""Prove a disposable local D1 SQLite snapshot can be restored in isolation.

This never targets a hosted database and is not a hosted D1 recovery gate.
"""
import glob, json, os, sqlite3, tempfile, uuid

paths=[p for p in glob.glob('.wrangler/state/v3/d1/**/*.sqlite',recursive=True) if not p.endswith('metadata.sqlite')]
if len(paths)!=1:raise RuntimeError('Expected exactly one disposable local D1 database')
marker='synthetic-recovery-'+str(uuid.uuid4())
source=sqlite3.connect(paths[0])
try:
    source.execute('INSERT INTO profiles(user_id,data,updated_at) VALUES(?,?,?)',(marker,json.dumps({'name':'Synthetic recovery applicant'}),'2026-10-19T00:00:00Z'))
    source.commit()
    with tempfile.TemporaryDirectory(prefix='oc-recovery-') as folder:
        snapshot_path=os.path.join(folder,'snapshot.sqlite')
        restored_path=os.path.join(folder,'restored.sqlite')
        snapshot=sqlite3.connect(snapshot_path)
        source.backup(snapshot)
        snapshot.close()
        snapshot=sqlite3.connect(snapshot_path)
        restored=sqlite3.connect(restored_path)
        snapshot.backup(restored)
        tables=[r[0] for r in snapshot.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")]
        assert len(tables)>=13
        assert snapshot.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
        assert restored.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
        assert all(snapshot.execute('SELECT count(*) FROM "'+t+'"').fetchone()==restored.execute('SELECT count(*) FROM "'+t+'"').fetchone() for t in tables)
        assert restored.execute('SELECT data FROM profiles WHERE user_id=?',(marker,)).fetchone()==(json.dumps({'name':'Synthetic recovery applicant'}),)
        print(f'PASS disposable local snapshot and isolated restore: {len(tables)} tables, equal row counts, integrity OK, private synthetic record recovered')
        snapshot.close();restored.close()
finally:
    source.execute('DELETE FROM profiles WHERE user_id=?',(marker,))
    source.commit();source.close()
