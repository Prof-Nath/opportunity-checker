/** Request-specific MAC. Secret stays server-side; each nonce is consumed durably by the route. */
export async function verifyJobSignature(request:Request,secret:string|undefined,now=Date.now()){
 if(!secret||secret.length<32)return null;
 const timestamp=request.headers.get('x-opportunity-job-time')||'',nonce=request.headers.get('x-opportunity-job-nonce')||'',signature=request.headers.get('x-opportunity-job-signature')||'',url=new URL(request.url);
 if(!/^\d{10}$/.test(timestamp)||! /^[a-f0-9-]{36}$/i.test(nonce)||! /^[a-f0-9]{64}$/i.test(signature)||url.pathname!=='/api/scheduled-alerts'||url.search||!['GET','POST'].includes(request.method))return null;
 const age=now-Number(timestamp)*1000;if(age>300000||age< -30000)return null;
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 const bytes=new Uint8Array(signature.match(/../g)!.map(v=>parseInt(v,16)));
 const message=`opportunity-alerts-v1\n${request.method}\n${url.pathname}\n${timestamp}\n${nonce}`;
 return await crypto.subtle.verify('HMAC',key,bytes,new TextEncoder().encode(message))?{nonce,expires:now+600000}:null;
}
