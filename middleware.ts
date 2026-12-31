import {NextRequest,NextResponse} from 'next/server';
import {getToken} from 'next-auth/jwt';
import {requestLogger} from './lib/logger';
export async function middleware(req:NextRequest){
 const supplied=req.headers.get('x-correlation-id');
 const correlationId=supplied&&/^[\w.:-]{1,128}$/.test(supplied)?supplied:crypto.randomUUID();
 const headers=new Headers(req.headers);headers.set('x-correlation-id',correlationId);
 const log=requestLogger(correlationId);
 log.info({method:req.method,path:req.nextUrl.pathname},'request received');
 const path=req.nextUrl.pathname;
 const origin=process.env.NEXTAUTH_URL??req.nextUrl.origin;
 let response:NextResponse;
 if(path.startsWith('/dashboard')||path.startsWith('/staff')){
  const token=await getToken({req,secret:process.env.NEXTAUTH_SECRET});
  if(!token){const login=new URL('/login',origin);login.searchParams.set('callbackUrl',path+req.nextUrl.search);response=NextResponse.redirect(login);}
  else if(path.startsWith('/staff')&&token.role!=='staff')response=NextResponse.redirect(new URL('/dashboard?denied=staff',origin));
  else if(path.startsWith('/dashboard')&&token.role!=='student')response=NextResponse.redirect(new URL('/staff',origin));
  else response=NextResponse.next({request:{headers}});
 }else response=NextResponse.next({request:{headers}});
 response.headers.set('x-correlation-id',correlationId);
 log.info({status:response.status,path},'middleware completed');
 return response;
}
export const config={runtime:'nodejs',matcher:['/((?!_next/static|_next/image|favicon.ico).*)']};
