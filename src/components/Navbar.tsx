import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Our Work' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/book', label: 'Book' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { customer, isAdmin } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="sticky top-0 z-40">
      {/* Utility bar — real-business contact strip */}
      <div className="hidden bg-forest-dark text-cream/80 md:block">
        <div className="container-x flex items-center justify-between py-2 text-xs">
          <div className="flex items-center gap-6">
            <a href="tel:+12485550123" className="inline-flex items-center gap-2 hover:text-cream">
              <Icon name="phone" size={14} /> (248) 555-0123
            </a>
            <span className="inline-flex items-center gap-2">
              <Icon name="pin" size={14} /> Serving Metro Detroit
            </span>
          </div>
          <span className="inline-flex items-center gap-2 text-cream/70">
            <Icon name="clock" size={14} /> Mon–Sat, 7am–7pm
          </span>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-forest/10 bg-cream/90 shadow-sm backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-x flex items-center justify-between py-4">
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `relative text-sm transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all ${
                    isActive
                      ? 'text-forest after:w-full'
                      : 'text-forest/60 after:w-0 hover:text-forest hover:after:w-full'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            {isAdmin && (
              <Link to="/admin" className="text-sm text-forest/60 transition-colors hover:text-forest">
                Admin
              </Link>
            )}
            {customer ? (
              <Link to="/account" className="btn-primary px-6 py-2.5 text-sm">
                My Account
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm text-forest/60 transition-colors hover:text-forest">
                  Log in
                </Link>
                <Link to="/book" className="btn-primary px-6 py-2.5 text-sm">
                  Book Service
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="text-forest lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </nav>

        {open && (
          <div className="container-x pb-6 lg:hidden">
            <div className="card flex flex-col gap-1 p-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive ? 'bg-forest/5 text-forest font-medium' : 'text-forest/60 hover:text-forest'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-2">
                {customer ? (
                  <Link to="/account" onClick={() => setOpen(false)} className="btn-primary flex-1 px-4 py-2.5 text-sm">
                    My Account
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setOpen(false)} className="btn-outline flex-1 px-4 py-2.5 text-sm">
                      Log in
                    </Link>
                    <Link to="/book" onClick={() => setOpen(false)} className="btn-primary flex-1 px-4 py-2.5 text-sm">
                      Book
                    </Link>
                  </>
                )}
              </div>
              {isAdmin && (
                <Link to="/admin" onClick={() => setOpen(false)} className="mt-2 rounded-lg px-3 py-2 text-sm text-forest/60">
                  Admin dashboard
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  )
}
