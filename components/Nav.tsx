'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {signOut,useSession} from 'next-auth/react';
export default function Nav(){
 const {data:session,status}=useSession();const path=usePathname();
 const links=[{href:'/',label:'Home'},{href:'/resources',label:'Equipment'},{href:session?.user.role==='staff'?'/staff':'/dashboard',label:session?.user.role==='staff'?'Staff workspace':'My loans'}];
 return <header className="border-b border-slate-200 bg-white"><nav className="shell flex flex-wrap items-center justify-between gap-3 py-4" aria-label="Main navigation">
 <Link href="/" className="flex items-center gap-3 font-bold text-ink"><span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-teal-700 text-lg tracking-tight text-white">CL</span><span className="leading-tight">CampusLab<span className="block text-[11px] font-medium tracking-wider text-slate-500">EQUIPMENT LOANS</span></span></Link>
 <div className="order-3 flex w-full flex-wrap items-center gap-1 sm:order-none sm:w-auto sm:gap-3">{links.map(link=><Link key={link.href} href={link.href} aria-current={path===link.href?'page':undefined} className={`rounded-lg px-3 py-2 text-sm font-semibold ${path===link.href?'bg-teal-50 text-teal-800':'text-slate-600 hover:text-teal-800'}`}>{link.label}</Link>)}</div>
 {session?<div className="flex items-center gap-2"><span className="hidden text-xs font-semibold capitalize text-slate-600 md:block">{session.user.role}</span><button onClick={()=>signOut({callbackUrl:'/'})} className="btn-secondary">Sign out</button></div>:<Link href="/login" className="btn">{status==='loading'?'Sign in':'Sign in'}</Link>}
 </nav></header>;
}
