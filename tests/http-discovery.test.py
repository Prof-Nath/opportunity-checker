"""Focused, read-only search regression against a disposable local Worker."""
import json
import urllib.parse
import urllib.request

BASE = 'http://127.0.0.1:8788/api/data?view=discover&dataset=sample&q='

def search(query):
    with urllib.request.urlopen(BASE + urllib.parse.quote(query), timeout=15) as response:
        return json.load(response)['opportunities']

assert any(o['id'] == 'demo-engineering' for o in search('Futures Foundation'))
assert any(o['id'] == 'demo-engineering' for o in search('  foundation   futures  '))
assert not search('Futures nonexistent')
assert not search('Futures %')
print('PASS multiword search matches title/provider terms across order and whitespace; unmatched and wildcard terms remain literal')
