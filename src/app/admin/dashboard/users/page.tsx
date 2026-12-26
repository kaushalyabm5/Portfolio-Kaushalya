
import { createClient } from '@/lib/supabase/server'
import {
  Users,
  LogIn,
  Clock3,
} from 'lucide-react'
import UsersTableClient from './UsersTableClient'

type VisitorActivity = {
  id: string
  user_id: string
  email: string
  signed_in_at: string
}

type VisitorAccount = {
  email: string
  user_id: string
  total_sign_ins: number
  first_sign_in: string
  last_sign_in: string
}

export default async function VisitorsPage() {
  const supabase = await createClient()

  const { data: activities, error } = await supabase
    .from('visitor_activity')
    .select('id, user_id, email, signed_in_at')
    .order('signed_in_at', { ascending: false })

  if (error) {
    console.error('Visitor activity fetch error:', error)
  }

  const visitors = (activities ?? []) as VisitorActivity[]

  // Group sign-in records by unique email address
  const accountMap = new Map<string, VisitorAccount>()

  for (const visitor of visitors) {
    const normalizedEmail = visitor.email.trim().toLowerCase()
    const existingAccount = accountMap.get(normalizedEmail)

    if (!existingAccount) {
      accountMap.set(normalizedEmail, {
        email: visitor.email,
        user_id: visitor.user_id,
        total_sign_ins: 1,
        first_sign_in: visitor.signed_in_at,
        last_sign_in: visitor.signed_in_at,
      })
    } else {
      existingAccount.total_sign_ins += 1

      if (
        new Date(visitor.signed_in_at).getTime() <
        new Date(existingAccount.first_sign_in).getTime()
      ) {
        existingAccount.first_sign_in = visitor.signed_in_at
      }

      if (
        new Date(visitor.signed_in_at).getTime() >
        new Date(existingAccount.last_sign_in).getTime()
      ) {
        existingAccount.last_sign_in = visitor.signed_in_at
      }
    }
  }

  const accounts = Array.from(accountMap.values()).sort(
    (a, b) =>
      new Date(b.last_sign_in).getTime() -
      new Date(a.last_sign_in).getTime()
  )

  const uniqueVisitors = accounts.length
  const totalSignIns = visitors.length
  const latestSignIn = visitors[0]?.signed_in_at

  const latestSignInLabel = latestSignIn
    ? new Date(latestSignIn).toLocaleString('en-LK', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Colombo',
      })
    : 'No sign-ins yet'

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-purple-300">
          Visitor Management
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Visitors
        </h1>

        <p className="mt-2 text-sm text-white/40">
          Track Google accounts that have signed in to your portfolio.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Unique Visitors"
          value={uniqueVisitors}
          icon={<Users size={19} />}
        />

        <StatCard
          title="Total Sign-ins"
          value={totalSignIns}
          icon={<LogIn size={19} />}
        />

        <StatCard
          title="Latest Sign-in"
          value={latestSignInLabel}
          icon={<Clock3 size={19} />}
        />
      </div>

      {/* Visitor Accounts and Activity */}
      {error ? (
        <div className="rounded-2xl border border-white/[0.10] bg-white/[0.025] p-10 text-center">
          <p className="text-sm text-red-400">
            Unable to load visitor activity. Please try again.
          </p>
        </div>
      ) : (
        <UsersTableClient
          visitors={visitors}
          accounts={accounts}
        />
      )}
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string
  value: string | number
  icon: React.ReactNode
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.065] to-white/[0.02] p-5 shadow-xl transition hover:border-purple-400/25">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-purple-500/[0.06] blur-3xl transition group-hover:bg-purple-500/[0.12]" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-white/40">
            {title}
          </p>

          <p className="mt-3 break-words text-3xl font-semibold tracking-tight text-white">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300">
          {icon}
        </div>
      </div>
    </div>
  )
}
