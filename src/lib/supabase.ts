import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Supabase client.
 *
 * Configure with Vite env vars (set them in Netlify + a local .env):
 *   VITE_SUPABASE_URL
 *   VITE_SUPABASE_ANON_KEY
 *
 * The site is designed to run without a backend for preview/demo: when the
 * env vars are missing, `supabase` is null and the app falls back to local
 * demo data so the marketing pages and UI still render. `isSupabaseReady`
 * lets components branch on that.
 */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const isSupabaseReady = Boolean(url && anonKey)

export const supabase: SupabaseClient | null = isSupabaseReady
  ? createClient(url as string, anonKey as string)
  : null

if (!isSupabaseReady && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.info(
    '[Castle Lawns] Supabase env vars not set — running in demo mode with local data.',
  )
}
