import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Dashboard from './pages/Dashboard.jsx'
import MyProjects from './pages/MyProjects.jsx'
import Portfolio from './pages/Portfolio.jsx'

function Layout() {
  const location = useLocation()
  const hideNavbarRoutes = ['/login', '/signup', '/reset-password']
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname)

  return (
    <div className="min-h-screen app-bg text-neutral-900">
      {!shouldHideNavbar && <Navbar />}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<MyProjects />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return <Layout />
}


