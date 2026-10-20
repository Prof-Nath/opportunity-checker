import {Screen} from '@/components/product';
import type {Data} from '@/components/product';
import {GET} from '@/app/api/data/route';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;
 let initialData:Data|undefined;
 try{const response=await GET(new Request('https://opportunity-checker.local/api/data?view=detail&id='+encodeURIComponent(id)));if(response.ok)initialData=await response.json() as Data;}catch{}
 return <Screen view="detail" id={id} initialData={initialData}/>;
}
