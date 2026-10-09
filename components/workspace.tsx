'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {Compass,LayoutDashboard,Bookmark,Columns3,Contact,Bell,Menu,ShieldCheck,Settings2} from 'lucide-react';
import {brand} from '@/lib/config';
import BrandMark from './brand-mark';
import ThemeControl from './theme-control';
import {Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription} from './ui/sheet';
export default function Workspace({children,signedIn,name,admin=false}:{children:React.ReactNode;signedIn:boolean;name:string;admin?:boolean}){
 const path=usePathname();const [open,setOpen]=useState(false);
 const nav=[['/home','Home',LayoutDashboard],['/discover','Discover',Compass],['/saved','Saved',Bookmark],['/tracker','Applications',Columns3],['/passport','Passport',Contact],['/alerts','Alerts',Bell],...(admin?[['/admin','Owner workspace',Settings2] as const]:[])] as const;
 const navigation=<nav aria-label="Main navigation">{nav.map(([url,label,Icon])=><Link key={url} href={url} aria-current={path===url?'page':undefined} onClick={()=>setOpen(false)} className={path===url?'active':''}><Icon size={20} aria-hidden="true"/>{label}</Link>)}</nav>;
 const account=<div className="account"><span className="avatar" aria-hidden="true">{signedIn?name.charAt(0).toUpperCase():'G'}</span><div><strong>{signedIn?name:'Guest explorer'}</strong><a target="_top" href={signedIn?'/signout-with-chatgpt?return_to=%2F':'/signin-with-chatgpt?return_to=%2Fonboarding'}>{signedIn?'Sign out':'Sign in with ChatGPT'}</a></div></div>;
 const logo=<Link href="/" className="brand"><BrandMark/><span>{brand.name}<small>YOUR OPPORTUNITY WORKSPACE</small></span></Link>;
 return <div className="workspace"><a href="#main-content" className="skip-link">Skip to content</a><aside className="sidebar">{logo}<div className="sidebar-label">MAKE YOUR NEXT MOVE</div>{navigation}<div className="sidebar-bottom"><div className="sidebar-note"><ShieldCheck size={23}/><strong>Clarity before commitment.</strong><p>Check the source. Understand your fit. Own your next step.</p></div><ThemeControl/>{account}</div></aside>
 <div className="workspace-main"><header className="workspace-header"><Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><button className="mobile-menu icon-button" aria-label="Open navigation"><Menu/></button></SheetTrigger><SheetContent side="left" className="navigation-sheet"><SheetTitle className="sr-only">Workspace navigation</SheetTitle><SheetDescription className="sr-only">Explore your opportunities and private workspace.</SheetDescription>{logo}{navigation}<div className="sidebar-bottom"><ThemeControl/>{account}</div></SheetContent></Sheet><span className="breadcrumb">Workspace <span>/ {nav.find(([url])=>url===path)?.[1]||(path.endsWith('/prepare')?'Prepare application':path.startsWith('/passport')?'Passport Plus':path.startsWith('/opportunities')?'Opportunity details':'Onboarding')}</span></span><div className="header-actions"><span className="private-context"><ShieldCheck size={15}/> {signedIn?'Private workspace':'Explore the catalogue'}</span><Link className="icon-button" href="/alerts" aria-label="Open notifications"><Bell size={20}/></Link></div></header>{children}<footer className="workspace-footer">Your progress, your next chapter.<span>A product of {brand.parent}</span></footer></div>
 <nav className="mobile-bottom-nav" aria-label="Quick navigation">{nav.slice(0,5).map(([url,label,Icon])=><Link key={url} href={url} aria-current={path===url?'page':undefined} className={path===url?'active':''}><Icon size={19}/><span>{label}</span></Link>)}</nav></div>
}
