import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Icon, { type IconName } from '../components/Icon'
import { gallery, gallerySrc } from '../lib/gallery'

interface Svc {
  name: string
  desc: string
  icon: IconName
}

const summer: Svc[] = [
  { name: 'Mowing', icon: 'mower', desc: 'Precision cuts at the ideal height for a lush, healthy, even lawn.' },
  { name: 'Edging', icon: 'scissors', desc: 'Crisp, defined borders along walks, drives, and beds for a manicured finish.' },
  { name: 'Trimming', icon: 'leaf', desc: 'Detailed string-trimming around fences, trees, and tight corners the mower misses.' },
  { name: 'De-weeding', icon: 'sparkle', desc: 'Specialized, precision weed removal — available as a standalone individual service.' },
]

const winter: Svc[] = [
  { name: 'Snow removal', icon: 'snowflake', desc: 'Reliable, dependable clearing of drives and walkways after every snowfall.' },
  { name: 'Ice removal', icon: 'shield', desc: 'Careful ice management to keep your property safe and passable all season.' },
  { name: 'Salting', icon: 'sparkle', desc: 'Professional salting of drives and walkways to prevent refreeze and slips.' },
]

function ServiceRow({ items, dark = false }: { items: Svc[]; dark?: boolean }) {
  return (
    <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map((s, i) => (
        <Reveal
          key={s.name}
          delay={i * 80}
          className={`flex gap-4 border-t pt-6 ${dark ? 'border-cream/15' : 'border-forest/10'}`}
        >
          <span
            className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              dark ? 'bg-cream/10 text-gold-light' : 'bg-gold/15 text-gold-dark'
            }`}
          >
            <Icon name={s.icon} size={22} />
          </span>
          <div>
            <h3 className={`font-display text-xl ${dark ? 'text-cream' : 'text-forest'}`}>{s.name}</h3>
            <p className={`mt-1 text-sm leading-relaxed ${dark ? 'text-cream/70' : 'text-forest/70'}`}>
              {s.desc}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function Services() {
  return (
    <>
      {/* Header */}
      <section className="container-x pt-16 pb-4">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">What we do</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
            Year-round care for your castle.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-forest/70">
            From summer's meticulous maintenance to winter's dependable snow and ice
            management, Castle Lawns keeps your property pristine in every season.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <Img
            src={gallerySrc(gallery[0].file)}
            alt={gallery[0].alt}
            caption={gallery[0].caption}
            className="aspect-[21/9] w-full rounded-3xl ring-1 ring-forest/10"
          />
        </Reveal>
      </section>

      {/* Summer */}
      <section className="container-x py-16">
        <Reveal className="flex items-center gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark">
            <Icon name="mower" size={26} />
          </span>
          <div>
            <p className="eyebrow">Summer services</p>
            <h2 className="font-display text-3xl text-forest sm:text-4xl">Mowing, edging, trimming &amp; de-weeding</h2>
          </div>
        </Reveal>
        <ServiceRow items={summer} />
      </section>

      {/* Winter */}
      <section className="stripes-forest bg-forest text-cream">
        <div className="container-x py-16">
          <Reveal className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/10 text-gold-light">
              <Icon name="snowflake" size={26} />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-light">Winter services</p>
              <h2 className="font-display text-3xl sm:text-4xl">Snow &amp; ice removal, salting</h2>
            </div>
          </Reveal>
          <ServiceRow items={winter} dark />
        </div>
      </section>

      {/* Inline next-step (lighter than a full banner) */}
      <section className="container-x py-16">
        <Reveal className="flex flex-col items-start justify-between gap-4 border-t border-forest/10 pt-10 sm:flex-row sm:items-center">
          <p className="max-w-md text-forest/70">
            Not sure which services fit your property? Book a plan or ask Jacob for a
            tailored recommendation.
          </p>
          <div className="flex gap-3">
            <Link to="/book" className="btn-primary px-7 py-3.5">Book now</Link>
            <Link to="/pricing" className="btn-outline px-7 py-3.5">View pricing</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
