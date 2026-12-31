import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {ApiError,apiFetch} from '@/lib/api';
import {context,roleToken,routeFailure} from '@/lib/route-utils';
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){const ctx=context(req);try{const token=await roleToken(req,'staff');const {id}=await params;const input=z.object({status:z.enum(['approved','rejected','returned'])}).safeParse(await req.json().catch(()=>null));if(!input.success)throw new ApiError(422,'Invalid status.');ctx.log.info({id,status:input.data.status},'updating loan status');const result=await apiFetch(`/api/v1/bookings/${encodeURIComponent(id)}/status`,{method:'PATCH',token,body:JSON.stringify(input.data),cache:'no-store',correlationId:ctx.correlationId});ctx.log.info('loan status updated');return NextResponse.json(result);}catch(error){return routeFailure(error,ctx);}}
