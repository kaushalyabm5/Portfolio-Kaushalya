
'use client'

import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X, UploadCloud } from 'lucide-react'

const MAX_GALLERY_IMAGES = 8

export default function ProjectEditImageFields({
  coverImageUrl,
  galleryImageUrls,
}: {
  coverImageUrl: string | null
  galleryImageUrls: string[]
}) {
  const coverInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [removeCover, setRemoveCover] = useState(false)

  const [existingGallery, setExistingGallery] = useState(galleryImageUrls)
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

    return () => urls.forEach((url) => URL.revokeObjectURL(url))
  }, [galleryFiles])

  function handleGalleryChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const selected = Array.from(event.target.files ?? [])
    const updated = [...galleryFiles, ...selected].slice(
      0,
      MAX_GALLERY_IMAGES - existingGallery.length
    )

    const transfer = new DataTransfer()
    updated.forEach((file) => transfer.items.add(file))

    event.target.files = transfer.files
    setGalleryFiles(updated)
  }

  function removeNewGalleryImage(index: number) {
    const updated = galleryFiles.filter((_, i) => i !== index)
    setGalleryFiles(updated)

    if (galleryInputRef.current) {
      const transfer = new DataTransfer()
      updated.forEach((file) => transfer.items.add(file))
      galleryInputRef.current.files = transfer.files
    }
  }

  function removeExistingGalleryImage(index: number) {
    setExistingGallery((current) =>
      current.filter((_, i) => i !== index)
    )
  }

  return (
    <div className="space-y-8">

      {/* Cover Image */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-white">
          Cover Image
        </h3>

        {coverPreview ? (
          <div className="relative max-w-lg overflow-hidden rounded-2xl border border-purple-400/25">
            <img
              src={coverPreview}
              alt="New cover preview"
              className="aspect-video w-full object-cover"
            />

            <button
              type="button"
              onClick={() => {
                setCoverFile(null)
                setRemoveCover(true)
                if (coverInputRef.current) {
                  coverInputRef.current.value = ''
                }
              }}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white hover:bg-red-500"
              aria-label="Remove new cover"
            >
              <X size={17} />
            </button>
          </div>
        ) : coverImageUrl && !removeCover ? (
          <div className="relative max-w-lg overflow-hidden rounded-2xl border border-purple-400/25">
            <img
              src={coverImageUrl}
              alt="Current cover"
              className="aspect-video w-full object-cover"
            />

            <button
              type="button"
              onClick={() => {
                setRemoveCover(true)
              }}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white hover:bg-red-500"
              aria-label="Remove current cover"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            className="flex aspect-video w-full max-w-lg flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-black/30 text-white/50 hover:border-purple-400/40"
          >
            <ImagePlus size={28} className="mb-3 text-purple-300" />
            <span className="text-sm">Choose Cover Image</span>
          </button>
        )}

        <input
          ref={coverInputRef}
          type="file"
          name="cover_image"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(event) => {
            setCoverFile(event.target.files?.[0] ?? null)
            setRemoveCover(false)
          }}
        />

        <input
          type="checkbox"
          name="remove_cover_image"
          checked={removeCover}
          readOnly
          className="hidden"
        />

        {removeCover && (
          <p className="mt-2 text-xs text-red-400">
            Current cover image will be removed.
          </p>
        )}
      </div>

      {/* Existing Gallery */}
      <div>
        <h3 className="mb-3 text-sm font-medium text-white">
          Existing Gallery Images
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {existingGallery.map((url, index) => (
            <div
              key={url}
              className="relative overflow-hidden rounded-xl border border-white/10"
            >
              <img
                src={url}
                alt={`Existing gallery ${index + 1}`}
                className="aspect-video w-full object-cover"
              />

              <input
                type="hidden"
                name="existing_gallery_images"
                value={url}
              />

              <button
                type="button"
                onClick={() => removeExistingGalleryImage(index)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white hover:bg-red-500"
                aria-label="Remove gallery image"
              >
                <X size={15} />
              </button>
            </div>
          ))}

          {existingGallery.length === 0 && (
            <p className="col-span-full text-xs text-white/35">
              No existing gallery images.
            </p>
          )}
        </div>
      </div>

      {/* New Gallery */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-white">
            Add New Gallery Images
          </h3>

          <span className="text-xs text-purple-300">
            {existingGallery.length + galleryFiles.length} / 8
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
            <div key={`${galleryFiles[index]?.name}-${index}`} className="relative overflow-hidden rounded-xl border border-white/10">
              <img
                src={preview}
                alt={`New gallery ${index + 1}`}
                className="aspect-video w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeNewGalleryImage(index)}
                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white hover:bg-red-500"
                aria-label="Remove new image"
              >
                <X size={15} />
              </button>
            </div>
          ))}

          {existingGallery.length + galleryFiles.length < MAX_GALLERY_IMAGES && (
            <button
              type="button"
              onClick={() => galleryInputRef.current?.click()}
              className="flex aspect-video flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/30 text-white/40 hover:border-purple-400/40 hover:text-purple-300"
            >
              <UploadCloud size={23} />
              <span className="mt-2 text-xs">Add Images</span>
            </button>
          )}
        </div>

        <p className="mt-3 text-[11px] text-white/30">
          Maximum 8 gallery images in total. Each image must be JPG, PNG or WEBP and no larger than 5 MB.
        </p>
      </div>
    </div>
  )
}
