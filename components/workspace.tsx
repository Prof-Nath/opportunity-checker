'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect} from 'react';
import {Compass,LayoutDashboard,Bookmark,Columns3,Contact,Bell,Menu,X,Sun,Moon} from 'lucide-react';
import {brand} from '@/lib/config';
import BrandMark from './brand-mark';
export default function Workspace({children,signedIn,name}:{children:React.ReactNode;signedIn:boolean;name:string}){
 const path=usePathname();const [open,setOpen]=useState(false);const [theme,setTheme]=useState('system');
 useEffect(()=>{const t=localStorage.getItem('theme')||'system';setTheme(t);const mq=matchMedia('(prefers-color-scheme: dark)');const apply=()=>document.documentElement.dataset.theme=t==='system'?(mq.matches?'dark':'light'):t;apply();mq.addEventListener('change',apply);return()=>mq.removeEventListener('change',apply)},[theme]);
 const nav=[['/home','Home',LayoutDashboard],['/discover','Discover',Compass],['/saved','Saved',Bookmark],['/tracker','Applications',Columns3],['/passport','My passport',Contact],['/alerts','Alerts',Bell]] as const;
 return <div className="workspace"><aside className={`sidebar ${open?'open':''}`}><Link href="/" className="brand"><BrandMark/><span>{brand.name}<small>BY {brand.parent.toUpperCase()}</small></span></Link><button className="mobile-close icon-button" aria-label="Close navigation" onClick={()=>setOpen(false)}><X/></button><div className="sidebar-label">YOUR WORKSPACE</div><nav>{nav.map(([url,label,Icon])=><Link key={url} href={url} onClick={()=>setOpen(false)} className={path===url?'active':''}><Icon size={20}/>{label}</Link>)}</nav><div className="sidebar-bottom"><div className="sidebar-note"><ShieldIcon/><strong>A clear next step.</strong><p>Your opportunities, documents and progress belong together.</p></div><label className="theme-label"><Sun size={16}/><select aria-label="Color theme" value={theme} onChange={e=>{localStorage.setItem('theme',e.target.value);setTheme(e.target.value)}}><option value="system">System theme</option><option value="light">Light theme</option><option value="dark">Dark theme</option></select><Moon size={14}/></label><div className="account"><span className="avatar">{signedIn?name.charAt(0).toUpperCase():'G'}</span><div><strong>{signedIn?name:'Guest explorer'}</strong><a target="_top" href={signedIn?'/signout-with-chatgpt?return_to=%2F':'/signin-with-chatgpt?return_to=%2Fonboarding'}>{signedIn?'Sign out':'Sign in with ChatGPT'}</a></div></div></div></aside>
 {open&&<button className="nav-backdrop" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}
 <div className="workspace-main"><header className="workspace-header"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={()=>setOpen(true)}><Menu/></button><span className="breadcrumb">Your next chapter <span>/ {path.split('/')[1]==='opportunities'?'Opportunity':path.split('/')[1]?.replace('passport','My passport')}</span></span><span className="header-meta">A product of <strong>{brand.parent}</strong></span></header>{children}</div></div>
}
function ShieldIcon(){return <Compass size={23}/>}
