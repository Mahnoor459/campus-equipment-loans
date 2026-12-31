'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <section className="shell py-16"><div className="panel max-w-xl p-8"><h1 className="text-2xl font-bold">Something went wrong</h1><p className="muted mt-3">The equipment service is temporarily unavailable. Please try again.</p><button className="btn mt-5" onClick={reset}>Try again</button></div></section>}
