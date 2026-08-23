import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ScrollManager } from './components/ScrollManager'
import { HomePage, SiteShell } from './pages/HomePage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { BlogsPage } from './pages/BlogsPage'
import { BlogDetailPage } from './pages/BlogDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}
