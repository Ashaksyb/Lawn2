import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { demoAvailability, demoBookings, TIME_SLOTS } from '../lib/demoData'
import {
  PLAN_LABELS,
  type Availability,
  type Booking,
  type BookingStatus,
  type Lead,
} from '../lib/types'

type Tab = 'calendar' | 'jobs' | 'leads'

function prettyDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

export default function Admin() {
  const [tab, setTab] = useState<Tab>('jobs')
  const [availability, setAvailability] = useState<Availability[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [leads, setLeads] = useState<Lead[]>([])
  const [newDay, setNewDay] = useState('')

  useEffect(() => {
    async function load() {
      if (supabase) {
        const [{ data: a }, { data: b }, { data: l }] = await Promise.all([
          supabase.from('availability').select('*').order('day'),
          supabase.from('bookings').select('*').order('service_date'),
          supabase.from('leads').select('*').order('created_at', { ascending: false }),
        ])
        setAvailability((a as Availability[]) ?? [])
        setBookings((b as Booking[]) ?? [])
        setLeads((l as Lead[]) ?? [])
      } else {
        setAvailability(demoAvailability)
        setBookings(demoBookings)
        setLeads([])
      }
    }
    void load()
  }, [])

  // ---- Availability actions ----
  async function toggleDay(a: Availability) {
    const next = a.status === 'open' ? 'blocked' : 'open'
    setAvailability((cur) => cur.map((x) => (x.id === a.id ? { ...x, status: next } : x)))
    if (supabase) await supabase.from('availability').update({ status: next }).eq('id', a.id)
  }

  async function addDay() {
    if (!newDay) return
    const row = { day: newDay, status: 'open' as const, note: null }
    if (supabase) {
      const { data } = await supabase.from('availability').insert(row).select().single()
      if (data) setAvailability((cur) => [...cur, data as Availability].sort((x, y) => x.day.localeCompare(y.day)))
    } else {
      setAvailability((cur) =>
        [...cur, { ...row, id: `a-${newDay}` }].sort((x, y) => x.day.localeCompare(y.day)),
      )
    }
    setNewDay('')
  }

  // ---- Job actions: reschedule / cancel / mark incomplete ----
  async function setJobStatus(b: Booking, status: BookingStatus, service_date?: string) {
    const patch: Partial<Booking> = { status, ...(service_date ? { service_date } : {}) }
    setBookings((cur) => cur.map((x) => (x.id === b.id ? { ...x, ...patch } : x)))
    if (supabase) await supabase.from('bookings').update(patch).eq('id', b.id)
  }

  async function reschedule(b: Booking) {
    const date = window.prompt('Reschedule to (YYYY-MM-DD):', b.service_date)
    if (date) await setJobStatus(b, 'rescheduled', date)
  }

  async function markLeadHandled(l: Lead) {
    setLeads((cur) => cur.map((x) => (x.id === l.id ? { ...x, handled: true } : x)))
    if (supabase) await supabase.from('leads').update({ handled: true }).eq('id', l.id)
  }

  return (
    <div className="container-x py-16">
      <header>
        <p className="text-xs uppercase tracking-[0.28em] text-gold-dark">Admin</p>
        <h1 className="mt-3 font-display text-5xl text-forest">Jacob's dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm text-forest/70">
          Manage your calendar availability, job statuses, and incoming leads.
          Jobs auto-complete by default — use the controls to reschedule, cancel,
          or mark a job incomplete.
        </p>
      </header>

      <div className="mt-8 flex gap-2 border-b border-forest/10">
        {(['jobs', 'calendar', 'leads'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-5 py-3 text-sm capitalize transition-colors ${
              tab === t ? 'border-gold text-forest font-medium' : 'border-transparent text-forest/50 hover:text-forest'
            }`}
          >
            {t === 'jobs' ? 'Jobs & bookings' : t}
          </button>
        ))}
      </div>

      {/* ---- Jobs ---- */}
      {tab === 'jobs' && (
        <div className="mt-8 card overflow-hidden">
          {bookings.length === 0 ? (
            <p className="px-8 py-12 text-center text-forest/60">No bookings yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-cream-200/60 text-xs uppercase tracking-wide text-forest/60">
                  <tr>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Plan</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Time</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/5">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="px-6 py-4 text-forest">{b.customer_name}</td>
                      <td className="px-4 py-4 text-forest/70">
                        {PLAN_LABELS[b.plan_type]}{b.recurring ? ' · recurring' : ''}
                      </td>
                      <td className="px-4 py-4 text-forest/70">{prettyDate(b.service_date)}</td>
                      <td className="px-4 py-4 text-forest/70">{b.slot}</td>
                      <td className="px-4 py-4">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          <ActionBtn onClick={() => void reschedule(b)}>Reschedule</ActionBtn>
                          <ActionBtn onClick={() => void setJobStatus(b, 'incomplete')}>Incomplete</ActionBtn>
                          <ActionBtn danger onClick={() => void setJobStatus(b, 'cancelled')}>Cancel</ActionBtn>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ---- Calendar / availability ---- */}
      {tab === 'calendar' && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto]">
          <div className="card p-6">
            <h2 className="font-display text-2xl text-forest">Your availability</h2>
            <p className="mt-1 text-sm text-forest/70">
              Toggle a day between open and blocked. Customers only see open days
              with free slots ({TIME_SLOTS.length} slots per open day).
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {availability.map((a) => (
                <button
                  key={a.id}
                  onClick={() => void toggleDay(a)}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    a.status === 'open' ? 'border-forest/20 bg-forest/5' : 'border-red-200 bg-red-50'
                  }`}
                >
                  <div className="font-medium text-forest">{prettyDate(a.day)}</div>
                  <div className={`mt-1 text-xs capitalize ${a.status === 'open' ? 'text-forest/60' : 'text-red-600'}`}>
                    {a.status}
                  </div>
                  {a.note && <div className="mt-1 text-xs text-forest/50">{a.note}</div>}
                </button>
              ))}
              {availability.length === 0 && (
                <p className="col-span-full text-sm text-forest/60">No days added yet.</p>
              )}
            </div>
          </div>

          <div className="card h-fit p-6">
            <h3 className="font-display text-xl text-forest">Add an open day</h3>
            <input type="date" className="field mt-4" value={newDay} onChange={(e) => setNewDay(e.target.value)} />
            <button onClick={() => void addDay()} className="btn-primary mt-3 w-full px-6 py-3 text-sm">
              Add day
            </button>
          </div>
        </div>
      )}

      {/* ---- Leads ---- */}
      {tab === 'leads' && (
        <div className="mt-8 space-y-4">
          {leads.length === 0 ? (
            <div className="card p-12 text-center text-forest/60">
              No leads yet. New contact-form submissions appear here and are pushed
              to your phone via the notification workflow.
            </div>
          ) : (
            leads.map((l) => (
              <div key={l.id} className="card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl text-forest">{l.name}</h3>
                      <span className={`rounded-full px-2.5 py-1 text-xs capitalize ${l.topic === 'pricing' ? 'bg-gold/20 text-gold-dark' : 'bg-forest/10 text-forest'}`}>
                        {l.topic}
                      </span>
                      {l.handled && <span className="rounded-full bg-forest/10 px-2.5 py-1 text-xs text-forest">Handled</span>}
                    </div>
                    <p className="mt-1 text-sm text-forest/60">{l.email}{l.phone ? ` · ${l.phone}` : ''}</p>
                    <p className="mt-3 text-sm text-forest/80">{l.message}</p>
                  </div>
                  {!l.handled && (
                    <button onClick={() => void markLeadHandled(l)} className="btn-outline px-4 py-2 text-sm">
                      Mark handled
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: BookingStatus }) {
  const styles: Record<BookingStatus, string> = {
    scheduled: 'bg-blue-100 text-blue-700',
    complete: 'bg-forest/10 text-forest',
    rescheduled: 'bg-gold/20 text-gold-dark',
    cancelled: 'bg-red-100 text-red-700',
    incomplete: 'bg-orange-100 text-orange-700',
  }
  return <span className={`rounded-full px-2.5 py-1 text-xs capitalize ${styles[status]}`}>{status}</span>
}

function ActionBtn({ children, onClick, danger }: { children: React.ReactNode; onClick: () => void; danger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
        danger ? 'border-red-200 text-red-600 hover:bg-red-50' : 'border-forest/20 text-forest hover:bg-forest/5'
      }`}
    >
      {children}
    </button>
  )
}
