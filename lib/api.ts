import 'server-only';
import type {Resource,Booking,PageResult} from './types';
export class ApiError extends Error {constructor(public status:number,message:string){super(message);this.name='ApiError';}}
export function apiBase(){const base=process.env.API_BASE_URL;if(!base&&process.env.NODE_ENV==='production')throw new Error('API_BASE_URL is not configured');return (base??'http://127.0.0.1:4000').replace(/\/$/,'');}
export async function apiFetch<T>(path:string,options:RequestInit&{next?:{revalidate:number};token?:string;correlationId?:string}={}):Promise<T>{
 const {token,correlationId,...init}=options;
 const h=new Headers(init.headers);h.set('accept','application/json');
 if(init.body)h.set('content-type','application/json');
 if(token)h.set('authorization',`Bearer ${token}`);
 if(correlationId)h.set('x-correlation-id',correlationId);
 let res:Response;
 try{res=await fetch(apiBase()+path,{...init,headers:h,signal:AbortSignal.timeout(8000)});}
 catch{throw new ApiError(503,'The equipment service is temporarily unavailable.');}
 let payload;try{payload=await res.json();}catch{throw new ApiError(502,'The API returned an invalid response.');}
 if(!res.ok)throw new ApiError(res.status,typeof payload.message==='string'?payload.message:typeof payload.error==='string'?payload.error:`API request failed (${res.status}).`);
 return payload as T;
}
export const getResources=(page=1,q='',limit=6)=>apiFetch<PageResult>(`/api/v1/resources?${new URLSearchParams({page:String(page),limit:String(limit),q})}`,{cache:'no-store'});
export async function getResource(id:string):Promise<Resource>{
 const result=await apiFetch<Resource|{data:Resource}>(`/api/v1/resources/${encodeURIComponent(id)}`,{next:{revalidate:60}});
 return 'data' in result?result.data:result;
}
export const getBookings=(token:string,correlationId?:string)=>apiFetch<{data:Booking[]}>('/api/v1/bookings/mine',{cache:'no-store',token,correlationId});
