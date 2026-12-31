import {NextRequest,NextResponse} from 'next/server';
import {getBookings} from '@/lib/api';
import {context,roleToken,routeFailure} from '@/lib/route-utils';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){const ctx=context(req);try{const token=await roleToken(req,'student');ctx.log.info('fetching student loans');const data=await getBookings(token,ctx.correlationId);ctx.log.info({count:data.data.length},'loans loaded');return NextResponse.json(data);}catch(error){return routeFailure(error,ctx);}}
