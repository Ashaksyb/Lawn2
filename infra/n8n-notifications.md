# Castle Lawns — n8n Notification Routing

This document specifies the notification workflow the handoff calls for:

> n8n workflow for notification routing — **phone** for jobs/leads, **email**
> for website/growth items.

## Routing rules

| Event source | Channel | Goes to |
| --- | --- | --- |
| New **lead** (contact form → `leads` insert) | **Phone** (SMS) | Jacob |
| New / changed **booking** (`bookings` insert/update) | **Phone** (SMS) | Jacob |
| Job status change (rescheduled / cancelled / incomplete) | **Phone** (SMS) | Jacob |
| Website, product, and growth notifications (deploys, form of the week, marketing) | **Email** | Jacob |

Pricing conversations are **never** auto-quoted — the AI assistant collects
details and routes the visitor to Jacob, who follows up personally.

## Recommended wiring

1. **Supabase Database Webhooks** (Database → Webhooks) on:
   - `leads` — INSERT → `POST` to the n8n *lead* webhook.
   - `bookings` — INSERT and UPDATE → `POST` to the n8n *booking* webhook.

2. **n8n workflow** (one workflow, two/three webhook triggers):
   - **Lead / Booking / Job triggers** → *Twilio (or similar) SMS node* →
     Jacob's phone. Include name, phone/email, topic/plan, and date/slot.
   - **Growth / website trigger** (called from CI, Netlify deploy hooks, or
     scheduled) → *Email node (SMTP / SendGrid)* → Jacob's inbox.

3. Store the SMS/email provider credentials in n8n, and the n8n webhook URLs in
   Supabase (webhook config) — never in the front-end bundle.

## Front-end integration point

The contact form writes the lead to Supabase directly (RLS allows anonymous
inserts). The database webhook then fans it out — no browser-side secret is
needed. If you prefer the browser to hit n8n directly for the AI assistant,
set `VITE_AI_TRIAGE_URL` and post the transcript there; keep the same routing
rules (pricing → Jacob, jobs/leads → phone).
