import {getServerSession} from 'next-auth';
import {redirect} from 'next/navigation';
import {authOptions} from '@/lib/auth';
import StaffWorkspace from '@/components/StaffWorkspace';
export const dynamic='force-dynamic';
export default async function StaffPage(){const session=await getServerSession(authOptions);if(!session)redirect('/login?callbackUrl=/staff');if(session.user.role!=='staff')redirect('/dashboard?denied=staff');return <section className="shell py-10"><p className="eyebrow">Staff workspace</p><h1 className="page-heading">Manage equipment loans</h1><StaffWorkspace/></section>}
