import type {Resource} from '@/lib/types';
import {getServerSession} from 'next-auth';
import {redirect} from 'next/navigation';
import {authOptions} from '@/lib/auth';
import {getResources} from '@/lib/api';
import Dashboard from '@/components/Dashboard';
export const dynamic='force-dynamic';
export default async function DashboardPage({searchParams}:{searchParams:Promise<{resourceId?:string;denied?:string}>}){
 const session=await getServerSession(authOptions);if(!session)redirect('/login?callbackUrl=/dashboard');if(session.user.role!=='student')redirect('/staff');
 const query=await searchParams;let resources:Resource[];let resourceError='';
 try{resources=(await getResources(1,'',100)).data;}catch(e){resourceError=e instanceof Error?e.message:'Catalogue unavailable.';resources=[];}
 return <section className="shell py-10"><p className="eyebrow">Student dashboard</p><h1 className="page-heading">Welcome, {session.user.name??'student'}</h1>{query.denied==='staff'&&<p className="alert mb-5" role="alert">Staff access is required for that page.</p>}{resourceError&&<p role="alert" className="alert mb-5">{resourceError}</p>}<Dashboard resources={resources} initialResourceId={resources.some(r=>r.id===query.resourceId)?query.resourceId:undefined} studentId={session.user.id}/></section>
}
