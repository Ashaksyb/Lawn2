import { Link } from 'react-router-dom'
import HeroVideo from '../components/HeroVideo'
import { PRICING } from '../lib/types'

const serviceAreas = [
  'Southfield', 'Oak Park', 'Royal Oak', 'Warren', 'Detroit',
]

const pillars = [
  {
    title: 'Meticulous by default',
    body: 'Precision mowing, crisp edging, and detailed trimming on every visit. Professional-grade results that elevate your curb appeal.',
  },
  {
    title: 'Reliable scheduling',
    body: 'Weekly, bi-weekly, and monthly care you can set and forget — plus specialized one-time services like precision de-weeding.',
  },
  {
    title: 'Rewarding loyalty',
    body: 'Every account earns automatically. On every 4th completed service, a 10% discount is applied — no promo codes, no hassle.',
  },
]

export default function Home() {
  return (
    <>
      {/* ---------- Cinematic hero ---------- */}
      <section className="relative min-h-[calc(100vh-6rem)] w-full overflow-hidden">
        <HeroVideo />

        <div
          className="relative z-10 flex flex-col items-center justify-center px-6 text-center"
          style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}
        >
          <span className="animate-fade-rise mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream/60 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-gold-dark backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Premium lawn care · Metro Detroit
          </span>

          <h1
            className="animate-fade-rise max-w-5xl font-display font-normal text-forest"
            style={{
              fontSize: 'clamp(2.75rem, 8vw, 6.5rem)',
              lineHeight: 0.98,
              letterSpacing: '-2.46px',
            }}
          >
            A pristine landscape,{' '}
            <span className="italic text-gold-dark">within reach</span> for{' '}
            <span className="italic text-gold-dark">every home.</span>
          </h1>

          <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-forest/70 sm:text-lg">
            Proudly serving Southfield, Oak Park, Royal Oak, Warren, Detroit, and
            the surrounding communities — redefining lawn care through a premium,
            meticulous experience at a reliable and reasonable rate.
          </p>

          <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-4 sm:flex-row">
            <Link to="/book" className="btn-primary px-14 py-5 text-base">
              Book Your Service
            </Link>
            <Link to="/pricing" className="btn-outline px-10 py-5 text-base">
              View Pricing
            </Link>
          </div>

          <div className="animate-fade-rise-delay-2 mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-forest/50">
            {serviceAreas.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section className="container-x -mt-10 grid gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="card p-8">
            <h3 className="font-display text-2xl text-forest">{p.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-forest/70">{p.body}</p>
          </div>
        ))}
      </section>

      {/* ---------- Bio / mission (final copy) ---------- */}
      <section className="container-x py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold-dark">Our mission</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-forest sm:text-5xl">
              Experience the difference of a professional touch.
            </h2>
          </div>
          <div className="space-y-5 text-forest/75 leading-relaxed">
            <p>
              At Castle Lawns, we believe a pristine, high-end landscape should be
              within reach for every homeowner. Proudly serving the Metro Detroit
              area, including Southfield, Oak Park, Royal Oak, Warren, Detroit, and
              the surrounding communities, we're dedicated to redefining lawn care
              through a premium, meticulous experience at a reliable and reasonable
              rate.
            </p>
            <p>
              Established in 2026, Castle Lawns was founded on a simple mission: to
              bring professional grade excellence and luxury aesthetics to your
              doorstep, without the premium price tag. Whether you need routine
              maintenance or specialized care, our team is committed to consistent,
              top tier results that elevate your property's curb appeal.
            </p>
            <p>
              We understand your time is valuable. That's why we offer flexible,
              dependable scheduling, including weekly, bi-weekly, and monthly care,
              along with specialized individual services like precision de-weeding,
              so your lawn stays a lush, worry-free sanctuary.
            </p>
            <p className="font-display text-2xl text-forest">
              Experience the difference of a professional touch. Experience Castle
              Lawns.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Pricing teaser ---------- */}
      <section className="bg-forest text-cream">
        <div className="container-x py-20 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-light">
            Transparent, reasonable rates
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Care plans from ${PRICING.weekly.small} a visit
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/70">
            Choose weekly, bi-weekly, monthly, or a one-time cleanup. Every plan
            earns rewards automatically.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/pricing" className="btn-gold px-10 py-4 text-base">
              See the full pricing grid
            </Link>
            <Link to="/services" className="text-sm text-cream/80 underline-offset-4 hover:underline">
              Explore summer &amp; winter services →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
