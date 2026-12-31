import {getToken} from 'next-auth/jwt';
import {NextRequest,NextResponse} from 'next/server';
import {ApiError} from './api';
import {requestLogger} from './logger';
export function context(req:NextRequest){const correlationId=req.headers.get('x-correlation-id')??crypto.randomUUID();return {correlationId,log:requestLogger(correlationId)};}
export async function roleToken(req:NextRequest,role:'student'|'staff'){const token=await getToken({req,secret:process.env.NEXTAUTH_SECRET});if(!token?.accessToken)throw new ApiError(401,'Please sign in.');if(token.role!==role)throw new ApiError(403,'You do not have permission.');return token.accessToken;}
export function routeFailure(error:unknown,ctx:ReturnType<typeof context>){const status=error instanceof ApiError?error.status:500;const message=error instanceof ApiError?error.message:'An unexpected error occurred.';ctx.log.warn({status},message);return NextResponse.json({message},{status});}
