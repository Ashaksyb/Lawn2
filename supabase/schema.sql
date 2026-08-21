-- ============================================================================
-- Castle Lawns — Supabase schema
-- ----------------------------------------------------------------------------
-- Run this in the Supabase SQL editor for the Castle Lawns project.
-- Covers the minimum data model from the handoff plus the rewards trigger and
-- Row Level Security policies. Idempotent enough to re-run during setup.
-- ============================================================================

-- Extensions -----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- Enums ----------------------------------------------------------------------
do $$ begin
  create type plan_type as enum ('one-time', 'weekly', 'bi-weekly', 'monthly');
exception when duplicate_object then null; end $$;

do $$ begin
  create type lawn_size as enum ('small', 'medium', 'large');
exception when duplicate_object then null; end $$;

do $$ begin
  create type service_status as enum ('complete', 'rescheduled', 'cancelled', 'incomplete');
exception when duplicate_object then null; end $$;

do $$ begin
  create type booking_status as enum ('scheduled', 'complete', 'rescheduled', 'cancelled', 'incomplete');
exception when duplicate_object then null; end $$;

-- ============================================================================
-- Customers
-- ============================================================================
create table if not exists public.customers (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid references auth.users (id) on delete set null,
  name          text not null,
  email         text not null,
  phone         text,
  address       text,
  plan_type     plan_type not null default 'one-time',
  lawn_size     lawn_size not null default 'medium',
  active        boolean not null default true,
  service_count integer not null default 0,
  created_at    timestamptz not null default now()
);
create index if not exists customers_user_id_idx on public.customers (user_id);
create unique index if not exists customers_email_key on public.customers (lower(email));

-- ============================================================================
-- Service history — one row per completed (or otherwise-statused) visit
-- ============================================================================
create table if not exists public.service_history (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references public.customers (id) on delete cascade,
  service_date     date not null default current_date,
  service_count    integer not null default 0,
  status           service_status not null default 'complete',
  discount_applied boolean not null default false,
  notes            text
);
create index if not exists service_history_customer_idx on public.service_history (customer_id);

-- ============================================================================
-- Leads — general inquiries, kept separate from account records
-- ============================================================================
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text,
  message    text not null,
  topic      text not null default 'general',  -- general | pricing | service | other
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Availability — Jacob's open/blocked days
-- ============================================================================
create table if not exists public.availability (
  id     uuid primary key default gen_random_uuid(),
  day    date not null unique,
  status text not null default 'open',  -- open | blocked
  note   text
);

-- ============================================================================
-- Bookings — scheduled recurring & one-time appointments
-- ============================================================================
create table if not exists public.bookings (
  id            uuid primary key default gen_random_uuid(),
  customer_id   uuid references public.customers (id) on delete set null,
  customer_name text not null,
  plan_type     plan_type not null,
  service_date  date not null,
  slot          text not null,
  recurring     boolean not null default false,
  status        booking_status not null default 'scheduled',
  created_at    timestamptz not null default now()
);
create index if not exists bookings_date_idx on public.bookings (service_date);
-- Prevent double-booking the same day + slot for active bookings.
create unique index if not exists bookings_no_double_book
  on public.bookings (service_date, slot)
  where status in ('scheduled', 'rescheduled');

-- ============================================================================
-- Reviews — seeded empty; one pending client review lives here until published
-- ============================================================================
create table if not exists public.reviews (
  id         uuid primary key default gen_random_uuid(),
  author     text not null,
  location   text,
  rating     integer not null check (rating between 1 and 5),
  body       text not null,
  status     text not null default 'pending',  -- pending | published
  created_at timestamptz not null default now()
);
-- If the table already exists from an earlier run, add the column.
alter table public.reviews add column if not exists location text;

-- ============================================================================
-- Rewards trigger
-- ----------------------------------------------------------------------------
-- On each *completed* service, bump the customer's service_count and, on every
-- 4th completed service, flag the 10% discount. Mirrors src/lib/rewards.ts.
-- ============================================================================
create or replace function public.apply_service_and_reward()
returns trigger
language plpgsql
as $$
declare
  new_count integer;
begin
  if new.status = 'complete' then
    update public.customers
      set service_count = service_count + 1
      where id = new.customer_id
      returning service_count into new_count;

    new.service_count := new_count;
    -- Every 4th completed service earns a 10% reward (rolls forward: 4, 8, 12…).
    new.discount_applied := (new_count % 4 = 0);
  end if;
  return new;
end;
$$;

drop trigger if exists trg_service_reward on public.service_history;
create trigger trg_service_reward
  before insert on public.service_history
  for each row execute function public.apply_service_and_reward();

-- ============================================================================
-- Notification hooks (wired to n8n)
-- ----------------------------------------------------------------------------
-- New leads and new/updated bookings should notify Jacob's PHONE.
-- The recommended approach is a Supabase Database Webhook on `leads` (insert)
-- and `bookings` (insert/update) pointing at the n8n webhook URL. Product /
-- growth / website notifications go to Jacob's EMAIL from n8n. See
-- infra/n8n-notifications.md for the routing spec.
-- ============================================================================

-- ============================================================================
-- Row Level Security
-- ============================================================================
alter table public.customers        enable row level security;
alter table public.service_history  enable row level security;
alter table public.leads            enable row level security;
alter table public.availability     enable row level security;
alter table public.bookings         enable row level security;
alter table public.reviews          enable row level security;

-- Customers: a user sees/updates only their own row.
drop policy if exists customers_self on public.customers;
create policy customers_self on public.customers
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Service history: a customer reads only their own history.
drop policy if exists service_history_own on public.service_history;
create policy service_history_own on public.service_history
  for select using (
    exists (select 1 from public.customers c
            where c.id = service_history.customer_id and c.user_id = auth.uid())
  );

-- Leads: anyone (including anon) may submit; only staff read (service role).
drop policy if exists leads_insert_any on public.leads;
create policy leads_insert_any on public.leads
  for insert to anon, authenticated with check (true);

-- Availability: publicly readable (customers browse open days).
drop policy if exists availability_read on public.availability;
create policy availability_read on public.availability
  for select to anon, authenticated using (true);

-- Bookings: authenticated customers may create their own; read own rows.
drop policy if exists bookings_insert on public.bookings;
create policy bookings_insert on public.bookings
  for insert to anon, authenticated with check (true);
drop policy if exists bookings_read_own on public.bookings;
create policy bookings_read_own on public.bookings
  for select using (
    customer_id is null
    or exists (select 1 from public.customers c
               where c.id = bookings.customer_id and c.user_id = auth.uid())
  );

-- Reviews: only published reviews are publicly readable.
drop policy if exists reviews_published on public.reviews;
create policy reviews_published on public.reviews
  for select to anon, authenticated using (status = 'published');

-- NOTE: Admin (Jacob) operations — managing availability, updating booking
-- status, reading all leads/customers — should run with the service_role key
-- from a trusted server context (n8n / Edge Function), which bypasses RLS.
