import { Link } from 'react-router-dom'

interface Svc {
  name: string
  desc: string
}

const summer: Svc[] = [
  { name: 'Mowing', desc: 'Precision cuts at the ideal height for a lush, healthy, even lawn.' },
  { name: 'Edging', desc: 'Crisp, defined borders along walks, drives, and beds for a manicured finish.' },
  { name: 'Trimming', desc: 'Detailed string-trimming around fences, trees, and tight corners the mower misses.' },
  { name: 'De-weeding', desc: 'Specialized, precision weed removal — available as a standalone individual service.' },
]

const winter: Svc[] = [
  { name: 'Snow removal', desc: 'Reliable, dependable clearing of drives and walkways after every snowfall.' },
  { name: 'Ice removal', desc: 'Careful ice management to keep your property safe and passable all season.' },
  { name: 'Salting', desc: 'Professional salting of drives and walkways to prevent refreeze and slips.' },
]

function ServiceColumn({
  season, tagline, items, accent,
}: {
  season: string
  tagline: string
  items: Svc[]
  accent: 'gold' | 'forest'
}) {
  return (
    <div className="card overflow-hidden">
      <div className={`px-8 py-8 ${accent === 'forest' ? 'bg-forest text-cream' : 'bg-gold/15 text-forest'}`}>
        <p className={`text-xs uppercase tracking-[0.28em] ${accent === 'forest' ? 'text-gold-light' : 'text-gold-dark'}`}>
          {season}
        </p>
        <h2 className="mt-2 font-display text-3xl">{tagline}</h2>
      </div>
      <ul className="divide-y divide-forest/10">
        {items.map((s) => (
          <li key={s.name} className="flex gap-4 px-8 py-5">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold" />
            <div>
              <h3 className="font-display text-xl text-forest">{s.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-forest/70">{s.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Services() {
  return (
    <div className="container-x py-16">
      <header className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-dark">What we do</p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-forest">
          Year-round care for your <span className="italic text-gold-dark">castle</span>.
        </h1>
        <p className="mt-5 text-forest/70 leading-relaxed">
          From summer's meticulous maintenance to winter's dependable snow and ice
          management, Castle Lawns keeps your property pristine in every season.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <ServiceColumn
          season="Summer services"
          tagline="Mowing, edging, trimming & de-weeding"
          items={summer}
          accent="gold"
        />
        <ServiceColumn
          season="Winter services"
          tagline="Snow & ice removal, salting"
          items={winter}
          accent="forest"
        />
      </div>

      <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-forest px-8 py-10 text-cream sm:flex-row">
        <div>
          <h2 className="font-display text-2xl">Ready for a worry-free lawn?</h2>
          <p className="mt-1 text-sm text-cream/70">
            Book a recurring plan or a one-time cleanup in minutes.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/book" className="btn-gold px-8 py-3.5">Book now</Link>
          <Link to="/pricing" className="btn-outline border-cream/30 px-8 py-3.5 text-cream hover:bg-cream hover:text-forest">
            View pricing
          </Link>
        </div>
      </div>
    </div>
  )
}
