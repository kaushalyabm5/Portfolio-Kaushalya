
'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ShieldCheck, LockKeyhole, Mail, ArrowRight } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      const supabase = createClient()

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        })

      if (loginError) {
        setError('Invalid email or password.')
        return
      }

      router.replace('/admin/dashboard')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030305] px-5 py-12">

      {/* Ambient Purple Lighting */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-purple-600/[0.10] blur-[150px]" />
        <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-violet-500/[0.09] blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[500px] rounded-full bg-fuchsia-500/[0.05] blur-[140px]" />
      </div>

      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '55px 55px',
        }}
      />

      <div className="relative z-10 w-full max-w-[430px]">

        {/* Brand */}
        <div className="mb-9 text-center">

          <div className="group relative mx-auto mb-6 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white/[0.16] via-white/[0.04] to-black shadow-[0_0_45px_rgba(139,92,246,0.15),inset_0_1px_1px_rgba(255,255,255,0.3)]">

            <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-white/[0.08] to-transparent" />

            <span className="relative bg-gradient-to-b from-white via-[#d4d4df] to-[#777783] bg-clip-text text-3xl font-bold tracking-tighter text-transparent">
              K
            </span>

          </div>


          <p className="mt-2 text-sm text-white/40">
            Sign in to manage your digital presence.
          </p>

        </div>

        {/* Login Panel */}
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-gradient-to-b from-white/[0.075] to-white/[0.025] p-7 shadow-[0_25px_100px_rgba(0,0,0,0.65),0_0_50px_rgba(139,92,246,0.07)] backdrop-blur-2xl sm:p-9"
        >

          {/* Chrome Top Highlight */}
          <div className="absolute left-10 right-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

          <div className="mb-8 flex items-center justify-between">

            <div>
              <h2 className="text-lg font-semibold text-white">
                Welcome back
              </h2>

              <p className="mt-1 text-xs text-white/40">
                Enter your credentials to continue.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.09] text-purple-300">
              <ShieldCheck size={19} strokeWidth={1.7} />
            </div>

          </div>

          {/* Email */}
          <div className="mb-5">

            <label
              htmlFor="email"
              className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/60"
            >
              Email Address
            </label>

            <div className="group relative">

              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 transition group-focus-within:text-purple-300"
              />

              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-white/[0.10] bg-black/40 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/20 hover:border-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.035] focus:shadow-[0_0_20px_rgba(139,92,246,0.08)]"
              />

            </div>
          </div>

          {/* Password */}
          <div className="mb-6">

            <label
              htmlFor="password"
              className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.15em] text-white/60"
            >
              Password
            </label>

            <div className="group relative">

              <LockKeyhole
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 transition group-focus-within:text-purple-300"
              />

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/[0.10] bg-black/40 py-3.5 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-white/20 hover:border-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.035] focus:shadow-[0_0_20px_rgba(139,92,246,0.08)]"
              />

            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="mb-5 rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-xs text-red-400">
              {error}
            </p>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/40 bg-gradient-to-b from-[#f5f5f8] via-[#c9c9d2] to-[#888894] px-4 py-3.5 text-sm font-bold text-[#09090c] shadow-[0_5px_25px_rgba(255,255,255,0.08)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_5px_35px_rgba(167,139,250,0.18)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
          >

            <span>
              {loading ? 'Signing in...' : 'Sign In'}
            </span>

            {!loading && (
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            )}

          </button>

          {/* Security Footer */}
          <div className="mt-7 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-5">

            <LockKeyhole size={12} className="text-purple-300/70" />

            <p className="text-[10px] tracking-wide text-white/35">
              Restricted access · Authorized administrators only
            </p>

          </div>

        </form>

        {/* Bottom Branding */}
        <p className="mt-8 text-center text-[10px] tracking-[0.2em] text-white/20">
          KAUSHALYA <span className="mx-1 text-purple-400/60">/</span> CONTROL CENTER
        </p>

      </div>
    </main>
  )
}
