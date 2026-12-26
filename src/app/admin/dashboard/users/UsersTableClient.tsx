
'use client'

import { useMemo, useState } from 'react'
import {
  Search,
  Users,
  X,
  UserRound,
  Clock3,
  LogIn,
  CalendarDays,
} from 'lucide-react'

type Visitor = {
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

type VisitorsTableClientProps = {
  visitors: Visitor[]
  accounts: VisitorAccount[]
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString('en-LK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Colombo',
  })
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-LK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Colombo',
  })
}

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString('en-LK', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone: 'Asia/Colombo',
  })
}

export default function UsersTableClient({
  visitors,
  accounts,
}: VisitorsTableClientProps) {
  const [searchTerm, setSearchTerm] = useState('')

  const search = searchTerm.trim().toLowerCase()

  const filteredAccounts = useMemo(() => {
    return accounts.filter((account) => {
      return (
        !search ||
        account.email.toLowerCase().includes(search) ||
        account.user_id.toLowerCase().includes(search)
      )
    })
  }, [accounts, search])

  const filteredVisitors = useMemo(() => {
    return visitors.filter((visitor) => {
      return (
        !search ||
        visitor.email.toLowerCase().includes(search) ||
        visitor.user_id.toLowerCase().includes(search)
      )
    })
  }, [visitors, search])

  function resetFilters() {
    setSearchTerm('')
  }

  return (
    <div className="space-y-8">
      {/* Shared Search */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.025] shadow-2xl">
        <div className="space-y-4 p-5">
          <div>
            <h2 className="font-semibold text-white">
              Search Visitors
            </h2>

            <p className="mt-1 text-xs text-white/35">
              Search by Google email address or account ID.
            </p>
          </div>

          <div className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 transition focus-within:border-purple-400/40">
            <Search size={15} className="shrink-0 text-white/30" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search visitor email or account ID..."
              aria-label="Search visitors"
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/30"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={resetFilters}
                aria-label="Clear search"
                className="text-white/35 transition hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Unique Visitor Accounts */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.025] shadow-2xl">
        <div className="space-y-2 border-b border-white/[0.08] p-5">
          <div className="flex items-center gap-2">
            <Users size={17} className="text-purple-300" />

            <h2 className="font-semibold text-white">
              Unique Visitor Accounts
            </h2>
          </div>

          <p className="text-xs text-white/35">
            {filteredAccounts.length} unique Google accounts
            {searchTerm ? ' matching your search' : ' registered'}
          </p>

          <p className="text-[11px] text-white/30">
            Each email address appears only once, with its sign-in history summarized.
          </p>
        </div>

        {filteredAccounts.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <Users size={25} className="mx-auto text-white/25" />

            <p className="mt-3 text-sm font-medium text-white">
              {accounts.length === 0
                ? 'No visitor accounts yet'
                : 'No matching accounts'}
            </p>

            <p className="mt-2 text-xs text-white/35">
              {accounts.length === 0
                ? 'Google visitor accounts will appear here after their first sign-in.'
                : 'Try searching with another email address.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.15em] text-white/35">
                  <th className="px-6 py-4 font-medium">
                    Visitor Email
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Total Sign-ins
                  </th>

                  <th className="px-6 py-4 font-medium">
                    First Sign-in
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Last Sign-in
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredAccounts.map((account) => {
                  const initials = account.email
                    .split('@')[0]
                    .slice(0, 2)
                    .toUpperCase()

                  return (
                    <tr
                      key={account.email.toLowerCase()}
                      className="border-b border-white/[0.05] transition hover:bg-purple-500/[0.035]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-xs font-semibold text-purple-300">
                            {initials}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {account.email}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-[10px] text-white/30">
                              <UserRound size={11} />
                              Google Visitor
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/20 bg-purple-500/[0.08] px-3 py-1.5 text-xs font-semibold text-purple-300">
                          <LogIn size={12} />
                          {account.total_sign_ins}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
                          <CalendarDays size={12} className="shrink-0 text-purple-300/70" />
                          {formatDateTime(account.first_sign_in)}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
                          <Clock3 size={12} className="shrink-0 text-purple-300/70" />
                          {formatDateTime(account.last_sign_in)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Visitor Activity */}
      <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.025] shadow-2xl">
        <div className="space-y-2 border-b border-white/[0.08] p-5">
          <h2 className="font-semibold text-white">
            Visitor Activity
          </h2>

          <p className="text-xs text-white/35">
            {filteredVisitors.length} of {visitors.length} sign-in records
          </p>

          <p className="text-[11px] text-white/30">
            Every individual sign-in event is recorded here.
          </p>
        </div>

        {filteredVisitors.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300">
              <Users size={24} strokeWidth={1.5} />
            </div>

            <h3 className="text-base font-semibold text-white">
              {visitors.length === 0
                ? 'No visitors yet'
                : 'No matching activity'}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-white/40">
              {visitors.length === 0
                ? 'Google sign-in activity will appear here when visitors sign in to your portfolio.'
                : 'No sign-in records match your search.'}
            </p>

            {searchTerm && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-lg border border-purple-400/25 px-4 py-2 text-xs font-medium text-purple-300 transition hover:bg-purple-500/10"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.15em] text-white/35">
                  <th className="px-6 py-4 font-medium">
                    Visitor
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Sign-in Date
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Sign-in Time
                  </th>

                  <th className="px-6 py-4 text-right font-medium">
                    Account ID
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredVisitors.map((visitor) => {
                  const initials = visitor.email
                    .split('@')[0]
                    .slice(0, 2)
                    .toUpperCase()

                  return (
                    <tr
                      key={visitor.id}
                      className="border-b border-white/[0.05] transition hover:bg-purple-500/[0.035]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-xs font-semibold text-purple-300">
                            {initials}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {visitor.email}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-[10px] text-white/30">
                              <UserRound size={11} />
                              Google Visitor
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-xs text-white/50">
                        {formatDate(visitor.signed_in_at)}
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
                          <Clock3 size={12} className="text-purple-300/70" />
                          {formatTime(visitor.signed_in_at)}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <span
                          title={visitor.user_id}
                          className="font-mono text-[10px] text-white/30"
                        >
                          {visitor.user_id.slice(0, 8)}...
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
