import {requireChatGPTUser} from '../../../../chatgpt-auth';
import PreparationWorkspace from '@/components/preparation-workspace';
export const dynamic='force-dynamic';
async function Protected({id}:{id:string}){await requireChatGPTUser(`/opportunities/${id}/prepare`);return <PreparationWorkspace id={id}/>}
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;return <Protected id={id}/>}
