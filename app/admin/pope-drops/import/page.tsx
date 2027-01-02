import Link from 'next/link'
import { redirect } from 'next/navigation'
import { isAdminSession } from '@/lib/admin-session'
import AdminShell from '@/components/admin/AdminShell'
import PopeImport from '@/components/admin/PopeImport'
export const dynamic='force-dynamic'
export const revalidate=0
export default async function ImportPage(){
 if(!await isAdminSession())redirect('/admin/login')
 return <AdminShell section="Pope Drops"><div className="mx-auto max-w-3xl"><Link href="/admin/pipeline?source=POPE_DROPS" className="text-sm text-[#d8cbb7]">← Back to Pope Drops</Link><h1 className="mt-4 text-3xl font-semibold">Import Pope Drops prospects</h1><p className="mt-3 text-sm leading-6 text-[#aaa]">Use a CSV or JSON export from the existing CRM. Company name is required; the import preserves available contact details, original status and source notes. No email is sent and no contact consent is assumed.</p><PopeImport/></div></AdminShell>
}
