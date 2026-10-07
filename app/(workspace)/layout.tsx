import {getChatGPTUser} from '../chatgpt-auth';
import Workspace from '@/components/workspace';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:React.ReactNode}){const user=await getChatGPTUser();return <Workspace signedIn={!!user} name={user?.fullName||'Your workspace'}>{children}</Workspace>}
