// import { createClient } from '@supabase/supabase-js'

// let _client = null

// export function getSupabase() {
//   const url = import.meta.env.VITE_SUPABASE_URL
//   const key = import.meta.env.VITE_SUPABASE_ANON_KEY
//   console.log('Supabase URL:', url)
//   console.log('Supabase ANON Key:', key)

//   if (!url || !key) {
//     console.error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in client/.env and restart Vite.')
//     throw new Error('Missing Supabase configuration')
//   }
//   if (!_client) {
//     _client = createClient(url, key)
//   }
//   return _client
// }
// export const supabase = createClient(url, key)

import { createClient } from '@supabase/supabase-js'

// Get values from environment variables
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  console.error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in client/.env and restart Vite.')
  throw new Error('Missing Supabase configuration')
}

// Create a single client instance
export const supabase = createClient(url, key)

let _client = null
export function getSupabase() {
  if (!_client) {
    _client = createClient(url, key)
  }
  return _client
}
