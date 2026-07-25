import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { demoServiceHistory } from '../lib/demoData'
import { PLAN_LABELS, SIZE_LABELS, type ServiceRecord } from '../lib/types'
import {
  REWARD_INTERVAL,
  rewardsEarned,
  servicesUntilReward,
  rewardProgress,
} from '../lib/rewards'

const statusStyles: Record<ServiceRecord['status'], string> = {
  complete: 'bg-forest/10 text-forest',
  rescheduled: 'bg-gold/20 text-gold-dark',
  cancelled: 'bg-red-100 text-red-700',
  incomplete: 'bg-orange-100 text-orange-700',
}

export default function Account() {
  const { customer, signOut } = useAuth()
  const [history, setHistory] = useState<ServiceRecord[]>([])

  useEffect(() => {
    async function load() {
      if (supabase && customer && customer.id !== 'demo') {
        const { data } = await supabase
          .from('service_history')
          .select('*')
          .eq('customer_id', customer.id)
          .order('service_date', { ascending: false })
        setHistory((data as ServiceRecord[]) ?? [])
      } else {
        setHistory([...demoServiceHistory].reverse())
      }
    }
    void load()
  }, [customer])

  if (!customer) return null

  const count = customer.service_count
  const earned = rewardsEarned(count)
  const untilNext = servicesUntilReward(count)
  const progress = rewardProgress(count)

  return (
    <div className="container-x py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold-dark">My account</p>
          <h1 className="mt-3 font-display text-5xl text-forest">Hello, {customer.name.split(' ')[0]}</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/book" className="btn-primary px-6 py-3 text-sm">Book a service</Link>
          <button className="btn-outline px-6 py-3 text-sm" onClick={() => void signOut()}>Sign out</button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {/* Rewards card */}
        <div className="card p-8 lg:col-span-1">
          <h2 className="font-display text-2xl text-forest">Rewards</h2>
          <p className="mt-1 text-sm text-forest/70">
            10% off every {REWARD_INTERVAL}th completed service — applied automatically.
          </p>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-5xl text-forest">{count}</span>
            <span className="text-sm text-forest/60">completed services</span>
          </div>

          <div className="mt-5">
            <div className="mb-1.5 flex justify-between text-xs text-forest/60">
              <span>Progress to next reward</span>
              <span>{count % REWARD_INTERVAL === 0 && count > 0 ? REWARD_INTERVAL : count % REWARD_INTERVAL}/{REWARD_INTERVAL}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-forest/10">
              <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${progress * 100}%` }} />
            </div>
            <p className="mt-2 text-sm text-forest/70">
              {untilNext === REWARD_INTERVAL && count > 0
                ? 'Your next service earns a 10% reward!'
                : `${untilNext} more ${untilNext === 1 ? 'service' : 'services'} until your next 10% reward.`}
            </p>
          </div>

          <div className="mt-6 rounded-xl bg-gold/15 px-4 py-3 text-sm text-forest">
            <span className="font-display text-2xl text-forest">{earned}</span>{' '}
            reward{earned === 1 ? '' : 's'} earned so far
          </div>
        </div>

        {/* Profile card */}
        <div className="card p-8 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-forest">Profile</h2>
            <span className={`rounded-full px-3 py-1 text-xs ${customer.active ? 'bg-forest/10 text-forest' : 'bg-red-100 text-red-700'}`}>
              {customer.active ? 'Active' : 'Inactive'}
            </span>
          </div>
          <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <Detail label="Name" value={customer.name} />
            <Detail label="Email" value={customer.email} />
            <Detail label="Phone" value={customer.phone ?? '—'} />
            <Detail label="Address" value={customer.address ?? '—'} />
            <Detail label="Plan" value={PLAN_LABELS[customer.plan_type]} />
            <Detail label="Lawn size" value={SIZE_LABELS[customer.lawn_size]} />
          </dl>
        </div>
      </div>

      {/* Service history */}
      <div className="mt-8 card overflow-hidden">
        <div className="border-b border-forest/10 px-8 py-6">
          <h2 className="font-display text-2xl text-forest">Service history</h2>
          <p className="mt-1 text-sm text-forest/70">Every completed visit is logged and counts toward your rewards.</p>
        </div>
        {history.length === 0 ? (
          <p className="px-8 py-10 text-center text-forest/60">No services logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream-200/60 text-xs uppercase tracking-wide text-forest/60">
                <tr>
                  <th className="px-8 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Reward</th>
                  <th className="px-8 py-3 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/5">
                {history.map((s) => (
                  <tr key={s.id}>
                    <td className="px-8 py-4 text-forest">{s.service_date}</td>
                    <td className="px-4 py-4 text-forest/70">{s.service_count}</td>
                    <td className="px-4 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs capitalize ${statusStyles[s.status]}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {s.discount_applied ? <span className="text-gold-dark font-medium">10% applied</span> : <span className="text-forest/40">—</span>}
                    </td>
                    <td className="px-8 py-4 text-forest/70">{s.notes ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-forest/50">{label}</dt>
      <dd className="mt-1 text-forest">{value}</dd>
    </div>
  )
}
