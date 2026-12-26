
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

  const { count, error: unreadError } = await supabase
    .from('contact_messages')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'unread')

  if (unreadError) {
    console.error('Initial unread count error:', unreadError)
  }

  return (
    <DashboardSidebar
      email={profile.email}
      unreadCount={count ?? 0}
    >
      {children}
    </DashboardSidebar>
  )
}
