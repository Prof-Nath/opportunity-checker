import type {Metadata} from 'next';
import type {CSSProperties} from 'react';
import {brand} from '@/lib/config';
import './globals.css';
export const metadata:Metadata={title:{default:brand.name,template:`%s · ${brand.name}`},description:brand.description,icons:{icon:brand.favicon},openGraph:{title:brand.name,description:brand.description,type:'website'},twitter:{card:'summary',title:brand.name,description:brand.description}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body style={{'--brand-primary':brand.colors.primary,'--brand-ink':brand.colors.ink,'--brand-accent':brand.colors.accent} as CSSProperties}><script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch{}`}}/>{children}</body></html>}
