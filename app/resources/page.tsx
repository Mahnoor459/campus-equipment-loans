import Link from 'next/link';
import type {Metadata} from 'next';
import {getResources} from '@/lib/api';
import ResourceCard from '@/components/ResourceCard';
export const metadata:Metadata={title:'Equipment catalogue'};
export const dynamic='force-dynamic';
export default async function Resources({searchParams}:{searchParams:Promise<{page?:string;q?:string}>}){
 const query=await searchParams;const page=Math.max(1,parseInt(query.page??'1',10)||1);const q=query.q?.slice(0,200)??'';
 let result;let error='';
 try{result=await getResources(page,q);}catch(e){error=e instanceof Error?e.message:'Could not load equipment.';}
 const pageLink=(number:number)=>`/resources?${new URLSearchParams({page:String(number),q})}`;
 return <section className="shell py-10"><p className="eyebrow">Catalogue</p><h1 className="page-heading">Lab equipment</h1><div className="panel mb-6 flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"><form className="flex flex-1 flex-wrap gap-2" action="/resources" method="get"><label htmlFor="q" className="sr-only">Search equipment</label><input id="q" name="q" defaultValue={q} className="field max-w-md flex-1" placeholder="Search equipment, categories…"/><button className="btn" type="submit">Search</button>{q&&<Link href="/resources" className="btn-secondary">Clear</Link>}</form>{result&&<p className="text-sm font-semibold text-slate-600">{result.meta.total} equipment items</p>}</div>
 {error?<p role="alert" className="alert">{error} <Link href="/resources" className="underline">Retry</Link></p>:result?.data.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{result.data.map(resource=><ResourceCard key={resource.id} resource={resource}/>)}</div>:<div className="panel p-10 text-center"><h2 className="font-bold">No equipment found</h2><p className="muted mt-2">Try a different search or return to the first page.</p><Link href="/resources" className="btn mt-4">All equipment</Link></div>}
 {result&&result.meta.totalPages>1&&<nav className="mt-7 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">{page>1&&<Link className="btn-secondary" href={pageLink(page-1)}>← Previous</Link>}<span className="px-4 text-sm font-semibold text-slate-600">Page {page} of {result.meta.totalPages}</span>{page<result.meta.totalPages&&<Link className="btn-secondary" href={pageLink(page+1)}>Next →</Link>}</nav>}
 </section>;
}
