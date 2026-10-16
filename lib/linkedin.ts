/** A user-entered public profile address, not proof of LinkedIn ownership. */
export function normalizeLinkedInProfileUrl(input:string):string|null{
 const value=input.trim();if(!value||value.length>300)return null;
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'||!['linkedin.com','www.linkedin.com'].includes(u.hostname.toLowerCase())||u.port||u.username||u.password||u.search||u.hash)return null;
  const match=/^\/in\/([a-zA-Z0-9-]{3,100})\/?$/.exec(u.pathname);
  return match?`https://www.linkedin.com/in/${match[1]}/`:null;
 }catch{return null}
}
