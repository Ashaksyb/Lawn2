import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { signIn, demoMode } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error } = await signIn(email, password)
    setBusy(false)
    if (error) setError(error)
    else navigate('/account')
  }

  return (
    <div className="container-x flex justify-center py-20">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="font-display text-4xl text-forest">Welcome back</h1>
          <p className="mt-2 text-sm text-forest/70">
            Log in to view your service history and rewards.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm text-forest/70">Email</label>
              <input type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-forest/70">Password</label>
              <input type="password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="btn-primary w-full px-8 py-3.5 disabled:opacity-60">
              {busy ? 'Signing in…' : 'Log in'}
            </button>
          </form>

          {demoMode && (
            <p className="mt-4 rounded-lg bg-gold/10 px-4 py-3 text-xs text-forest/70">
              Demo mode: any email &amp; password will sign you in as a sample customer.
            </p>
          )}

          <p className="mt-6 text-center text-sm text-forest/70">
            New to Castle Lawns?{' '}
            <Link to="/signup" className="font-medium text-gold-dark hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
