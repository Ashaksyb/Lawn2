import { useState } from 'react'
import Icon from './Icon'

/**
 * Image with a tasteful branded fallback.
 *
 * Real project photos live in /public/gallery. Until a given file is present
 * (or if it fails to load), we render an on-brand striped placeholder with the
 * caption instead of a broken image — so the layout always looks intentional.
 * Drop the real .jpg into public/gallery with the matching filename and it
 * appears automatically, no code change needed.
 */
export default function Img({
  src,
  alt,
  caption,
  className = '',
  imgClassName = '',
}: {
  src: string
  alt: string
  caption?: string
  className?: string
  imgClassName?: string
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-cream-200 ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="stripes-soft flex h-full w-full flex-col items-center justify-center gap-2 bg-forest/5 p-6 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
            <Icon name="leaf" size={22} />
          </span>
          <span className="text-xs font-medium text-forest/50">
            {caption ?? 'Project photo coming soon'}
          </span>
        </div>
      )}
    </div>
  )
}
