import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { coverSize } from '../lib/imageSize'

type Shot = { src: string; alt: string }

export function StudyGallery({ images }: { images: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const current = open === null ? null : images[open]

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
      if (event.key === 'ArrowRight') setOpen((index) => (index === null ? index : (index + 1) % images.length))
      if (event.key === 'ArrowLeft') {
        setOpen((index) => (index === null ? index : (index - 1 + images.length) % images.length))
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, images.length])

  return (
    <>
      <div className="study-hero-gallery">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="study-shot"
            onClick={() => setOpen(index)}
          >
            <img
              src={image.src}
              alt={image.alt}
              width={coverSize(image.src)?.width}
              height={coverSize(image.src)?.height}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              {...(index === 0 ? { fetchPriority: 'high' as const } : {})}
            />
            <span>View</span>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div className="study-lightbox" role="dialog" aria-modal="true" aria-label={current.alt}>
          <button type="button" className="study-lightbox-backdrop" aria-label="Close image" onClick={() => setOpen(null)} />
          <figure>
            <img
              src={current.src}
              alt={current.alt}
              width={coverSize(current.src)?.width}
              height={coverSize(current.src)?.height}
            />
            <figcaption>{current.alt}</figcaption>
          </figure>
          <button type="button" className="study-lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
            <X size={20} />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="study-lightbox-nav is-prev"
                aria-label="Previous image"
                onClick={() => setOpen((open - 1 + images.length) % images.length)}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="study-lightbox-nav is-next"
                aria-label="Next image"
                onClick={() => setOpen((open + 1) % images.length)}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
