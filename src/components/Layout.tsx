import type { ReactNode } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { useAuth } from '../context/AuthContext'

/** Standard page chrome: navbar + content + footer. */
export default function Layout({ children }: { children: ReactNode }) {
  const { demoMode } = useAuth()
  return (
    <div className="flex min-h-screen flex-col">
      {demoMode && (
        <div className="bg-gold/15 px-4 py-1.5 text-center text-xs text-forest-dark">
          Demo mode — connect Supabase (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) for live data.
        </div>
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
