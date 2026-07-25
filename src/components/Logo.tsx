import { Link } from 'react-router-dom'

/**
 * Castle Lawns wordmark + crest.
 * The crest echoes the shield/battlement styling of the provided logo.
 * `variant` switches between the cream-header and dark-footer treatments.
 */
export default function Logo({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark'
  className?: string
}) {
  const text = variant === 'dark' ? 'text-cream' : 'text-forest'
  const sub = variant === 'dark' ? 'text-gold-light' : 'text-gold-dark'

  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <path
          d="M32 6 L54 14 V32 C54 45 44 54 32 58 C20 54 10 45 10 32 V14 Z"
          fill={variant === 'dark' ? '#152A1D' : '#1F3D2B'}
          stroke="#C9A84C"
          strokeWidth="2"
        />
        <path d="M22 25 h4 v-3 h3 v3 h4 v-3 h3 v3 h4 v10 h-18 z" fill="#C9A84C" />
        <path d="M32 47 C30 41 29 37 32 32 C35 37 34 41 32 47 Z" fill="#DcC079" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-2xl tracking-tight ${text}`}>
          Castle Lawns
        </span>
        <span className={`block font-sans text-[0.62rem] uppercase tracking-[0.28em] ${sub}`}>
          Metro Detroit
        </span>
      </span>
    </Link>
  )
}
