import { useEffect, useState } from 'react'
import Img from './Img'
import Icon from './Icon'
import Reveal from './Reveal'
import { gallery, gallerySrc, type GalleryItem } from '../lib/gallery'

/**
 * Responsive project gallery with a lightbox.
 * `limit` renders a preview subset (used on the homepage).
 */
export default function Gallery({ limit }: { limit?: number }) {
  const items = limit ? gallery.slice(0, limit) : gallery
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((i) => (i === null ? i : (i + 1) % gallery.length))
      if (e.key === 'ArrowLeft') setActive((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal
            key={item.file}
            delay={(i % 3) * 100}
            className="group cursor-pointer"
          >
            <button
              onClick={() => setActive(i)}
              className="block w-full text-left focus:outline-none"
              aria-label={`View ${item.caption}`}
            >
              <Img
                src={gallerySrc(item.file)}
                alt={item.alt}
                caption={item.caption}
                className="aspect-[4/3] rounded-2xl ring-1 ring-forest/10 transition-shadow group-hover:shadow-lg"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-medium text-forest">{item.caption}</span>
                <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-xs text-gold-dark">{item.tag}</span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/90 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-5 top-5 text-cream/80 hover:text-cream"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            <Icon name="close" size={30} />
          </button>

          <button
            className="absolute left-4 text-cream/70 hover:text-cream sm:left-8"
            onClick={(e) => { e.stopPropagation(); setActive((i) => (i! - 1 + gallery.length) % gallery.length) }}
            aria-label="Previous"
          >
            <span className="inline-block rotate-180"><Icon name="arrow-right" size={30} /></span>
          </button>

          <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Img
              src={gallerySrc(gallery[active].file)}
              alt={gallery[active].alt}
              caption={gallery[active].caption}
              className="max-h-[75vh] rounded-2xl"
              imgClassName="!h-auto max-h-[75vh] w-auto"
            />
            <figcaption className="mt-4 text-center text-cream/80">
              {gallery[active].caption}
              <span className="mx-2 text-cream/40">·</span>
              <span className="text-cream/50">Metro Detroit</span>
            </figcaption>
          </figure>

          <button
            className="absolute right-4 text-cream/70 hover:text-cream sm:right-8"
            onClick={(e) => { e.stopPropagation(); setActive((i) => (i! + 1) % gallery.length) }}
            aria-label="Next"
          >
            <Icon name="arrow-right" size={30} />
          </button>
        </div>
      )}
    </>
  )
}

export type { GalleryItem }
