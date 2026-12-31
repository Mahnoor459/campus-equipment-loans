import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ApiError,getResource} from '@/lib/api';
import {Availability,EquipmentIcon} from '@/components/ResourceCard';
export const revalidate=60;
export const dynamicParams=true;
export async function generateStaticParams(){return [];}
export default async function ResourceDetail({params}:{params:Promise<{id:string}>}){
 const {id}=await params;let resource;
 try{resource=await getResource(id);}catch(error){if(error instanceof ApiError&&error.status===404)notFound();throw error;}
 return <section className="shell py-10"><Link href="/resources" className="mb-6 inline-block text-sm font-bold text-teal-700 hover:underline">← Back to equipment</Link><article className="panel grid gap-8 p-6 sm:p-9 md:grid-cols-[1.4fr_0.6fr]"><div><EquipmentIcon resource={resource}/><p className="eyebrow mt-5">{resource.category}</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">{resource.name}</h1><p className="mt-4 max-w-2xl leading-7 text-slate-600">{resource.description}</p><dl className="mt-8 grid grid-cols-2 gap-5 border-t border-slate-100 pt-6"><div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Equipment ID</dt><dd className="mt-2 font-semibold">{resource.id}</dd></div><div><dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Location</dt><dd className="mt-2 font-semibold">{resource.location??'Campus laboratory'}</dd></div></dl></div><aside className="rounded-2xl bg-[#f2f8f6] p-6"><Availability units={resource.availableUnits}/><div className="mt-6 text-4xl font-bold">{resource.availableUnits}<span className="text-lg font-medium text-slate-500"> / {resource.totalUnits}</span></div><p className="muted">Units available</p><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-teal-600" style={{width:`${resource.totalUnits?Math.min(100,100*resource.availableUnits/resource.totalUnits):0}%`}}/></div><p className="muted mt-5">Current availability is confirmed when you request a loan.</p><Link href={`/dashboard?resourceId=${encodeURIComponent(resource.id)}`} className="btn mt-6 w-full">Request a loan →</Link></aside></article></section>;
}
