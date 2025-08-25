// client/pages/SaveProject.jsx
import { supabase } from '../lib/supabase'

export async function saveProject(title, description, link) {
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError) {
    console.error('Error getting logged-in user:', userError.message)
    return
  }

  const { data, error } = await supabase
    .from('projects')
    .insert([
      {
        user_id: user.id,
        title: title,
        description: description,
        url: link
      }
    ])

  if (error) {
    console.error('Insert error:', error.message)
  } else {
    console.log('Inserted project:', data)
  }
}

