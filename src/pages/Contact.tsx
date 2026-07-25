import { useState } from 'react'
import ContactAssistant from '../components/ContactAssistant'
import Icon, { type IconName } from '../components/Icon'
import { supabase } from '../lib/supabase'
import type { Lead } from '../lib/types'

const methods: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: 'phone', label: 'Call or text', value: '(248) 555-0123', href: 'tel:+12485550123' },
  { icon: 'mail', label: 'Email', value: 'hello@castlelawns.com', href: 'mailto:hello@castlelawns.com' },
  { icon: 'clock', label: 'Hours', value: 'Mon–Sat, 7am–7pm', href: '#' },
]

const topics: Array<{ value: Lead['topic']; label: string }> = [
  { value: 'general', label: 'General question' },
  { value: 'service', label: 'Service request' },
  { value: 'pricing', label: 'Pricing (routes to Jacob)' },
  { value: 'other', label: 'Something else' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'general' as Lead['topic'], message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      if (supabase) {
        const { error } = await supabase.from('leads').insert({
          name: form.name,
          email: form.email,
          phone: form.phone || null,
          topic: form.topic,
          message: form.message,
          handled: false,
        })
        if (error) throw error
        // The database webhook / n8n workflow fans this lead out to Jacob's
        // phone (job & lead notifications) — no client-side secret needed.
      }
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', topic: 'general', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="container-x py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">Reach us</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-forest sm:text-6xl text-balance">
          Let's talk about your lawn.
        </h1>
        <p className="mt-5 text-lg text-forest/70 leading-relaxed">
          Ask our assistant a quick question, or leave your details below and Jacob
          will follow up personally. No account required.
        </p>
      </header>

      {/* Contact methods */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {methods.map((m) => (
          <a
            key={m.label}
            href={m.href}
            className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white/70 p-5 transition-colors hover:border-gold/50"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
              <Icon name={m.icon} size={22} />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-wide text-forest/50">{m.label}</span>
              <span className="block font-medium text-forest">{m.value}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Lead form */}
        <div className="card p-8">
          <h2 className="font-display text-2xl text-forest">Send a message</h2>
          {status === 'sent' ? (
            <div className="mt-6 rounded-xl bg-gold/15 p-6 text-center">
              <p className="font-display text-xl text-forest">Thank you!</p>
              <p className="mt-2 text-sm text-forest/75">
                Your message is on its way to Jacob. He'll follow up personally —
                usually within one business day.
              </p>
              <button className="btn-outline mt-5 px-6 py-2.5 text-sm" onClick={() => setStatus('idle')}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-forest/70">Name</label>
                  <input className="field" required value={form.name} onChange={(e) => update('name', e.target.value)} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-forest/70">Phone</label>
                  <input className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Email</label>
                <input type="email" className="field" required value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Topic</label>
                <select className="field" value={form.topic} onChange={(e) => update('topic', e.target.value as Lead['topic'])}>
                  {topics.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Message</label>
                <textarea className="field min-h-[120px]" required value={form.message} onChange={(e) => update('message', e.target.value)} />
              </div>
              {status === 'error' && (
                <p className="text-sm text-red-700">Something went wrong sending your message. Please try again.</p>
              )}
              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full px-8 py-3.5 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send to Jacob'}
              </button>
              <p className="text-center text-xs text-forest/50">
                Pricing conversations are always handled personally by Jacob — never auto-quoted.
              </p>
            </form>
          )}
        </div>

        {/* AI assistant */}
        <ContactAssistant />
      </div>
    </div>
  )
}
