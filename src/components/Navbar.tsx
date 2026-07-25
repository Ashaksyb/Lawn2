import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/book', label: 'Book' },
  { to: '/contact', label: 'Reach Us' },
]

export default function Navbar() {
  const { customer, isAdmin } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-20">
      <nav className="container-x flex items-center justify-between py-6">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive ? 'text-forest font-medium' : 'text-muted hover:text-forest'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAdmin && (
            <Link to="/admin" className="text-sm text-muted transition-colors hover:text-forest">
              Admin
            </Link>
          )}
          {customer ? (
            <Link to="/account" className="btn-primary px-6 py-2.5 text-sm">
              My Account
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm text-muted transition-colors hover:text-forest">
                Log in
              </Link>
              <Link to="/book" className="btn-primary px-6 py-2.5 text-sm">
                Book Service
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-forest"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden container-x pb-6">
          <div className="card flex flex-col gap-1 p-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive ? 'bg-forest/5 text-forest font-medium' : 'text-muted hover:text-forest'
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
              <Link to="/admin" onClick={() => setOpen(false)} className="mt-2 rounded-lg px-3 py-2 text-sm text-muted">
                Admin dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
