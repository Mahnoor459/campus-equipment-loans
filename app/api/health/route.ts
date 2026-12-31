import {NextRequest,NextResponse} from 'next/server';
import {apiFetch} from '@/lib/api';
import {context} from '@/lib/route-utils';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){
 const ctx=context(req);ctx.log.info({dependency:'API'},'checking API dependency');
 let up=false;
 try{await apiFetch('/api/v1/resources?page=1&limit=1',{cache:'no-store',correlationId:ctx.correlationId});up=true;}catch{up=false;}
 const status=up?200:503;
 ctx.log.info({status,api:up?'up':'down'},'health check completed');
 return NextResponse.json({status:up?'healthy':'unhealthy',uptime:process.uptime(),timestamp:new Date().toISOString(),dependencies:{api:up?'up':'down'}},{status,headers:{'x-correlation-id':ctx.correlationId}});
}
