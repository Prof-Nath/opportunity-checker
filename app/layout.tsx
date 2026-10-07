import type {Metadata} from 'next';
import type {CSSProperties} from 'react';
import {brand} from '@/lib/config';
import './globals.css';
export const metadata:Metadata={title:{default:brand.name,template:`%s · ${brand.name}`},description:brand.description,icons:{icon:brand.favicon}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body style={{'--brand-primary':brand.colors.primary,'--brand-ink':brand.colors.ink,'--brand-accent':brand.colors.accent} as CSSProperties}>{children}</body></html>}
