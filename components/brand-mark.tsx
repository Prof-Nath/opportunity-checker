import {Compass} from 'lucide-react';
import {brand} from '@/lib/config';
export default function BrandMark(){return <span className="brand-mark">{brand.logo?<img src={brand.logo} alt="" width={24} height={24}/>:<Compass size={23}/>}</span>}
