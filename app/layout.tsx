import type {Metadata} from 'next';
import Link from 'next/link';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import './globals.css';
export const metadata:Metadata={title:{default:'CampusLab | Equipment Loans',template:'%s | CampusLab'},description:'Reserve campus lab equipment and manage equipment loans.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body className="flex min-h-screen flex-col"><Providers><Nav/><main className="flex-1">{children}</main></Providers>
 <footer className="mt-12 border-t border-slate-200 bg-white"><div className="shell flex flex-col gap-2 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between"><div><strong className="text-ink">Mahnoor Irfan</strong><span className="mx-2 text-slate-300">|</span>FA23-BCS-044</div><div className="flex gap-4"><span>CSC337 · Variant 0</span><Link href="/api/health" className="font-medium text-teal-700 hover:underline">System health</Link></div></div></footer>
 </body></html>;
}
