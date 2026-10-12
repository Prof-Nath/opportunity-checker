import {brand} from '@/lib/config';
// Tiny local SVG marks need no raster optimization or image service.
/* eslint-disable @next/next/no-img-element */
export default function BrandMark(){return <span className="brand-mark"><img className="logo-light" src={brand.logo} alt="" width={40} height={40}/><img className="logo-dark" src={brand.logoDark} alt="" width={40} height={40}/></span>}
