import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard, Lock } from 'lucide-react'
import { Seo } from '../components/Seo'
import { adminLogin, getAdminToken } from './admin-api'
import './AdminLoginPage.css'

const FEATURES = ['Leads', 'Analytics', 'Blogs', 'Comments', 'Careers'] as const

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (getAdminToken()) navigate('/admin', { replace: true })
  }, [navigate])

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    try {
      await adminLogin(password)
      navigate('/admin', { replace: true })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed. Check your password or server configuration.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">
      <Seo
        title="Admin sign in | H&B Software Solutions"
        description="Private CRM dashboard for H&B Software Solutions."
        path="/admin/login"
        indexable={false}
      />
      <div className="admin-login-glow" aria-hidden="true" />

      <span className="sr-only">You are on the H&amp;B private admin login page. Search engines should not index it.</span>

      <div className="admin-login-grid">
        <div className="admin-login-intro">
          <p className="eyebrow">H&amp;B CRM</p>
          <h1>Admin dashboard</h1>
          <p>
            Sign in to manage leads from your contact form, visitor analytics, blog posts, moderated
            comments, and career applications.
          </p>
          <ul className="admin-login-features">
            {FEATURES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <form className="admin-login-card" onSubmit={(e) => void onSubmit(e)}>
          <div className="admin-login-card-head">
            <div className="admin-login-icon" aria-hidden="true">
              <LayoutDashboard size={22} />
            </div>
            <div>
              <h2>Sign in</h2>
              <span>Authorized team members only</span>
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="admin-password">
              <Lock size={14} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 4 }} />
              Admin password
            </label>
            <div className="admin-login-input-wrap">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder="Enter CRM admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button
                type="button"
                className="admin-login-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className="admin-login-submit" disabled={loading || !password.trim()}>
            {loading ? 'Signing in…' : 'Continue to dashboard'}
          </button>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <p className="admin-login-hint">
            Password is set in Vercel as <code>CRM_ADMIN_PASSWORD</code>. This is separate from GitHub or
            your website visitor accounts.
          </p>
        </form>
      </div>

      <Link to="/" className="admin-login-back">
        <ArrowLeft size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 4 }} />
        Back to website
      </Link>
    </div>
  )
}