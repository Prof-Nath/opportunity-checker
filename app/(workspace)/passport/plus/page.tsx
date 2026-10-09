import {requireChatGPTUser} from '../../../chatgpt-auth';
import PassportPlusEditor from '@/components/passport-plus';
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/passport/plus');return <PassportPlusEditor/>}
