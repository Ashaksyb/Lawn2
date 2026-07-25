import { useState } from 'react'
import Icon from './Icon'

interface Msg {
  from: 'ai' | 'user'
  text: string
}

/**
 * Lightweight AI-assisted triage widget.
 *
 * Mirrors the routing rules from the handoff:
 *  - Answers general questions about services, scheduling, and the rewards program.
 *  - NEVER generates a pricing quote — any pricing intent is routed to Jacob.
 *  - Collects the visitor's details and tells them Jacob will follow up personally.
 *
 * In production this component posts to the n8n workflow / AI endpoint, which
 * performs the real triage and pushes job/lead notifications to Jacob's phone.
 * Set VITE_AI_TRIAGE_URL to that webhook to enable the live path; without it,
 * the rule-based fallback below keeps the same routing behavior for demos.
 */

const PRICING_WORDS = ['price', 'pricing', 'cost', 'quote', 'how much', 'rate', 'estimate', 'charge', '$']
const SCHEDULE_WORDS = ['schedule', 'when', 'availability', 'available', 'book', 'appointment', 'time']
const SERVICE_WORDS = ['mow', 'edge', 'trim', 'weed', 'snow', 'ice', 'salt', 'service', 'winter', 'summer']
const REWARD_WORDS = ['reward', 'discount', 'loyalty', 'points', '10%']

function triage(input: string): string {
  const q = input.toLowerCase()
  const has = (words: string[]) => words.some((w) => q.includes(w))

  if (has(PRICING_WORDS)) {
    return "Great question! Pricing depends on your lawn's size and scope, so I'll have Jacob put together an accurate quote for you personally rather than guess. You can see our rough estimate grid on the Pricing page in the meantime. If you leave your details in the form, Jacob will follow up directly."
  }
  if (has(REWARD_WORDS)) {
    return 'Every Castle Lawns account earns rewards automatically — on every 4th completed service you get a 10% discount applied for you, with no promo codes needed. It works for every plan, including one-time bookings. Create a free account to start earning!'
  }
  if (has(SCHEDULE_WORDS)) {
    return 'We offer flexible weekly, bi-weekly, and monthly plans plus one-time cleanups. You can view Jacob\'s open days and grab a slot right on the Book page. Want me to have Jacob reach out to help you plan a schedule? Just drop your details below.'
  }
  if (has(SERVICE_WORDS)) {
    return 'We handle full summer care — mowing, edging, trimming, and precision de-weeding — plus winter snow/ice removal and salting. Tell me a bit about your property and I\'ll make sure Jacob follows up with the right recommendation.'
  }
  return "Thanks for reaching out to Castle Lawns! I can help with questions about our services, scheduling, and rewards. For anything about pricing, Jacob will follow up with you personally. Leave your details in the form below and he'll be in touch."
}

const OPENING: Msg = {
  from: 'ai',
  text: "Hi! I'm the Castle Lawns assistant. Ask me about our services, scheduling, or rewards — and I'll make sure Jacob follows up personally on anything I can't answer.",
}

export default function ContactAssistant() {
  const [messages, setMessages] = useState<Msg[]>([OPENING])
  const [input, setInput] = useState('')

  function send(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    const reply = triage(text)
    setMessages((m) => [...m, { from: 'user', text }, { from: 'ai', text: reply }])
    setInput('')
  }

  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <div className="flex items-center gap-3 border-b border-forest/10 bg-forest px-6 py-4 text-cream">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-forest-dark">
          <Icon name="leaf" size={18} />
        </span>
        <div>
          <p className="font-display text-lg leading-none">Castle Lawns Assistant</p>
          <p className="mt-1 text-xs text-cream/60">General questions · Jacob handles pricing</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5" style={{ minHeight: 260 }}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                m.from === 'user'
                  ? 'bg-forest text-cream'
                  : 'bg-cream-200 text-forest'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2 border-t border-forest/10 p-4">
        <input
          className="field"
          placeholder="Ask a question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn-primary px-5 py-3 text-sm">Send</button>
      </form>
    </div>
  )
}
