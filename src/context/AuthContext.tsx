import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { supabase, isSupabaseReady } from '../lib/supabase'
import type { Customer, PlanType, LawnSize } from '../lib/types'

interface SignupInput {
  name: string
  email: string
  password: string
  phone?: string
  address?: string
  plan_type: PlanType
  lawn_size: LawnSize
}

interface AuthState {
  ready: boolean
  loading: boolean
  customer: Customer | null
  isAdmin: boolean
  signUp: (input: SignupInput) => Promise<{ error?: string }>
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signOut: () => Promise<void>
  demoMode: boolean
}

const AuthContext = createContext<AuthState | undefined>(undefined)

const ADMIN_EMAILS = ['jacob@castlelawns.com', 'admin@castlelawns.com']

// Demo customer used when Supabase is not configured.
const DEMO_CUSTOMER: Customer = {
  id: 'demo',
  user_id: 'demo',
  name: 'Demo Customer',
  email: 'demo@castlelawns.com',
  phone: '(248) 555-0123',
  address: '123 Royal Oak Ave, Royal Oak, MI',
  plan_type: 'bi-weekly',
  lawn_size: 'medium',
  active: true,
  service_count: 5,
  created_at: '2026-05-01T00:00:00Z',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [loading, setLoading] = useState(true)

  const loadCustomer = useCallback(async (email: string, userId: string) => {
    if (!supabase) return
    const { data } = await supabase
      .from('customers')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()
    if (data) setCustomer(data as Customer)
    else setCustomer({ ...DEMO_CUSTOMER, id: userId, user_id: userId, email })
  }, [])

  useEffect(() => {
    if (!isSupabaseReady || !supabase) {
      setLoading(false)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session
      if (session?.user) {
        void loadCustomer(session.user.email ?? '', session.user.id)
      }
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) void loadCustomer(session.user.email ?? '', session.user.id)
      else setCustomer(null)
    })
    return () => sub.subscription.unsubscribe()
  }, [loadCustomer])

  const signUp = useCallback<AuthState['signUp']>(async (input) => {
    if (!supabase) {
      setCustomer({
        ...DEMO_CUSTOMER,
        name: input.name,
        email: input.email,
        phone: input.phone ?? null,
        address: input.address ?? null,
        plan_type: input.plan_type,
        lawn_size: input.lawn_size,
        service_count: 0,
      })
      return {}
    }
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
    })
    if (error) return { error: error.message }
    if (data.user) {
      await supabase.from('customers').insert({
        user_id: data.user.id,
        name: input.name,
        email: input.email,
        phone: input.phone ?? null,
        address: input.address ?? null,
        plan_type: input.plan_type,
        lawn_size: input.lawn_size,
        active: true,
        service_count: 0,
      })
      await loadCustomer(input.email, data.user.id)
    }
    return {}
  }, [loadCustomer])

  const signIn = useCallback<AuthState['signIn']>(async (email, password) => {
    if (!supabase) {
      setCustomer({ ...DEMO_CUSTOMER, email })
      return {}
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: error.message }
    return {}
  }, [])

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    setCustomer(null)
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      ready: !loading,
      loading,
      customer,
      isAdmin: customer ? ADMIN_EMAILS.includes(customer.email.toLowerCase()) : false,
      signUp,
      signIn,
      signOut,
      demoMode: !isSupabaseReady,
    }),
    [loading, customer, signUp, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
