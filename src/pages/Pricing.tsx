import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { PRICING, PLAN_LABELS, SIZE_LABELS, type PlanType, type LawnSize } from '../lib/types'
import { REWARD_INTERVAL } from '../lib/rewards'

const plans = Object.keys(PRICING) as PlanType[]
const sizes: LawnSize[] = ['small', 'medium', 'large']

export default function Pricing() {
  return (
    <div className="container-x py-16">
      <Reveal as="header" className="max-w-2xl">
        <p className="eyebrow">Pricing</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
          Premium results, reasonable rates.
        </h1>
        <p className="mt-5 text-lg text-forest/70 leading-relaxed">
          The prices below are honest estimates and may vary by scope of work and
          time on site. For a precise quote, reach out and Jacob will follow up
          personally.
        </p>
      </Reveal>

      {/* Grid — desktop table */}
      <div className="mt-12 hidden overflow-hidden rounded-2xl border border-forest/10 md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-forest text-cream">
              <th className="px-6 py-5 font-display text-lg font-normal">Plan</th>
              {sizes.map((s) => (
                <th key={s} className="px-6 py-5 font-display text-lg font-normal">
                  {SIZE_LABELS[s]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plans.map((plan, i) => (
              <tr key={plan} className={i % 2 === 0 ? 'bg-white/60' : 'bg-cream-200/50'}>
                <td className="px-6 py-5 font-medium text-forest">{PLAN_LABELS[plan]}</td>
                {sizes.map((s) => (
                  <td key={s} className="px-6 py-5 text-forest/80">
                    <span className="font-display text-2xl text-forest">${PRICING[plan][s]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Grid — mobile cards */}
      <div className="mt-10 grid gap-4 md:hidden">
        {plans.map((plan) => (
          <div key={plan} className="card p-6">
            <h3 className="font-display text-2xl text-forest">{PLAN_LABELS[plan]}</h3>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {sizes.map((s) => (
                <div key={s} className="rounded-xl bg-cream-200/60 py-3">
                  <div className="text-xs uppercase tracking-wide text-forest/60">{SIZE_LABELS[s]}</div>
                  <div className="font-display text-xl text-forest">${PRICING[plan][s]}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-forest/60">
        * Rough estimates only. Final pricing may vary by scope of work and time on site.
      </p>

      {/* Rewards callout */}
      <div className="mt-12 grid gap-6 rounded-3xl bg-gold/15 p-8 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-forest-dark">
          <Icon name="medal" size={30} />
        </div>
        <div>
          <h2 className="font-display text-2xl text-forest">Every account earns rewards</h2>
          <p className="mt-1 text-sm leading-relaxed text-forest/75">
            No promo codes needed. On every {REWARD_INTERVAL}th completed service,
            a 10% discount is automatically applied — for every plan type, including
            one-time bookings. Create a free account to start earning.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Link to="/book" className="btn-primary px-10 py-4">Book a service</Link>
        <Link to="/contact" className="btn-outline px-10 py-4">Ask about a custom quote</Link>
      </div>
    </div>
  )
}
