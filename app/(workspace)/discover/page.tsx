import {Screen} from '@/components/product';
import type {Data} from '@/components/product';
import {GET} from '@/app/api/data/route';
export const dynamic='force-dynamic';
export default async function Page(){
 let initialData:Data|undefined;
 try{const response=await GET(new Request('https://opportunity-checker.local/api/data?view=discover'));if(response.ok)initialData=await response.json() as Data;}catch{}
 return <Screen view="discover" initialData={initialData}/>;
}
