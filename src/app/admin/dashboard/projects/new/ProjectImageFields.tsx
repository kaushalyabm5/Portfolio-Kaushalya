'use client'

import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X, UploadCloud } from 'lucide-react'

const MAX_GALLERY_IMAGES = 8

export default function ProjectImageFields() {
  const coverInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [galleryFiles, setGalleryFiles] = useState<File[]>([])
  const [coverPreview, setCoverPreview] = useState('')
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([])

  useEffect(() => {
    if (!coverFile) {
      setCoverPreview('')
      return
    }

    const url = URL.createObjectURL(coverFile)
    setCoverPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [coverFile])

  useEffect(() => {
    const urls = galleryFiles.map((file) => URL.createObjectURL(file))
    setGalleryPreviews(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [galleryFiles])

 function handleGalleryChange(
  event: React.ChangeEvent<HTMLInputElement>
) {
  const selectedFiles = Array.from(event.target.files ?? [])

  const updated = [
    ...galleryFiles,
    ...selectedFiles,
  ].slice(0, MAX_GALLERY_IMAGES)

  const transfer = new DataTransfer()

  updated.forEach((file) => {
    transfer.items.add(file)
  })

  event.target.files = transfer.files
  setGalleryFiles(updated)
}

  function removeGalleryImage(index: number) {
    setGalleryFiles((current) => {
      const updated = current.filter((_, i) => i !== index)

      if (galleryInputRef.current) {
        const transfer = new DataTransfer()
        updated.forEach((file) => transfer.items.add(file))
        galleryInputRef.current.files = transfer.files
      }

      return updated
    })
  }

  return (
    <div className="space-y-8">

      {/* Cover Image */}
      <div>
        <div className="mb-3">
          <h3 className="text-sm font-medium text-white">
            Cover Image
          </h3>
          <p className="mt-1 text-xs text-white/35">
            Main image displayed on your project card and detail page.
          </p>
        </div>

        <input
          ref={coverInputRef}
          type="file"
          name="cover_image"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(event) => {
            setCoverFile(event.target.files?.[0] ?? null)
          }}
        />

        {coverPreview ? (
          <div className="relative max-w-lg overflow-hidden rounded-2xl border border-purple-400/25 bg-black/40">
            <img
              src={coverPreview}
              alt="Cover image preview"
              className="aspect-video w-full object-cover"
            />

            <button
              type="button"
              onClick={() => {
                setCoverFile(null)
                if (coverInputRef.current) {
                  coverInputRef.current.value = ''
                }
              }}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-red-500"
              aria-label="Remove cover image"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            className="flex aspect-video w-full max-w-lg flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/30 text-center transition hover:border-purple-400/40 hover:bg-purple-500/[0.04]"
          >
            <ImagePlus size={28} className="mb-3 text-purple-300" />
            <span className="text-sm font-medium text-white/75">
              Choose Cover Image
            </span>
            <span className="mt-2 text-xs text-white/35">
              JPG, PNG or WEBP · Maximum 5 MB
            </span>
          </button>
        )}
      </div>

      {/* Gallery Images */}
      <div>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium text-white">
              Gallery Images
            </h3>
            <p className="mt-1 text-xs text-white/35">
              Add additional screenshots or project images.
            </p>
          </div>

          <span className="text-xs text-purple-300">
            {galleryFiles.length} / {MAX_GALLERY_IMAGES} selected
          </span>
        </div>

        <input
          ref={galleryInputRef}
          type="file"
          name="gallery_images"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={handleGalleryChange}
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

          {galleryPreviews.map((preview, index) => (
            <div
              key={`${galleryFiles[index]?.name}-${index}`}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/40"
            >
              <img
                src={preview}
                alt={`Gallery preview ${index + 1}`}
                className="aspect-video w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeGalleryImage(index)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition hover:bg-red-500"
                aria-label={`Remove gallery image ${index + 1}`}
              >
                <X size={15} />
              </button>
            </div>
          ))}

          {galleryFiles.length < MAX_GALLERY_IMAGES && (
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="flex aspect-video flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/30 text-white/40 transition hover:border-purple-400/40 hover:text-purple-300"
            >
              <UploadCloud size={23} />
              <span className="mt-2 text-xs">
                Add Images
              </span>
            </button>
          )}

        </div>

        <p className="mt-3 text-[11px] text-white/30">
          Select up to 8 images. Each image must be JPG, PNG or WEBP and no larger than 5 MB.
        </p>
      </div>

    </div>
  )
}