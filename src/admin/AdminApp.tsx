import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './AdminLayout'
import { AdminLoginPage } from './AdminLoginPage'

const AdminDashboardPage = lazy(() =>
  import('./AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
)
const AdminLeadsPage = lazy(() => import('./AdminLeadsPage').then((m) => ({ default: m.AdminLeadsPage })))
const AdminAnalyticsPage = lazy(() =>
  import('./AdminAnalyticsPage').then((m) => ({ default: m.AdminAnalyticsPage })),
)
const AdminBlogsPage = lazy(() => import('./AdminBlogsPage').then((m) => ({ default: m.AdminBlogsPage })))
const AdminCommentsPage = lazy(() =>
  import('./AdminCommentsPage').then((m) => ({ default: m.AdminCommentsPage })),
)
const AdminJobsPage = lazy(() => import('./AdminJobsPage').then((m) => ({ default: m.AdminJobsPage })))

export function AdminApp() {
  return (
    <Suspense fallback={<p style={{ padding: '2rem', color: '#9aa3cf' }}>Loading admin…</p>}>
      <Routes>
        <Route path="login" element={<AdminLoginPage />} />
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="leads" element={<AdminLeadsPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="blogs" element={<AdminBlogsPage />} />
          <Route path="comments" element={<AdminCommentsPage />} />
          <Route path="jobs" element={<AdminJobsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </Suspense>
  )
}