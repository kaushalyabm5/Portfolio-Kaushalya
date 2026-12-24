import Link from 'next/link'
import { createProject } from '../actions'
import ProjectImageFields from './ProjectImageFields'
import {
  ArrowLeft,
  FolderPlus,
  ImagePlus,
  Layers3,
} from 'lucide-react'

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams

  const errorMessages: Record<string, string> = {
    image: 'Invalid image. Use JPG, PNG or WEBP images up to 5 MB.',
gallery: 'You can upload a maximum of 8 gallery images.',
upload: 'Image upload failed. Please try again.',
  }

  const errorMessage = params.error
    ? errorMessages[params.error]
    : null

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Header */}
      <div>
        <Link
          href="/admin/dashboard/projects"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/40 transition hover:text-purple-300"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.09] text-purple-300">
            <FolderPlus size={22} />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300">
              Content Management
            </p>

            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
              Add New Project
            </h1>
          </div>
        </div>

        <p className="mt-3 text-sm text-white/40">
          Add a new project to your portfolio database.
        </p>
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm text-red-400">
          {errorMessage}
        </div>
      )}

      <form action={createProject} className="space-y-7">

        {/* Basic Information */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <div className="mb-7 flex items-center gap-3">
            <Layers3 size={19} className="text-purple-300" />

            <div>
              <h2 className="font-semibold text-white">
                Basic Information
              </h2>
              <p className="mt-1 text-xs text-white/35">
                Main details about your project.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <Field label="Project Title *">
              <input
                name="title"
                required
                placeholder="Example: Vivid.Co"
                className={inputClass}
              />
            </Field>

            <Field label="Project Slug *">
              <input
                name="slug"
                required
                placeholder="vivid-co"
                pattern="[a-zA-Z0-9-]+"
                title="Use only letters, numbers and hyphens."
                className={inputClass}
              />
            </Field>

            <Field label="Category">
              <input
                name="category"
                placeholder="Web Development"
                className={inputClass}
              />
            </Field>

            <Field label="Project Year">
              <input
                name="project_year"
                type="number"
                min="1900"
                max="2100"
                placeholder="2026"
                className={inputClass}
              />
            </Field>

            <Field label="Client Name">
              <input
                name="client_name"
                placeholder="Client or company name"
                className={inputClass}
              />
            </Field>

            <Field label="Client Country">
              <input
                name="client_country"
                placeholder="Sri Lanka"
                className={inputClass}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Your Role">
                <input
                  name="role"
                  placeholder="Frontend Developer / Full Stack Developer"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Short Description">
                <textarea
                  name="short_description"
                  rows={2}
                  placeholder="A short introduction to this project..."
                  className={textareaClass}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Full Description">
                <textarea
                  name="description"
                  rows={6}
                  placeholder="Describe the project, its purpose, design and development process..."
                  className={textareaClass}
                />
              </Field>
            </div>

          </div>
        </section>

        {/* Technologies & Features */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <div className="mb-7">
            <h2 className="font-semibold text-white">
              Technologies & Features
            </h2>
            <p className="mt-1 text-xs text-white/35">
              Add the tools and main capabilities of this project.
            </p>
          </div>

          <div className="space-y-5">

            <Field label="Technologies">
              <textarea
                name="technologies"
                rows={3}
                placeholder={'Next.js\nReact\nTailwind CSS\nSupabase'}
                className={textareaClass}
              />
              <p className="mt-2 text-[11px] text-white/30">
                Enter one technology per line or separate them with commas.
              </p>
            </Field>

            <Field label="Project Features">
              <textarea
                name="features"
                rows={4}
                placeholder={'Responsive design\nUser authentication\nAdmin dashboard'}
                className={textareaClass}
              />
              <p className="mt-2 text-[11px] text-white/30">
                Enter one feature per line or separate them with commas.
              </p>
            </Field>

          </div>
        </section>

        {/* Links */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <div className="mb-7">
            <h2 className="font-semibold text-white">
              Project Links
            </h2>
            <p className="mt-1 text-xs text-white/35">
              External links related to this project.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <Field label="Live Website URL">
              <input
                name="live_url"
                type="url"
                placeholder="https://example.com"
                className={inputClass}
              />
            </Field>

            <Field label="GitHub Repository URL">
              <input
                name="github_url"
                type="url"
                placeholder="https://github.com/..."
                className={inputClass}
              />
            </Field>

          </div>
        </section>

        {/* Images - Next Step */}
       {/* Project Images */}
<section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

  <div className="mb-7">
    <h2 className="font-semibold text-white">
      Project Images
    </h2>

    <p className="mt-1 text-xs text-white/35">
      Upload a cover image and additional gallery images.
    </p>
  </div>

  <ProjectImageFields />

</section>

        {/* Publishing */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <h2 className="mb-6 font-semibold text-white">
            Publishing Settings
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">

            <Field label="Project Status">
              <select
                name="status"
                defaultValue="draft"
                className={inputClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>

            <div className="flex items-center pt-6">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  name="is_featured"
                  className="h-4 w-4 accent-purple-500"
                />
                <span className="text-sm text-white/70">
                  Mark as featured project
                </span>
              </label>
            </div>

          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 pb-8 sm:flex-row">

          <Link
            href="/admin/dashboard/projects"
            className="rounded-xl border border-white/10 px-6 py-3 text-center text-sm text-white/60 transition hover:border-white/20 hover:text-white"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-xl border border-white/40 bg-gradient-to-b from-[#f5f5f8] via-[#c9c9d2] to-[#888894] px-7 py-3 text-sm font-bold text-[#09090c] shadow-lg transition hover:brightness-110"
          >
            Create Project
          </button>

        </div>

      </form>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-white/60">
        {label}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full rounded-xl border border-white/[0.10] bg-black/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/20 hover:border-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.035]'

const textareaClass =
  'w-full resize-y rounded-xl border border-white/[0.10] bg-black/40 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-white/20 hover:border-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.035]'