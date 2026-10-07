import Landing from '@/components/landing';
import {getChatGPTUser} from './chatgpt-auth';
export const dynamic='force-dynamic';
export default async function Page(){const user=await getChatGPTUser();return <Landing signedIn={!!user}/>}
