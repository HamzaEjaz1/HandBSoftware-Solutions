import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HomePage, SiteShell } from './pages/HomePage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}
