import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { PLAN_LABELS, SIZE_LABELS, type PlanType, type LawnSize } from '../lib/types'

const plans = Object.keys(PLAN_LABELS) as PlanType[]
const sizes = Object.keys(SIZE_LABELS) as LawnSize[]

export default function Signup() {
  const { signUp, demoMode } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', address: '',
    plan_type: 'weekly' as PlanType, lawn_size: 'medium' as LawnSize,
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await signUp(form)
    setBusy(false)
    if (error) setError(error)
    else navigate('/account')
  }

  return (
    <div className="container-x flex justify-center py-20">
      <div className="w-full max-w-xl">
        <div className="card p-8">
          <h1 className="font-display text-4xl text-forest">Create your account</h1>
          <p className="mt-2 text-sm text-forest/70">
            Open to any customer — even one-time bookings earn rewards. On every
            4th completed service, a 10% discount is applied automatically.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Full name</label>
                <input required className="field" value={form.name} onChange={(e) => update('name', e.target.value)} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Phone</label>
                <input className="field" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Email</label>
                <input type="email" required className="field" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Password</label>
                <input type="password" required minLength={6} className="field" value={form.password} onChange={(e) => update('password', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-forest/70">Service address</label>
              <input className="field" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="Street, City, MI" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Plan type</label>
                <select className="field" value={form.plan_type} onChange={(e) => update('plan_type', e.target.value as PlanType)}>
                  {plans.map((p) => <option key={p} value={p}>{PLAN_LABELS[p]}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-forest/70">Lawn size</label>
                <select className="field" value={form.lawn_size} onChange={(e) => update('lawn_size', e.target.value as LawnSize)}>
                  {sizes.map((s) => <option key={s} value={s}>{SIZE_LABELS[s]}</option>)}
                </select>
              </div>
            </div>
            {error && <p className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="btn-primary w-full px-8 py-3.5 disabled:opacity-60">
              {busy ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          {demoMode && (
            <p className="mt-4 rounded-lg bg-gold/10 px-4 py-3 text-xs text-forest/70">
              Demo mode: your account is created locally so you can explore the dashboard.
            </p>
          )}

          <p className="mt-6 text-center text-sm text-forest/70">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-gold-dark hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
