'use client';
import {useEffect,useState} from 'react';
import {SunMoon} from 'lucide-react';
import {themePreference,watchTheme} from '@/lib/theme';
import type {ThemePreference} from '@/lib/theme';
export default function ThemeControl(){const [theme,setTheme]=useState<ThemePreference>('system');useEffect(()=>{queueMicrotask(()=>{try{setTheme(themePreference(localStorage.getItem('theme')))}catch{}})},[]);useEffect(()=>watchTheme(document.documentElement,matchMedia('(prefers-color-scheme: dark)'),theme),[theme]);return <label className="theme-label"><SunMoon size={18} aria-hidden="true"/><span className="sr-only">Color theme</span><select value={theme} onChange={e=>{const next=themePreference(e.target.value);try{localStorage.setItem('theme',next)}catch{}setTheme(next)}}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>}
