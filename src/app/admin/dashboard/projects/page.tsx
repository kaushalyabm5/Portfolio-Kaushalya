
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import ProjectsTableClient from './ProjectsTableClient'
import {
  Plus,
  FolderKanban,
  ExternalLink,
  Pencil,
} from 'lucide-react'

export default async function ProjectsPage() {
  const supabase = await createClient()

  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Projects fetch error:', error)
  }

  const allProjects = projects ?? []

  const publishedCount = allProjects.filter(
    (project) => project.status === 'published'
  ).length

  const draftCount = allProjects.filter(
    (project) => project.status === 'draft'
  ).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-purple-300">
            Content Management
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Projects
          </h1>

          <p className="mt-2 text-sm text-white/40">
            Manage your portfolio projects and publications.
          </p>
        </div>

        <Link
          href="/admin/dashboard/projects/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-gradient-to-b from-[#f5f5f8] via-[#c9c9d2] to-[#888894] px-5 py-3 text-sm font-bold text-[#09090c] shadow-lg transition hover:brightness-110"
        >
          <Plus size={17} />
          Add Project
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Projects"
          value={allProjects.length}
          icon={<FolderKanban size={19} />}
        />

        <StatCard
          title="Published"
          value={publishedCount}
          icon={<ExternalLink size={19} />}
        />

        <StatCard
          title="Drafts"
          value={draftCount}
          icon={<Pencil size={19} />}
        />
      </div>

      {/* Projects Table with Search and Filters */}
      {error ? (
        <div className="rounded-2xl border border-white/[0.10] bg-white/[0.025] p-10 text-center">
          <p className="text-sm text-red-400">
            Unable to load projects. Please try again.
          </p>
        </div>
      ) : (
        <ProjectsTableClient projects={allProjects} />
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
  value: number
  icon: React.ReactNode
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.065] to-white/[0.02] p-5 shadow-xl transition hover:border-purple-400/25">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-purple-500/[0.06] blur-3xl transition group-hover:bg-purple-500/[0.12]" />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-xs text-white/40">
            {title}
          </p>

          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300">
          {icon}
        </div>
      </div>
    </div>
  )
}
