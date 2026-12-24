'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

const BUCKET = 'portfolio-projects'
const MAX_FILE_SIZE = 5 * 1024 * 1024
const MAX_GALLERY_IMAGES = 8

function getText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

function getList(formData: FormData, name: string) {
  return getText(formData, name)
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

function isImageFile(value: FormDataEntryValue | null): value is File {
  return value instanceof File && value.size > 0
}

function getExtension(file: File) {
  const extensions: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
  }

  return extensions[file.type]
}

function isValidImage(file: File) {
  return (
    Boolean(getExtension(file)) &&
    file.size <= MAX_FILE_SIZE
  )
}

export async function createProject(formData: FormData) {
  const supabase = await createClient()

  // Verify authenticated user.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/admin/login')
  }

  // Verify admin role.
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profileError || profile?.role !== 'admin') {
    redirect('/admin/login')
  }

  const title = getText(formData, 'title')
  const slug = getText(formData, 'slug')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')

  const status = getText(formData, 'status')
  const yearValue = getText(formData, 'project_year')
  const projectYear = yearValue ? Number(yearValue) : null

  if (!title || !slug || !['draft', 'published'].includes(status)) {
    redirect('/admin/dashboard/projects/new?error=invalid')
  }

  if (
    projectYear !== null &&
    (!Number.isInteger(projectYear) ||
      projectYear < 1900 ||
      projectYear > 2100)
  ) {
    redirect('/admin/dashboard/projects/new?error=invalid')
  }

  const coverValue = formData.get('cover_image')
  const coverFile = isImageFile(coverValue) ? coverValue : null

  const galleryFiles = formData
    .getAll('gallery_images')
    .filter(isImageFile)

  if (
    (coverFile && !isValidImage(coverFile)) ||
    galleryFiles.some((file) => !isValidImage(file))
  ) {
    redirect('/admin/dashboard/projects/new?error=image')
  }

  if (galleryFiles.length > MAX_GALLERY_IMAGES) {
    redirect('/admin/dashboard/projects/new?error=gallery')
  }

  const uploadedPaths: string[] = []
  let coverImageUrl: string | null = null
  const galleryImageUrls: string[] = []

  // Upload images to Supabase Storage.
  try {
    if (coverFile) {
      const extension = getExtension(coverFile)!
      const path = `covers/${user.id}/${crypto.randomUUID()}.${extension}`

      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, coverFile, {
          contentType: coverFile.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (error) throw error

      uploadedPaths.push(path)

      coverImageUrl = supabase.storage
        .from(BUCKET)
        .getPublicUrl(path).data.publicUrl
    }

    for (const file of galleryFiles) {
      const extension = getExtension(file)!
      const path = `galleries/${user.id}/${crypto.randomUUID()}.${extension}`

      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, {
          contentType: file.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (error) throw error

      uploadedPaths.push(path)

      const publicUrl = supabase.storage
        .from(BUCKET)
        .getPublicUrl(path).data.publicUrl

      galleryImageUrls.push(publicUrl)
    }
  } catch (uploadError) {
    console.error('Project image upload error:', uploadError)

    if (uploadedPaths.length > 0) {
      await supabase.storage.from(BUCKET).remove(uploadedPaths)
    }

    redirect('/admin/dashboard/projects/new?error=upload')
  }

  // Save project details and image URLs.
  const { error: insertError } = await supabase
    .from('projects')
    .insert({
      title,
      slug,
      short_description: getText(formData, 'short_description') || null,
      description: getText(formData, 'description') || null,
      category: getText(formData, 'category') || null,
      client_name: getText(formData, 'client_name') || null,
      client_country: getText(formData, 'client_country') || null,
      project_year: projectYear,
      role: getText(formData, 'role') || null,
      live_url: getText(formData, 'live_url') || null,
      github_url: getText(formData, 'github_url') || null,
      technologies: getList(formData, 'technologies'),
      features: getList(formData, 'features'),
      cover_image_url: coverImageUrl,
      gallery_image_urls: galleryImageUrls,
      status,
      is_featured: formData.get('is_featured') === 'on',
    })

  if (insertError) {
    console.error('Create project error:', insertError)

    // Remove uploaded files if database insert fails.
    if (uploadedPaths.length > 0) {
      const { error: cleanupError } = await supabase.storage
        .from(BUCKET)
        .remove(uploadedPaths)

      if (cleanupError) {
        console.error('Image cleanup error:', cleanupError)
      }
    }

    if (insertError.code === '23505') {
      redirect('/admin/dashboard/projects/new?error=duplicate')
    }

    redirect('/admin/dashboard/projects/new?error=save')
  }

  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/dashboard/projects')
  revalidatePath('/portfolio')
  revalidatePath('/portfolio/[slug]', 'page')

  redirect('/admin/dashboard/projects?created=1')
}



export async function updateProject(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/admin/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profile?.role !== 'admin') {
    redirect('/admin/login')
  }

  const id = getText(formData, 'project_id')

  if (!id) {
    redirect('/admin/dashboard/projects')
  }

  const { data: currentProject, error: fetchError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !currentProject) {
    redirect('/admin/dashboard/projects')
  }

  const title = getText(formData, 'title')
  const slug = getText(formData, 'slug')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')

  const status = getText(formData, 'status')
  const yearValue = getText(formData, 'project_year')
  const projectYear = yearValue ? Number(yearValue) : null

  const editUrl = `/admin/dashboard/projects/${id}/edit`

  if (!title || !slug || !['draft', 'published'].includes(status)) {
    redirect(`${editUrl}?error=invalid`)
  }

  if (
    projectYear !== null &&
    (!Number.isInteger(projectYear) ||
      projectYear < 1900 ||
      projectYear > 2100)
  ) {
    redirect(`${editUrl}?error=invalid`)
  }

  const coverValue = formData.get('cover_image')
  const coverFile = isImageFile(coverValue) ? coverValue : null

  const galleryFiles = formData
    .getAll('gallery_images')
    .filter(isImageFile)

  if (
    (coverFile && !isValidImage(coverFile)) ||
    galleryFiles.some((file) => !isValidImage(file))
  ) {
    redirect(`${editUrl}?error=image`)
  }

  const oldGallery = Array.isArray(currentProject.gallery_image_urls)
    ? currentProject.gallery_image_urls.filter(
        (url: unknown): url is string => typeof url === 'string'
      )
    : []

  // Only retain gallery URLs that already belong to this project.
  const requestedGallery = formData
    .getAll('existing_gallery_images')
    .filter((value): value is string => typeof value === 'string')

  const keptGallery = oldGallery.filter((url: string) =>
    requestedGallery.includes(url)
  )

  if (keptGallery.length + galleryFiles.length > MAX_GALLERY_IMAGES) {
    redirect(`${editUrl}?error=gallery`)
  }

  const oldCover = currentProject.cover_image_url as string | null
  const removeCover = formData.get('remove_cover_image') === 'on'

  let newCoverUrl = removeCover ? null : oldCover
  const newGalleryUrls = [...keptGallery]
  const uploadedPaths: string[] = []

  try {
    if (coverFile) {
      const extension = getExtension(coverFile)!
      const path = `covers/${user.id}/${crypto.randomUUID()}.${extension}`

      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, coverFile, {
          contentType: coverFile.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (error) throw error

      uploadedPaths.push(path)

      newCoverUrl = supabase.storage
        .from(BUCKET)
        .getPublicUrl(path).data.publicUrl
    }

    for (const file of galleryFiles) {
      const extension = getExtension(file)!
      const path = `galleries/${user.id}/${crypto.randomUUID()}.${extension}`

      const { error } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, {
          contentType: file.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (error) throw error

      uploadedPaths.push(path)

      newGalleryUrls.push(
        supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
      )
    }
  } catch (uploadError) {
    console.error('Project image upload error:', uploadError)

    if (uploadedPaths.length > 0) {
      await supabase.storage.from(BUCKET).remove(uploadedPaths)
    }

    redirect(`${editUrl}?error=upload`)
  }

  const { error: updateError } = await supabase
    .from('projects')
    .update({
      title,
      slug,
      short_description: getText(formData, 'short_description') || null,
      description: getText(formData, 'description') || null,
      category: getText(formData, 'category') || null,
      client_name: getText(formData, 'client_name') || null,
      client_country: getText(formData, 'client_country') || null,
      project_year: projectYear,
      role: getText(formData, 'role') || null,
      live_url: getText(formData, 'live_url') || null,
      github_url: getText(formData, 'github_url') || null,
      technologies: getList(formData, 'technologies'),
      features: getList(formData, 'features'),
      cover_image_url: newCoverUrl,
      gallery_image_urls: newGalleryUrls,
      status,
      is_featured: formData.get('is_featured') === 'on',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (updateError) {
    console.error('Update project error:', updateError)

    if (uploadedPaths.length > 0) {
      await supabase.storage.from(BUCKET).remove(uploadedPaths)
    }

    if (updateError.code === '23505') {
      redirect(`${editUrl}?error=duplicate`)
    }

    redirect(`${editUrl}?error=save`)
  }

  // Remove old images only after the database update succeeds.
  const removedUrls = [
    ...(oldCover && oldCover !== newCoverUrl ? [oldCover] : []),
    ...oldGallery.filter((url: string) => !newGalleryUrls.includes(url)),
  ]

  const storagePrefix = `/storage/v1/object/public/${BUCKET}/`

  const removedPaths = removedUrls
    .filter((url) => url.includes(storagePrefix))
    .map((url) => decodeURIComponent(url.split(storagePrefix)[1]))
    .filter((path) => path.startsWith(`covers/${user.id}/`) ||
                      path.startsWith(`galleries/${user.id}/`))

  if (removedPaths.length > 0) {
    const { error: cleanupError } = await supabase.storage
      .from(BUCKET)
      .remove(removedPaths)

    if (cleanupError) {
      console.error('Old image cleanup error:', cleanupError)
    }
  }

  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/dashboard/projects')
  revalidatePath('/portfolio')
  revalidatePath('/portfolio/[slug]', 'page')

  redirect('/admin/dashboard/projects?updated=1')
}



export async function deleteProject(formData: FormData) {
  const supabase = await createClient()

  // Verify authenticated user.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    redirect('/admin/login')
  }

  // Verify admin role.
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()

  if (profileError || profile?.role !== 'admin') {
    redirect('/admin/login')
  }

  const id = getText(formData, 'project_id')

  if (!id) {
    redirect('/admin/dashboard/projects')
  }

  // Get project details before deleting.
  const { data: project, error: fetchError } = await supabase
    .from('projects')
    .select('id, cover_image_url, gallery_image_urls')
    .eq('id', id)
    .single()

  if (fetchError || !project) {
    redirect('/admin/dashboard/projects?error=notfound')
  }

  // Collect project image URLs.
  const galleryUrls = Array.isArray(project.gallery_image_urls)
    ? project.gallery_image_urls.filter(
        (url: unknown): url is string => typeof url === 'string'
      )
    : []

  const imageUrls = [
    ...(project.cover_image_url ? [project.cover_image_url] : []),
    ...galleryUrls,
  ]

  // Delete project from database first.
  const { error: deleteError } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)

  if (deleteError) {
    console.error('Delete project error:', deleteError)
    redirect('/admin/dashboard/projects?error=delete')
  }

  // Extract only images belonging to this admin.
  const storagePrefix = `/storage/v1/object/public/${BUCKET}/`

  const imagePaths = imageUrls
    .filter((url) => url.includes(storagePrefix))
    .map((url) => {
      try {
        return decodeURIComponent(url.split(storagePrefix)[1])
      } catch {
        return ''
      }
    })
    .filter(
      (path) =>
        path.startsWith(`covers/${user.id}/`) ||
        path.startsWith(`galleries/${user.id}/`)
    )

  // Remove project images from Supabase Storage.
  if (imagePaths.length > 0) {
    const { error: storageError } = await supabase.storage
      .from(BUCKET)
      .remove(imagePaths)

    if (storageError) {
      console.error('Project image cleanup error:', storageError)
    }
  }

  // Refresh relevant pages.
  revalidatePath('/admin/dashboard')
  revalidatePath('/admin/dashboard/projects')
  revalidatePath('/portfolio')
  revalidatePath('/portfolio/[slug]', 'page')

  redirect('/admin/dashboard/projects?deleted=1')
}
