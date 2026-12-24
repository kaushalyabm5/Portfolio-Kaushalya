
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DashboardSidebar from './DashboardSidebar'

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()
  const claims = data?.claims

  if (error || !claims?.sub) redirect('/admin/login')

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('email, role')
    .eq('id', claims.sub)
    .maybeSingle()

  if (profileError || !profile || profile.role !== 'admin') {
    await supabase.auth.signOut()
    redirect('/admin/login')
  }

  return (
    <DashboardSidebar email={profile.email}>
      {children}
    </DashboardSidebar>
  )
}
