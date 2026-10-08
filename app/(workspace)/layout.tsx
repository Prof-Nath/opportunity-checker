import {getChatGPTUser} from '../chatgpt-auth';
import Workspace from '@/components/workspace';
import {adminFor} from '@/lib/store';
export const dynamic='force-dynamic';
export default async function Layout({children}:{children:React.ReactNode}){const user=await getChatGPTUser();return <Workspace signedIn={!!user} admin={user?adminFor(user.email):false} name={user?.fullName||'Your workspace'}>{children}</Workspace>}
