import { Link } from 'react-router-dom'
import Logo from './Logo'

const cities = ['Southfield', 'Oak Park', 'Royal Oak', 'Warren', 'Detroit', 'and surrounding communities']

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest-dark text-cream">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo variant="dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            Premium, meticulous lawn care for Metro Detroit — at a reliable and
            reasonable rate. Experience the difference of a professional touch.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-gold-light">
            Established 2026
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li><Link to="/services" className="hover:text-cream">Services</Link></li>
            <li><Link to="/pricing" className="hover:text-cream">Pricing</Link></li>
            <li><Link to="/reviews" className="hover:text-cream">Reviews</Link></li>
            <li><Link to="/book" className="hover:text-cream">Book a service</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Reach us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light">Proudly serving</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            {cities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Castle Lawns. All rights reserved.</p>
          <p>Weekly · Bi-weekly · Monthly · One-time · Seasonal snow &amp; ice</p>
        </div>
      </div>
    </footer>
  )
}
