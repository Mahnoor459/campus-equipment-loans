import {NextRequest,NextResponse} from 'next/server';
import {apiFetch} from '@/lib/api';
import {context,roleToken,routeFailure} from '@/lib/route-utils';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){const ctx=context(req);try{const token=await roleToken(req,'staff');ctx.log.info('fetching staff loan register');const data=await apiFetch('/api/v1/bookings',{cache:'no-store',token,correlationId:ctx.correlationId});ctx.log.info('staff loan register loaded');return NextResponse.json(data);}catch(error){return routeFailure(error,ctx);}}
