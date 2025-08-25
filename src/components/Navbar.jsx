import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkBase = 'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'
  const active = 'bg-primary-600 text-white shadow'
  const inactive = 'text-neutral-700 hover:bg-primary-100 hover:text-primary-800'

  return (
    <nav className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <NavLink to="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary-400 to-primary-700" />
            <span className="text-base sm:text-lg font-semibold text-neutral-900">AI Portfolio</span>
          </NavLink>
          <div className="flex items-center gap-2">
            <NavLink to="/dashboard" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
              Dashboard
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
              My Projects
            </NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
              Portfolio
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}


