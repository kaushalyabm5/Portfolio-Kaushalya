
import Link from 'next/link'
import {
  FolderKanban,
  ArrowUpRight,
  Globe,
  Plus,
  Clock3,
  Layers3,
  Sparkles,
} from 'lucide-react'

import { createClient } from '@/lib/supabase/server'
import { BetaAnalyticsDataClient } from "@google-analytics/data";

function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string
  value: number | string
  description: string
  icon: React.ElementType
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#202326] via-[#111315] to-[#08090a] p-6 shadow-[0_15px_45px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.13)] transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_20px_55px_rgba(0,0,0,0.7),0_0_25px_rgba(255,255,255,0.045),inset_0_1px_0_rgba(255,255,255,0.2)]">

      <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/[0.07] blur-[65px] transition group-hover:bg-white/[0.12]" />

      <div className="relative flex items-center justify-between">
        <p className="text-xs font-medium tracking-wide text-white/45">
          {title}
        </p>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-white/20 via-white/[0.06] to-transparent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_5px_15px_rgba(0,0,0,0.4)]">
          <Icon size={19} strokeWidth={1.6} />
        </div>
      </div>

      <div className="relative mt-8">
        <p className="bg-gradient-to-b from-white via-[#d6d6d6] to-[#777] bg-clip-text text-4xl font-semibold tracking-tight text-transparent">
          {value}
        </p>

        <p className="mt-2 text-[11px] text-white/35">
          {description}
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  )
}

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const { count: publishedCount } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'published')

  const { count: draftCount } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'draft')

  const { data: projects } = await supabase
    .from('projects')
    .select('id, title, slug, category, updated_at')
    .eq('status', 'published')
    .order('updated_at', { ascending: false })
    .limit(5)


      // Google Analytics - Total Visitors
  let analyticsVisitors: number | string = "—";

  try {
    const propertyId = process.env.GOOGLE_ANALYTICS_PROPERTY_ID;

    if (propertyId) {
      const analyticsClient = new BetaAnalyticsDataClient();

      const [response] = await analyticsClient.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [
          {
            startDate: "30daysAgo",
            endDate: "today",
          },
        ],
        metrics: [{ name: "totalUsers" }],
      });

      analyticsVisitors = Number(
        response.rows?.[0]?.metricValues?.[0]?.value ?? 0
      );
    }
  } catch (error) {
    console.error("Dashboard Analytics Error:", error);
  }

  const stats = [
    {
      title: 'Published Projects',
      value: publishedCount ?? 0,
      description: 'Live on your portfolio',
      icon: FolderKanban,
    },
    {
      title: 'Draft Projects',
      value: draftCount ?? 0,
      description: 'Waiting to be published',
      icon: Layers3,
    },
        {
      title: 'Website Visitors',
      value: analyticsVisitors,
      description: 'Total users in the last 30 days',
      icon: Globe,
    },
  ]

  return (
    <div className="mx-auto max-w-[1500px]">

      {/* Heading */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/70" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/50">
              System Overview
            </p>
          </div>

          <h1 className="bg-gradient-to-b from-white via-[#dedede] to-[#777] bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
            Command Center
          </h1>

          <p className="mt-3 text-xs text-white/40 sm:text-sm">
            Your personal portfolio management environment.
          </p>
        </div>

        <Link
          href="/admin/dashboard/projects"
          className="group flex items-center gap-3 rounded-xl border border-white/25 bg-gradient-to-b from-[#f1f1f1] via-[#b8b8b8] to-[#777] px-5 py-3 text-xs font-semibold text-black shadow-[0_5px_20px_rgba(255,255,255,0.09),inset_0_1px_0_white] transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.16)]"
        >
          <Plus size={16} />
          Manage Projects
          <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

      </div>

      {/* System status */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.09] bg-gradient-to-r from-white/[0.07] via-white/[0.025] to-transparent px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07]">
            <Sparkles size={16} className="text-white/80" />
          </div>

          <div>
            <p className="text-xs font-medium text-white/85">
              System Operational
            </p>
            <p className="mt-1 text-[10px] text-white/35">
              Authentication and database connection verified
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d7e0e8] shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
          All core systems active
        </div>

      </div>

      {/* Statistics */}
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}

      </section>

      {/* Recent projects */}
      <section className="mt-9 overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-br from-[#191c1f] via-[#0e1012] to-[#08090a] shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] px-6 py-6 sm:px-8">

          <div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-[2px] bg-gradient-to-b from-white to-white/20" />
              <h2 className="text-sm font-semibold tracking-wide text-white/90">
                Recent Projects
              </h2>
            </div>

            <p className="mt-2 text-[10px] text-white/35">
              Your latest published portfolio projects
            </p>
          </div>

          <Link
            href="/admin/dashboard/projects"
            className="flex items-center gap-2 text-[10px] font-medium text-white/55 transition hover:text-white"
          >
            View all projects
            <ArrowUpRight size={14} />
          </Link>

        </div>

        {projects && projects.length > 0 ? (
          <div className="divide-y divide-white/[0.07]">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 transition hover:bg-white/[0.025] sm:px-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-white/[0.16] to-white/[0.025] text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
                    <FolderKanban size={17} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-white/85">
                      {project.title}
                    </p>

                    <p className="mt-1 text-[10px] text-white/35">
                      {project.category || 'Uncategorized'} · /{project.slug}
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-wider text-white/65">
                  Published
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-white/[0.13] to-transparent text-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
              <FolderKanban size={23} />
            </div>

            <h3 className="mt-5 text-sm font-medium text-white/85">
              No published projects yet
            </h3>

            <p className="mt-2 text-[11px] text-white/35">
              Your published projects will appear here.
            </p>

            <Link
              href="/admin/dashboard/projects"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.07] px-4 py-2.5 text-[10px] text-white/75 transition hover:bg-white/[0.13]"
            >
              Manage Projects
              <ArrowUpRight size={13} />
            </Link>
          </div>
        )}

      </section>

      {/* Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-white/25">
          KAUSHALYA / ADMINISTRATION
        </p>

        <p className="text-[9px] text-white/25">
          Personal Portfolio Management System
        </p>
      </footer>

    </div>
  )
}
