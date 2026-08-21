import { Link } from 'react-router-dom'
import Logo from './Logo'
import Icon from './Icon'

const cities = ['Southfield', 'Oak Park', 'Royal Oak', 'Warren', 'Detroit']

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest-dark text-cream">
      {/* CTA ribbon */}
      <div className="border-b border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-6 py-12 text-center md:flex-row md:text-left">
          <h2 className="font-display text-3xl text-cream sm:text-4xl text-balance">
            Ready to experience the difference?
          </h2>
          <div className="flex gap-3">
            <Link to="/book" className="btn-gold px-8 py-3.5">Book a service</Link>
            <Link to="/contact" className="btn-outline border-cream/30 px-8 py-3.5 text-cream hover:bg-cream hover:text-forest">
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo variant="dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            Premium, meticulous lawn care for Metro Detroit — at a reliable and
            reasonable rate. Experience the difference of a professional touch.
          </p>
          <div className="mt-6 space-y-2 text-sm text-cream/80">
            <a href="tel:+12485550123" className="flex items-center gap-3 hover:text-cream">
              <Icon name="phone" size={16} /> (248) 555-0123
            </a>
            <a href="mailto:hello@castlelawns.com" className="flex items-center gap-3 hover:text-cream">
              <Icon name="mail" size={16} /> hello@castlelawns.com
            </a>
            <p className="flex items-center gap-3 text-cream/60">
              <Icon name="clock" size={16} /> Mon–Sat, 7am–7pm
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            <li><Link to="/services" className="hover:text-cream">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-cream">Our work</Link></li>
            <li><Link to="/pricing" className="hover:text-cream">Pricing</Link></li>
            <li><Link to="/reviews" className="hover:text-cream">Reviews</Link></li>
            <li><Link to="/book" className="hover:text-cream">Book a service</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-gold-light">Service area</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/70">
            {cities.map((c) => (
              <li key={c} className="flex items-center gap-2.5">
                <span className="text-gold/60"><Icon name="pin" size={14} /></span>{c}
              </li>
            ))}
            <li className="text-cream/50">& surrounding communities</li>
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
