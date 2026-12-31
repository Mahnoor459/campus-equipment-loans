import {NextRequest,NextResponse} from 'next/server';
import {z} from 'zod';
import {ApiError,apiFetch} from '@/lib/api';
import {context,roleToken,routeFailure} from '@/lib/route-utils';
const schema=z.object({resourceId:z.string().min(1),quantity:z.number().int().positive()});
export async function POST(req:NextRequest){const ctx=context(req);try{const token=await roleToken(req,'student');const input=schema.safeParse(await req.json().catch(()=>null));if(!input.success)throw new ApiError(422,'Choose equipment and enter a positive whole-number quantity.');ctx.log.info({resourceId:input.data.resourceId,quantity:input.data.quantity},'creating loan');const result=await apiFetch('/api/v1/bookings',{method:'POST',token,body:JSON.stringify(input.data),cache:'no-store',correlationId:ctx.correlationId});ctx.log.info({status:201},'loan created');return NextResponse.json(result,{status:201});}catch(error){return routeFailure(error,ctx);}}
