// client/pages/SaveDetails.jsx
import { supabase } from '../lib/supabase'

export async function savePersonalDetails(name, email, bio) {
  const { data: { user }, error: userError } = await supabase.auth.getUser()
  if (userError) {
    console.error('Error getting logged-in user:', userError.message)
    return
  }

  const { data, error } = await supabase
    .from('personal_details')
    .insert([
      {
        user_id: user.id, // from auth
        name: name,
        email: email,
        bio: bio
      }
    ])

  if (error) {
    console.error('Insert error:', error.message)
  } else {
    console.log('Inserted personal details:', data)
  }
}
