import {brand} from '@/lib/config';
export function GET(request:Request){return Response.redirect(new URL(brand.favicon,request.url),307)}
