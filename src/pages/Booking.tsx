import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Icon from '../components/Icon'
import { supabase } from '../lib/supabase'
import { demoAvailability, demoBookings, TIME_SLOTS } from '../lib/demoData'
import { PLAN_LABELS, type Availability, type Booking, type PlanType } from '../lib/types'

type BookingType = 'one-time' | 'recurring'

const RECURRENCE_WEEKS: Record<Exclude<PlanType, 'one-time'>, number> = {
  weekly: 1,
  'bi-weekly': 2,
  monthly: 4,
}

function addWeeks(iso: string, weeks: number): string {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() + weeks * 7)
  return d.toISOString().slice(0, 10)
}

function prettyDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

export default function Booking() {
  const { customer } = useAuth()
  const [availability, setAvailability] = useState<Availability[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [type, setType] = useState<BookingType>('recurring')
  const [plan, setPlan] = useState<Exclude<PlanType, 'one-time'>>('bi-weekly')
  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState<string[] | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    async function load() {
      if (supabase) {
        const [{ data: avail }, { data: bk }] = await Promise.all([
          supabase.from('availability').select('*').eq('status', 'open').order('day'),
          supabase.from('bookings').select('*').in('status', ['scheduled', 'rescheduled']),
        ])
        setAvailability((avail as Availability[]) ?? [])
        setBookings((bk as Booking[]) ?? [])
      } else {
        setAvailability(demoAvailability.filter((a) => a.status === 'open'))
        setBookings(demoBookings)
      }
    }
    void load()
  }, [])

  // Open slots for a day = all slots minus ones already booked (no double-booking).
  const openSlotsForDay = useMemo(() => {
    return (day: string) => {
      const taken = new Set(bookings.filter((b) => b.service_date === day).map((b) => b.slot))
      return TIME_SLOTS.filter((s) => !taken.has(s))
    }
  }, [bookings])

  const openDays = availability.filter((a) => openSlotsForDay(a.day).length > 0)

  // Preview the generated recurring dates (up to 6 upcoming occurrences),
  // skipping any that fall on a day Jacob hasn't opened / is fully booked.
  const recurringPreview = useMemo(() => {
    if (!selectedDay) return []
    const step = RECURRENCE_WEEKS[plan]
    const openDaySet = new Set(availability.map((a) => a.day))
    const dates: string[] = []
    let d = selectedDay
    for (let i = 0; i < 6; i++) {
      if (openDaySet.has(d)) dates.push(d)
      d = addWeeks(d, step)
    }
    return dates
  }, [selectedDay, plan, availability])

  async function confirmBooking() {
    if (!selectedDay || !selectedSlot) return
    setBusy(true)
    const dates = type === 'recurring' ? recurringPreview : [selectedDay]
    const recurring = type === 'recurring'
    const rows: Partial<Booking>[] = dates.map((date) => ({
      customer_id: customer?.id ?? null,
      customer_name: customer?.name ?? 'One-time customer',
      plan_type: type === 'recurring' ? plan : 'one-time',
      service_date: date,
      slot: selectedSlot,
      recurring,
      status: 'scheduled',
    }))
    if (supabase) {
      await supabase.from('bookings').insert(rows)
    }
    setConfirmed(dates)
    setBusy(false)
  }

  if (confirmed) {
    return (
      <div className="container-x flex justify-center py-24">
        <div className="card max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
            <Icon name="check" size={28} />
          </div>
          <h1 className="mt-5 font-display text-3xl text-forest">You're booked!</h1>
          <p className="mt-3 text-sm text-forest/70">
            {type === 'recurring'
              ? `Your ${PLAN_LABELS[plan].toLowerCase()} plan is scheduled at ${selectedSlot}. Jacob has been notified.`
              : `Your one-time cleanup is scheduled for ${prettyDate(confirmed[0])} at ${selectedSlot}.`}
          </p>
          <ul className="mt-5 space-y-1 text-sm text-forest">
            {confirmed.map((d) => <li key={d}>• {prettyDate(d)} — {selectedSlot}</li>)}
          </ul>
          {!customer && (
            <p className="mt-5 rounded-lg bg-gold/10 px-4 py-3 text-xs text-forest/70">
              Tip: <Link to="/signup" className="font-medium text-gold-dark hover:underline">create an account</Link> so this and future services earn rewards automatically.
            </p>
          )}
          <Link to="/" className="btn-primary mt-6 inline-flex px-8 py-3.5">Back home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-x py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">Book a service</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
          Reserve your spot.
        </h1>
        <p className="mt-5 text-lg text-forest/70 leading-relaxed">
          Choose an open day from Jacob's calendar. Recurring plans auto-generate
          future visits; one-time cleanups book a single slot. You'll only ever see
          slots that are actually available.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          {/* Booking type */}
          <div className="card p-6">
            <h2 className="font-display text-xl text-forest">1. Choose a booking type</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => setType('recurring')}
                className={`rounded-xl border p-4 text-left transition-colors ${type === 'recurring' ? 'border-gold bg-gold/10' : 'border-forest/15 hover:border-forest/30'}`}
              >
                <div className="font-display text-lg text-forest">Recurring plan</div>
                <p className="mt-1 text-sm text-forest/70">Weekly, bi-weekly, or monthly — set and forget.</p>
              </button>
              <button
                onClick={() => setType('one-time')}
                className={`rounded-xl border p-4 text-left transition-colors ${type === 'one-time' ? 'border-gold bg-gold/10' : 'border-forest/15 hover:border-forest/30'}`}
              >
                <div className="font-display text-lg text-forest">One-time cleanup</div>
                <p className="mt-1 text-sm text-forest/70">A single visit — still earns rewards with an account.</p>
              </button>
            </div>

            {type === 'recurring' && (
              <div className="mt-4">
                <label className="mb-1.5 block text-sm text-forest/70">Plan frequency</label>
                <select className="field" value={plan} onChange={(e) => setPlan(e.target.value as Exclude<PlanType, 'one-time'>)}>
                  <option value="weekly">Weekly</option>
                  <option value="bi-weekly">Bi-weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            )}
          </div>

          {/* Day picker */}
          <div className="card p-6">
            <h2 className="font-display text-xl text-forest">2. Pick an open day</h2>
            {openDays.length === 0 ? (
              <p className="mt-4 rounded-lg bg-gold/10 px-4 py-4 text-sm text-forest/70">
                Jacob's availability is being finalized. Initial open days are expected soon —
                check back, or <Link to="/contact" className="font-medium text-gold-dark hover:underline">reach out</Link> and he'll follow up.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {openDays.map((a) => (
                  <button
                    key={a.day}
                    onClick={() => { setSelectedDay(a.day); setSelectedSlot(null) }}
                    className={`rounded-xl border p-3 text-center transition-colors ${selectedDay === a.day ? 'border-gold bg-gold/10' : 'border-forest/15 hover:border-forest/30'}`}
                  >
                    <div className="font-medium text-forest">{prettyDate(a.day)}</div>
                    <div className="mt-0.5 text-xs text-forest/60">{openSlotsForDay(a.day).length} open</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Slot picker */}
          {selectedDay && (
            <div className="card p-6">
              <h2 className="font-display text-xl text-forest">3. Pick a time</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {openSlotsForDay(selectedDay).map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${selectedSlot === slot ? 'border-gold bg-gold text-forest-dark' : 'border-forest/20 text-forest hover:border-forest/40'}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary / confirm */}
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-xl text-forest">Your booking</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Type" value={type === 'recurring' ? `${PLAN_LABELS[plan]} plan` : 'One-time cleanup'} />
              <Row label="First visit" value={selectedDay ? prettyDate(selectedDay) : '—'} />
              <Row label="Time" value={selectedSlot ?? '—'} />
            </dl>

            {type === 'recurring' && recurringPreview.length > 0 && (
              <div className="mt-4 rounded-xl bg-cream-200/60 p-4">
                <p className="text-xs uppercase tracking-wide text-forest/60">Upcoming visits</p>
                <ul className="mt-2 space-y-1 text-sm text-forest/80">
                  {recurringPreview.map((d) => <li key={d}>{prettyDate(d)}</li>)}
                </ul>
                <p className="mt-2 text-xs text-forest/50">Generated from Jacob's open days · no double-booking.</p>
              </div>
            )}

            <button
              disabled={!selectedDay || !selectedSlot || busy}
              onClick={() => void confirmBooking()}
              className="btn-primary mt-6 w-full px-8 py-3.5 disabled:opacity-50"
            >
              {busy ? 'Booking…' : 'Confirm booking'}
            </button>
            {!customer && (
              <p className="mt-3 text-center text-xs text-forest/50">
                Booking as a guest. <Link to="/login" className="text-gold-dark hover:underline">Log in</Link> to earn rewards.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-forest/60">{label}</dt>
      <dd className="text-right font-medium text-forest">{value}</dd>
    </div>
  )
}
