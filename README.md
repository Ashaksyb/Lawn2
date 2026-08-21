# Castle Lawns

Website + backend for **Castle Lawns**, a premium lawn care business serving
Metro Detroit. Built with **React + Vite + TypeScript + Tailwind CSS**, backed
by **Supabase**, deployed on **Netlify**, with lead/job notifications routed
through **n8n**.

The homepage leads with a **cinematic looping-video hero** (custom fade-in /
fade-out loop) styled to the crest/shield brand — cream, gold, and forest green
with an Instrument Serif + Inter type pairing.

---

## Features

- **Marketing site** — Home (final bio copy), Services (Summer / Winter split),
  Pricing grid, Reviews, Contact.
- **Customer accounts** — signup/login for any customer (including one-time),
  storing name, email, phone, address, plan type, active status.
- **Rewards system** — every account earns automatically; a 10% discount is
  applied on every 4th completed service and re-triggers every 4th thereafter.
  No promo codes. Logic in [`src/lib/rewards.ts`](src/lib/rewards.ts) and a
  matching DB trigger in [`supabase/schema.sql`](supabase/schema.sql).
- **Booking calendar** — customer view shows **open slots only**; recurring
  weekly/bi-weekly/monthly generation plus a separate one-time cleanup path;
  no double-booking against Jacob's availability.
- **Admin dashboard** (`/admin`) — Jacob sets open/blocked days, and jobs
  (which auto-complete by default) can be **rescheduled, cancelled, or marked
  incomplete**; incoming leads are triaged here.
- **AI-assisted lead triage** — the contact assistant answers general questions,
  collects visitor details, and **routes all pricing to Jacob** (never
  auto-quotes).

## Tech stack

| Layer | Choice |
| --- | --- |
| Front-end | React 18, Vite, TypeScript, Tailwind CSS, React Router |
| Auth + DB | Supabase (Postgres, RLS, Auth) |
| Notifications | n8n → SMS (jobs/leads) + email (growth/website) |
| Hosting | Netlify |

## Getting started

```bash
npm install
cp .env.example .env   # fill in Supabase keys (optional for demo)
npm run dev
```

The app runs in **demo mode** without any env vars — Supabase calls are skipped
and local sample data drives the account, booking, and admin views so you can
click through the whole product. A banner indicates demo mode.

### Connect Supabase

1. Create the Supabase project for this client.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor, then
   optionally [`supabase/seed.sql`](supabase/seed.sql).
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (and in
   Netlify's environment variables).
4. Admin access is granted to the emails listed in
   [`src/context/AuthContext.tsx`](src/context/AuthContext.tsx) (`ADMIN_EMAILS`)
   — update these to Jacob's address.

### Deploy to Netlify

`netlify.toml` sets the build (`npm run build` → `dist`) and SPA redirects.
Add the two `VITE_*` env vars in Netlify before deploying.

### Notifications (n8n)

See [`infra/n8n-notifications.md`](infra/n8n-notifications.md) — jobs & leads to
Jacob's **phone**, website/growth items to his **email**, via Supabase database
webhooks into n8n.

## Data model

| Table | Purpose |
| --- | --- |
| `customers` | name, email, phone, address, plan type, active, service_count |
| `service_history` | one row per visit: date, count, status, discount flag |
| `leads` | general inquiries, kept separate from accounts |
| `availability` | Jacob's open/blocked days |
| `bookings` | scheduled recurring & one-time appointments |
| `reviews` | starts empty; one pending client review until published |

## Pricing (rough estimates, may vary by scope & time)

| Plan | Small | Medium | Large |
| --- | --- | --- | --- |
| One-time | $75 | $110 | $145 |
| Weekly | $45 | $70 | $100 |
| Bi-weekly | $55 | $80 | $120 |
| Monthly | $70 | $100 | $140 |

## Brand notes

- **Colors:** cream/white, gold, forest green (see `tailwind.config.js`).
- **Type:** Instrument Serif (display/crest feel) + Inter (body).
- **Imagery:** the hero uses a cinematic video; the client's real project
  photos live in [`public/gallery/`](public/gallery/README.md) and surface on
  the homepage "Our Work" preview, the **Gallery** page, and the Services
  banner. If a referenced file is ever missing, a branded placeholder with the
  caption is shown so the layout is never broken. Filenames + captions live in
  [`src/lib/gallery.ts`](src/lib/gallery.ts).

## Still outstanding from Jacob (tracked, not blocking)

- [x] First client review — George Dobrowitsky (Birmingham Farms), published on
  the Reviews page and featured on the homepage.
- [x] Project photos — 7 real photos live in `public/gallery/`.
- [ ] Initial calendar availability (expected on the 11th — seed reflects this).
- [ ] Business incorporation type (LLC or other) for the footer/legal.
- [ ] Whether to enable online payment setup for subscriptions.
- [ ] Domain purchase decision (Jacob vs SYB Ascend).
```
