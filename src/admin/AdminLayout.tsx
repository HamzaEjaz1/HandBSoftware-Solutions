import { useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { clearAdminToken, getAdminToken } from './admin-api'
import './Admin.css'

const links = [
  { to: '/admin', end: true, label: 'Dashboard' },
  { to: '/admin/leads', label: 'Leads' },
  { to: '/admin/analytics', label: 'Analytics' },
  { to: '/admin/blogs', label: 'Blog posts' },
  { to: '/admin/comments', label: 'Comments' },
  { to: '/admin/jobs', label: 'Careers' },
]

export function AdminLayout() {
  const navigate = useNavigate()
  const token = getAdminToken()

  useEffect(() => {
    if (!getAdminToken()) navigate('/admin/login', { replace: true })
  }, [navigate])

  if (!token) return null

  const signOut = () => {
    clearAdminToken()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-root">
      <nav className="admin-nav" aria-label="Admin">
        <p className="admin-brand">H&amp;B CRM</p>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {link.label}
          </NavLink>
        ))}
        <button type="button" className="admin-btn ghost" onClick={signOut} style={{ marginTop: '1rem' }}>
          Sign out
        </button>
      </nav>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}