
'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Search,
  FolderKanban,
  Pencil,
  X,
} from 'lucide-react'
import DeleteProjectButton from './DeleteProjectButton'

type Project = {
  id: string
  title: string
  slug: string
  category: string | null
  status: string
  created_at: string
}

type ProjectsTableClientProps = {
  projects: Project[]
}

export default function ProjectsTableClient({
  projects,
}: ProjectsTableClientProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const categories = useMemo(() => {
    return Array.from(
      new Set(
        projects
          .map((project) => project.category?.trim())
          .filter((category): category is string => Boolean(category))
      )
    ).sort((a, b) => a.localeCompare(b))
  }, [projects])

  const filteredProjects = useMemo(() => {
    const search = searchTerm.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesSearch =
        !search ||
        project.title.toLowerCase().includes(search) ||
        project.slug.toLowerCase().includes(search)

      const matchesStatus =
        statusFilter === 'all' || project.status === statusFilter

      const matchesCategory =
        categoryFilter === 'all' || project.category === categoryFilter

      return matchesSearch && matchesStatus && matchesCategory
    })
  }, [projects, searchTerm, statusFilter, categoryFilter])

  const hasActiveFilters =
    searchTerm !== '' ||
    statusFilter !== 'all' ||
    categoryFilter !== 'all'

  function resetFilters() {
    setSearchTerm('')
    setStatusFilter('all')
    setCategoryFilter('all')
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.025] shadow-2xl">
      {/* Header and Filters */}
      <div className="space-y-5 border-b border-white/[0.08] p-5">
        <div>
          <h2 className="font-semibold text-white">
            All Projects
          </h2>

          <p className="mt-1 text-xs text-white/35">
            {projects.length} projects in your database
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">
          {/* Search */}
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 transition focus-within:border-purple-400/40">
            <Search size={15} className="shrink-0 text-white/30" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by project title or slug..."
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/30"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="text-white/35 transition hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
            className="rounded-lg border border-white/10 bg-[#111116] px-3 py-2.5 text-xs text-white/70 outline-none transition focus:border-purple-400/40"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-white/10 bg-[#111116] px-3 py-2.5 text-xs text-white/70 outline-none transition focus:border-purple-400/40"
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Results count and reset */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-white/35">
            Showing{' '}
            <span className="font-semibold text-purple-300">
              {filteredProjects.length}
            </span>{' '}
            of {projects.length} projects
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-purple-300 transition hover:text-purple-200"
            >
              <X size={13} />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/[0.08] text-purple-300">
            <FolderKanban size={24} strokeWidth={1.5} />
          </div>

          <h3 className="text-base font-semibold text-white">
            {projects.length === 0
              ? 'No projects yet'
              : 'No matching projects'}
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-white/40">
            {projects.length === 0
              ? 'Your portfolio is waiting for its first project. Add a project to get started.'
              : 'No projects match your current search or filters. Try changing your search or clearing the filters.'}
          </p>

          {projects.length === 0 ? (
            <Link
              href="/admin/dashboard/projects/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/30 bg-gradient-to-b from-[#e8e8ee] to-[#9999a5] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Create First Project
            </Link>
          ) : hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-lg border border-purple-400/25 px-4 py-2 text-xs font-medium text-purple-300 transition hover:bg-purple-500/10"
            >
              Clear Filters
            </button>
          ) : null}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.15em] text-white/35">
                <th className="px-6 py-4 font-medium">Project</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Created</th>
                <th className="px-6 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-white/[0.05] transition hover:bg-purple-500/[0.035]"
                >
                  <td className="px-6 py-5">
                    <div className="font-medium text-white">
                      {project.title}
                    </div>

                    <div className="mt-1 text-xs text-white/35">
                      /{project.slug}
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-white/50">
                    {project.category || '—'}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        project.status === 'published'
                          ? 'border-purple-400/25 bg-purple-500/10 text-purple-300'
                          : 'border-white/10 bg-white/[0.05] text-white/45'
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-xs text-white/40">
                    {new Date(project.created_at).toLocaleDateString()}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/dashboard/projects/${project.id}/edit`}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 transition hover:border-purple-400/30 hover:text-purple-300"
                      >
                        <Pencil size={13} />
                        Edit
                      </Link>

                      <DeleteProjectButton
                        projectId={project.id}
                        projectTitle={project.title}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
