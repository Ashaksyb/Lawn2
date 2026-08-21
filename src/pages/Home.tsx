import { Link } from 'react-router-dom'
import HeroVideo from '../components/HeroVideo'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import Testimonials from '../components/Testimonials'
import Icon, { type IconName } from '../components/Icon'
import { PRICING } from '../lib/types'

const trust: { icon: IconName; label: string }[] = [
  { icon: 'shield', label: 'Fully insured' },
  { icon: 'pin', label: 'Locally owned' },
  { icon: 'medal', label: 'Satisfaction guaranteed' },
  { icon: 'calendar', label: 'Flexible scheduling' },
]

const steps = [
  {
    n: '01',
    title: 'Tell us about your lawn',
    body: 'Book online or reach out — share your address, lawn size, and how often you want service.',
  },
  {
    n: '02',
    title: 'Jacob sets the schedule',
    body: 'Pick from open days on the calendar. Recurring plans repeat automatically; one-time cleanups book a single visit.',
  },
  {
    n: '03',
    title: 'Come home to a pristine lawn',
    body: 'We mow, edge, and trim with meticulous care. Every visit is logged, and every 4th earns you 10% off.',
  },
]

export default function Home() {
  return (
    <>
      {/* ---------- Cinematic hero ---------- */}
      <section className="relative min-h-[calc(100vh-8rem)] w-full overflow-hidden">
        <HeroVideo />

        <div
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
          style={{ paddingTop: 'calc(6rem - 40px)', paddingBottom: '9rem' }}
        >
          <p className="animate-fade-rise eyebrow">Premium lawn care · Est. 2026 · Metro Detroit</p>

          <h1
            className="animate-fade-rise mt-6 font-display font-normal text-forest text-balance"
            style={{
              fontSize: 'clamp(2.75rem, 8vw, 6rem)',
              lineHeight: 0.98,
              letterSpacing: '-2px',
            }}
          >
            A pristine landscape, within reach for every home.
          </h1>

          <p className="animate-fade-rise-delay mt-7 max-w-xl text-base leading-relaxed text-forest/70 sm:text-lg">
            Meticulous, professional-grade lawn care at a reliable and reasonable
            rate — so your yard stays a lush, worry-free sanctuary all year.
          </p>

          <div className="animate-fade-rise-delay-2 mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Link to="/book" className="btn-primary px-9 py-4 text-base">
              Book Your Service
            </Link>
            <Link to="/pricing" className="link-arrow px-4 py-4 text-base">
              See pricing <Icon name="arrow-right" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="border-y border-forest/10 bg-cream-200/50">
        <div className="container-x grid grid-cols-2 gap-y-6 py-6 md:grid-cols-4">
          {trust.map((t) => (
            <div key={t.label} className="flex items-center justify-center gap-3 text-forest/80">
              <span className="text-gold-dark"><Icon name={t.icon} size={22} /></span>
              <span className="text-sm font-medium">{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Mission / intro (editorial, asymmetric) ---------- */}
      <section className="container-x py-24">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Our promise</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] text-forest sm:text-5xl text-balance">
              Luxury aesthetics, without the premium price tag.
            </h2>
            <Link to="/services" className="link-arrow mt-8 text-base">
              Explore our services <Icon name="arrow-right" size={18} />
            </Link>
          </Reveal>

          <Reveal delay={120} className="space-y-5 leading-relaxed text-forest/75 lg:col-span-7 lg:pt-2">
            <p className="text-lg text-forest/90">
              At Castle Lawns, we believe a pristine, high-end landscape should be
              within reach for every homeowner.
            </p>
            <p>
              Proudly serving Southfield, Oak Park, Royal Oak, Warren, Detroit, and
              the surrounding communities, we're dedicated to redefining lawn care
              through a premium, meticulous experience at a reliable and reasonable
              rate. Established in 2026, we were founded on a simple mission: to
              bring professional-grade excellence to your doorstep.
            </p>
            <p>
              We understand your time is valuable. That's why we offer flexible,
              dependable scheduling — weekly, bi-weekly, and monthly care, along
              with specialized services like precision de-weeding — so your lawn
              stays a lush, worry-free sanctuary.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Services split ---------- */}
      <section className="stripes-soft border-y border-forest/10 py-24">
        <div className="container-x">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Year-round care</p>
            <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
              One team for every season.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="group overflow-hidden rounded-3xl bg-white p-8 shadow-sm ring-1 ring-forest/10 transition-shadow hover:shadow-md sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold-dark">
                <Icon name="mower" size={26} />
              </span>
              <h3 className="mt-6 font-display text-3xl text-forest">Summer</h3>
              <p className="mt-2 text-forest/70">
                Precision mowing, crisp edging, detailed trimming, and specialized
                de-weeding to keep your lawn immaculate.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-forest/80">
                {['Mowing', 'Edging', 'Trimming', 'Precision de-weeding'].map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="text-gold-dark"><Icon name="check" size={16} /></span>{s}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="link-arrow mt-8">Summer services <Icon name="arrow-right" size={16} /></Link>
            </Reveal>

            <Reveal delay={120} className="group overflow-hidden rounded-3xl bg-forest p-8 text-cream shadow-sm transition-shadow hover:shadow-md sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/10 text-gold-light">
                <Icon name="snowflake" size={26} />
              </span>
              <h3 className="mt-6 font-display text-3xl">Winter</h3>
              <p className="mt-2 text-cream/70">
                Dependable snow and ice removal plus salting, so your drive and
                walkways stay safe and clear all season long.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-cream/85">
                {['Snow removal', 'Ice removal', 'Salting'].map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <span className="text-gold-light"><Icon name="check" size={16} /></span>{s}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="mt-8 inline-flex items-center gap-1.5 font-medium text-gold-light hover:text-cream">
                Winter services <Icon name="arrow-right" size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Our work ---------- */}
      <section className="container-x py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="eyebrow">Our work</p>
            <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
              Meticulous details, real properties.
            </h2>
            <p className="mt-4 text-forest/70">
              A look at recent Metro Detroit projects — from golden Hakone grass to
              crisply kept groundcover.
            </p>
          </div>
          <Link to="/gallery" className="link-arrow text-base">
            View the full gallery <Icon name="arrow-right" size={18} />
          </Link>
        </Reveal>

        <div className="mt-12">
          <Gallery limit={3} />
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <Testimonials />

      {/* ---------- How it works ---------- */}
      <section className="container-x py-24">
        <Reveal className="max-w-xl">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Three steps to a worry-free yard.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="relative">
              <span className="font-display text-5xl text-gold/40">{s.n}</span>
              <h3 className="mt-3 font-display text-2xl text-forest">{s.title}</h3>
              <p className="mt-2 text-forest/70">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Rewards band ---------- */}
      <section className="bg-forest-dark stripes-forest text-cream">
        <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[auto_1fr_auto]">
          <Reveal className="flex items-center gap-5">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-gold text-gold-light">
              <Icon name="medal" size={34} />
            </span>
            <div>
              <div className="font-display text-4xl text-cream">10% off</div>
              <div className="text-sm text-cream/60">every 4th service</div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Loyalty that rewards itself.
            </h2>
            <p className="mt-2 max-w-lg text-cream/70">
              Every account earns automatically — no promo codes, ever. It works
              for every plan, including one-time bookings. Create a free account
              and start earning on your very first visit.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <Link to="/signup" className="btn-gold px-8 py-4 text-base">Create account</Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Pricing CTA ---------- */}
      <section className="container-x py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Transparent rates</p>
            <h2 className="mt-4 font-display text-4xl text-forest sm:text-5xl text-balance">
              Care plans from ${PRICING.weekly.small} a visit.
            </h2>
            <p className="mt-4 max-w-md text-forest/70">
              Choose weekly, bi-weekly, monthly, or a one-time cleanup. Prices are
              honest, reasonable estimates — for a precise quote, Jacob follows up
              personally.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/pricing" className="btn-primary px-8 py-4">View pricing grid</Link>
              <Link to="/contact" className="link-arrow">Ask a question <Icon name="arrow-right" size={18} /></Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            {(['weekly', 'bi-weekly', 'monthly', 'one-time'] as const).map((plan) => (
              <div key={plan} className="rounded-2xl border border-forest/10 bg-white/70 p-6">
                <div className="text-sm capitalize text-forest/60">{plan.replace('-', ' ')}</div>
                <div className="mt-2 font-display text-3xl text-forest">
                  ${PRICING[plan].medium}
                </div>
                <div className="text-xs text-forest/50">medium lawn · from</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
