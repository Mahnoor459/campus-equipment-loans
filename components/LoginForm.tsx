'use client';
import {useState} from 'react';
import {signIn} from 'next-auth/react';
export default function LoginForm({callbackUrl}:{callbackUrl:string}){
 const [username,setUsername]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const [pending,setPending]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setError('');setPending(true);try{const result=await signIn('credentials',{username,password,redirect:false,callbackUrl});if(result?.ok){window.location.assign(callbackUrl);}else setError('Incorrect username or password. Please try again.');}catch{setError('Sign-in failed. Please try again.');}finally{setPending(false);}}
 return <form onSubmit={submit} className="space-y-5"><div><label className="label" htmlFor="username">Username</label><input className="field" id="username" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} required placeholder="Enter your username"/></div><div><label className="label" htmlFor="password">Password</label><input className="field" id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter your password"/></div>{error&&<p role="alert" className="alert">{error}</p>}<button className="btn w-full" type="submit" disabled={pending}>{pending?'Signing in…':'Sign in'}</button></form>
}
