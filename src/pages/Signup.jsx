import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { getSupabase } from '../lib/supabase'
import { upsertProfile } from '../lib/profile'

export default function Signup() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      // Sign up with Supabase Auth (email/password)
      const supabase = getSupabase()
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: {
          data: { name: form.name || undefined },
          emailRedirectTo: window.location.origin + '/login',
        },
      })
      if (signUpError) throw signUpError

      // If email confirmation is OFF, we may get a session right away and can write the profile now.
      const sessionUser = data?.user
      if (sessionUser) {
        try {
          await upsertProfile({ id: sessionUser.id, email: sessionUser.email, name: sessionUser.user_metadata?.name })
        } catch (_) {}
      }

      // Navigate to login (or dashboard if you prefer). With email confirmation ON, the user must confirm first.
      navigate('/login')
    } catch (err) {
      const msg = err?.message || 'Signup failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-neutral-900">Create your account</h1>
        <p className="mt-1 text-sm text-neutral-600">It takes less than a minute</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Input label="Name" name="name" placeholder="Jane Doe" value={form.name} onChange={handleChange} />
          <Input label="Email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
          <Input label="Password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} />
          <Input label="Confirm Password" name="confirmPassword" type="password" placeholder="••••••••" value={form.confirmPassword} onChange={handleChange} />
          {error && <div className="text-sm text-red-600">{error}</div>}
          <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Creating account…' : 'Sign up'}</Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-neutral-600">Already have an account? </span>
          <Link to="/login" className="text-primary-700 hover:underline">Log in</Link>
        </div>
      </div>
    </div>
  )
}


