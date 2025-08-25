import React from 'react'

export default function Input({ label, type = 'text', className = '', ...props }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium text-neutral-700">{label}</span>}
      <input
        type={type}
        className={`w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 placeholder-neutral-400 outline-none ring-primary-500 transition focus:ring-2 ${className}`}
        {...props}
      />
    </label>
  )
}


