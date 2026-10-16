"""Focused local Worker check with synthetic identities and disposable local D1."""
import json
import urllib.request
import urllib.error
import uuid

base='http://127.0.0.1:8788/api/data'
uid=uuid.uuid4().hex
a=('linkedin-a-'+uid,'a@sites.test')
b=('linkedin-b-'+uid,'b@sites.test')

def call(user,body=None):
    headers={'oai-authenticated-user-id':user[0],'oai-authenticated-user-email':user[1]}
    if body is not None:
        headers.update({'Origin':'http://127.0.0.1:8788','Content-Type':'application/json'})
    req=urllib.request.Request(base+'?view=passport',data=json.dumps(body).encode() if body is not None else None,headers=headers)
    try:
        with urllib.request.urlopen(req,timeout=20) as response:return response.status,json.load(response)
    except urllib.error.HTTPError as error:return error.code,json.load(error)

url='https://linkedin.com/in/Student-123'
assert call(a,{'action':'profile','data':{'education':'Undergraduate','linkedinUrl':url}})[0]==200
assert call(a)[1]['profile']['linkedinUrl']=='https://www.linkedin.com/in/Student-123/'
assert call(b)[1]['profile'] is None
assert call(a,{'action':'profile','data':{'linkedinUrl':'https://linkedin.com.evil.example/in/Student-123'}})[0]==400
assert call(a,{'action':'profile','data':{'education':'Undergraduate','linkedinUrl':''}})[0]==200
assert call(a)[1]['profile']=={'education':'Undergraduate','linkedinUrl':''}
print('PASS private LinkedIn URL persists, is isolated, rejects spoofed hosts, and can be removed')
