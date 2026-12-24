
'use client'

import { useState } from 'react'
import { deleteProject } from './actions'
import { Trash2, X, AlertTriangle } from 'lucide-react'

export default function DeleteProjectButton({
  projectId,
  projectTitle,
}: {
  projectId: string
  projectTitle: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-red-400/20 bg-red-500/[0.05] px-3 py-2 text-xs text-red-300/70 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-300"
      >
        <Trash2 size={13} />
        Delete
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101014] p-6 shadow-2xl shadow-black/50">

            <div className="mb-5 flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-400">
                <AlertTriangle size={23} />
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-white/40 transition hover:bg-white/5 hover:text-white"
                aria-label="Close confirmation"
              >
                <X size={18} />
              </button>
            </div>

            <h2 className="text-xl font-semibold text-white">
              Delete Project?
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/45">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-white">
                {projectTitle}
              </span>
              ? This action cannot be undone.
            </p>

            <p className="mt-3 text-xs leading-5 text-red-300/60">
              The project and its associated cover and gallery images will
              be permanently deleted.
            </p>

            <form action={deleteProject} className="mt-7 flex gap-3">
              <input
                type="hidden"
                name="project_id"
                value={projectId}
              />

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white/65 transition hover:bg-white/[0.08] hover:text-white"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-gradient-to-b from-red-500 to-red-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-950/30 transition hover:brightness-110"
              >
                <Trash2 size={15} />
                Delete Project
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  )
}
