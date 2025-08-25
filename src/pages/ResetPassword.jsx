import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

export default function ResetPassword() {
  const [email, setEmail] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Send reset link', email)
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-bold text-neutral-900">Reset password</h1>
        <p className="mt-1 text-sm text-neutral-600">We'll email you a reset link</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <Input label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Button type="submit" className="w-full">Send Reset Link</Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <Link to="/login" className="text-primary-700 hover:underline">Back to Login</Link>
        </div>
      </div>
    </div>
  )
}


