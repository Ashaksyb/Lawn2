import type { Availability, Booking, Review, ServiceRecord } from './types'

/**
 * Local demo data used when Supabase env vars are not configured.
 * Lets the full UI (account, booking, admin) be explored before the
 * Supabase project is wired up. Replaced by live queries in production.
 */

// Reviews page is seeded with zero *published* reviews; one is pending
// from a client (per spec).
export const demoReviews: Review[] = [
  {
    id: 'r-pending-1',
    author: 'Pending client review',
    rating: 5,
    body: 'Awaiting Jacob to publish the first client review.',
    status: 'pending',
    created_at: '2026-07-01T00:00:00Z',
  },
]

// A demo customer's service history to illustrate the rewards system.
export const demoServiceHistory: ServiceRecord[] = [
  { id: 's1', customer_id: 'demo', service_date: '2026-05-04', service_count: 1, status: 'complete', discount_applied: false, notes: 'Mow, edge, trim' },
  { id: 's2', customer_id: 'demo', service_date: '2026-05-18', service_count: 2, status: 'complete', discount_applied: false, notes: 'Mow, edge, trim' },
  { id: 's3', customer_id: 'demo', service_date: '2026-06-01', service_count: 3, status: 'complete', discount_applied: false, notes: 'Mow + de-weeding' },
  { id: 's4', customer_id: 'demo', service_date: '2026-06-15', service_count: 4, status: 'complete', discount_applied: true, notes: '4th service — 10% reward applied' },
  { id: 's5', customer_id: 'demo', service_date: '2026-06-29', service_count: 5, status: 'complete', discount_applied: false, notes: 'Mow, edge, trim' },
]

// Jacob's availability — initial availability arrives on the 11th (per spec).
function iso(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export const demoAvailability: Availability[] = [
  { id: 'a1', day: iso(2026, 8, 11), status: 'open', note: 'Initial availability' },
  { id: 'a2', day: iso(2026, 8, 12), status: 'open', note: null },
  { id: 'a3', day: iso(2026, 8, 13), status: 'open', note: null },
  { id: 'a4', day: iso(2026, 8, 14), status: 'blocked', note: 'Personal' },
  { id: 'a5', day: iso(2026, 8, 15), status: 'open', note: null },
  { id: 'a6', day: iso(2026, 8, 18), status: 'open', note: null },
  { id: 'a7', day: iso(2026, 8, 19), status: 'open', note: null },
  { id: 'a8', day: iso(2026, 8, 20), status: 'open', note: null },
]

export const demoBookings: Booking[] = [
  {
    id: 'b1',
    customer_id: 'demo',
    customer_name: 'Demo Customer',
    plan_type: 'bi-weekly',
    service_date: iso(2026, 8, 12),
    slot: '09:00',
    recurring: true,
    status: 'scheduled',
    created_at: '2026-07-20T00:00:00Z',
  },
]

export const TIME_SLOTS = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']
