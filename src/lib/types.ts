/**
 * Shared domain types + a lightweight Supabase Database typing.
 * Kept in sync with supabase/schema.sql.
 */

export type PlanType = 'one-time' | 'weekly' | 'bi-weekly' | 'monthly'
export type LawnSize = 'small' | 'medium' | 'large'

export type ServiceStatus =
  | 'complete'
  | 'rescheduled'
  | 'cancelled'
  | 'incomplete'

export type BookingStatus =
  | 'scheduled'
  | 'complete'
  | 'rescheduled'
  | 'cancelled'
  | 'incomplete'

export type Season = 'summer' | 'winter'

export interface Customer {
  id: string
  user_id: string | null
  name: string
  email: string
  phone: string | null
  address: string | null
  plan_type: PlanType
  lawn_size: LawnSize
  active: boolean
  service_count: number
  created_at: string
}

export interface ServiceRecord {
  id: string
  customer_id: string
  service_date: string
  service_count: number
  status: ServiceStatus
  discount_applied: boolean
  notes: string | null
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  message: string
  topic: 'general' | 'pricing' | 'service' | 'other'
  handled: boolean
  created_at: string
}

export interface Availability {
  id: string
  day: string // ISO date (YYYY-MM-DD)
  status: 'open' | 'blocked'
  note: string | null
}

export interface Booking {
  id: string
  customer_id: string | null
  customer_name: string
  plan_type: PlanType
  service_date: string // ISO date
  slot: string // e.g. "09:00"
  recurring: boolean
  status: BookingStatus
  created_at: string
}

export interface Review {
  id: string
  author: string
  location: string | null
  rating: number
  body: string
  status: 'pending' | 'published'
  created_at: string
}

/** Minimal Database shape for supabase-js typing. */
export interface Database {
  public: {
    Tables: {
      customers: { Row: Customer; Insert: Partial<Customer>; Update: Partial<Customer> }
      service_history: {
        Row: ServiceRecord
        Insert: Partial<ServiceRecord>
        Update: Partial<ServiceRecord>
      }
      leads: { Row: Lead; Insert: Partial<Lead>; Update: Partial<Lead> }
      availability: {
        Row: Availability
        Insert: Partial<Availability>
        Update: Partial<Availability>
      }
      bookings: { Row: Booking; Insert: Partial<Booking>; Update: Partial<Booking> }
      reviews: { Row: Review; Insert: Partial<Review>; Update: Partial<Review> }
    }
  }
}

/** Pricing grid — rough estimates, may vary by scope and time. */
export const PRICING: Record<PlanType, Record<LawnSize, number>> = {
  'one-time': { small: 75, medium: 110, large: 145 },
  weekly: { small: 45, medium: 70, large: 100 },
  'bi-weekly': { small: 55, medium: 80, large: 120 },
  monthly: { small: 70, medium: 100, large: 140 },
}

export const PLAN_LABELS: Record<PlanType, string> = {
  'one-time': 'One-time',
  weekly: 'Weekly',
  'bi-weekly': 'Bi-weekly',
  monthly: 'Monthly',
}

export const SIZE_LABELS: Record<LawnSize, string> = {
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
}
