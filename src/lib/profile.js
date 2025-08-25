import { getSupabase } from './supabase'

export async function upsertProfile({ id, email, name }) {
  if (!id) return
  const payload = { id, email: email || null, name: name || null }
  const { error } = await getSupabase()
    .from('profiles')
    .upsert(payload, { onConflict: 'id' })
  if (error) throw error
}


