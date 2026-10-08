export type ThemePreference='light'|'dark'|'system';
export function themePreference(value:string|null):ThemePreference{return value==='light'||value==='dark'?value:'system'}
export function resolvedTheme(value:string|null,systemDark:boolean):'light'|'dark'{const preference=themePreference(value);return preference==='system'?(systemDark?'dark':'light'):preference;}
export function watchTheme(root:{dataset:{theme?:string}},media:{matches:boolean;addEventListener:(type:'change',fn:()=>void)=>void;removeEventListener:(type:'change',fn:()=>void)=>void},preference:ThemePreference){const apply=()=>{root.dataset.theme=resolvedTheme(preference,media.matches)};apply();media.addEventListener('change',apply);return()=>media.removeEventListener('change',apply)}
