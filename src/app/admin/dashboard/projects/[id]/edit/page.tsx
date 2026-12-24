
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { updateProject } from '../../actions'
import ProjectEditImageFields from './ProjectEditImageFields'
import {
  ArrowLeft,
  Save,
  Layers3,
  ImagePlus,
} from 'lucide-react'

export default async function EditProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { id } = await params
  const query = await searchParams

  const supabase = await createClient()

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !project) {
    notFound()
  }

  const errorMessages: Record<string, string> = {
    invalid: 'Please check the project details.',
    duplicate: 'This project slug is already in use.',
    image: 'Invalid image. Use JPG, PNG or WEBP up to 5 MB.',
    gallery: 'You can keep or upload a maximum of 8 gallery images.',
    upload: 'Image upload failed. Please try again.',
    save: 'Unable to update the project. Please try again.',
  }

  const errorMessage = query.error
    ? errorMessages[query.error]
    : null

  return (
    <div className="mx-auto max-w-5xl space-y-8">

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
            <Save size={22} />
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-purple-300">
              Content Management
            </p>

            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
              Edit Project
            </h1>
          </div>
        </div>

        <p className="mt-3 text-sm text-white/40">
          Update your project details, images and publishing settings.
        </p>
      </div>

      {errorMessage && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm text-red-400">
          {errorMessage}
        </div>
      )}

      <form action={updateProject} className="space-y-7">

        <input type="hidden" name="project_id" value={project.id} />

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
                defaultValue={project.title}
                className={inputClass}
              />
            </Field>

            <Field label="Project Slug *">
              <input
                name="slug"
                required
                defaultValue={project.slug}
                pattern="[a-zA-Z0-9-]+"
                className={inputClass}
              />
            </Field>

            <Field label="Category">
              <input
                name="category"
                defaultValue={project.category ?? ''}
                className={inputClass}
              />
            </Field>

            <Field label="Project Year">
              <input
                name="project_year"
                type="number"
                min="1900"
                max="2100"
                defaultValue={project.project_year ?? ''}
                className={inputClass}
              />
            </Field>

            <Field label="Client Name">
              <input
                name="client_name"
                defaultValue={project.client_name ?? ''}
                className={inputClass}
              />
            </Field>

            <Field label="Client Country">
              <input
                name="client_country"
                defaultValue={project.client_country ?? ''}
                className={inputClass}
              />
            </Field>

            <div className="sm:col-span-2">
              <Field label="Your Role">
                <input
                  name="role"
                  defaultValue={project.role ?? ''}
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Short Description">
                <textarea
                  name="short_description"
                  rows={2}
                  defaultValue={project.short_description ?? ''}
                  className={textareaClass}
                />
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field label="Full Description">
                <textarea
                  name="description"
                  rows={6}
                  defaultValue={project.description ?? ''}
                  className={textareaClass}
                />
              </Field>
            </div>

          </div>
        </section>

        {/* Technologies & Features */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <h2 className="font-semibold text-white">
            Technologies & Features
          </h2>

          <p className="mt-1 mb-7 text-xs text-white/35">
            Update the tools and capabilities of this project.
          </p>

          <div className="space-y-5">
            <Field label="Technologies">
              <textarea
                name="technologies"
                rows={3}
                defaultValue={
                  Array.isArray(project.technologies)
                    ? project.technologies.join('\n')
                    : ''
                }
                className={textareaClass}
              />
            </Field>

            <Field label="Project Features">
              <textarea
                name="features"
                rows={4}
                defaultValue={
                  Array.isArray(project.features)
                    ? project.features.join('\n')
                    : ''
                }
                className={textareaClass}
              />
            </Field>
          </div>
        </section>

        {/* Project Links */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <h2 className="mb-7 font-semibold text-white">
            Project Links
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Live Website URL">
              <input
                name="live_url"
                type="url"
                defaultValue={project.live_url ?? ''}
                className={inputClass}
              />
            </Field>

            <Field label="GitHub Repository URL">
              <input
                name="github_url"
                type="url"
                defaultValue={project.github_url ?? ''}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        {/* Images */}
        <section className="rounded-2xl border border-white/[0.10] bg-gradient-to-br from-white/[0.055] to-white/[0.02] p-6 shadow-xl sm:p-8">

          <div className="mb-7">
            <h2 className="font-semibold text-white">
              Project Images
            </h2>
            <p className="mt-1 text-xs text-white/35">
              Keep, remove or replace existing images.
            </p>
          </div>

          <ProjectEditImageFields
            coverImageUrl={project.cover_image_url}
            galleryImageUrls={
              Array.isArray(project.gallery_image_urls)
                ? project.gallery_image_urls
                : []
            }
          />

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
                defaultValue={project.status}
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
                  defaultChecked={project.is_featured}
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
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-gradient-to-b from-[#f5f5f8] via-[#c9c9d2] to-[#888894] px-7 py-3 text-sm font-bold text-[#09090c] shadow-lg transition hover:brightness-110"
          >
            <Save size={16} />
            Save Changes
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
