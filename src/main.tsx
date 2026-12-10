import './index.css'
import './styles/responsive.css'
import App from './App.tsx'

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (container.childElementCount > 0) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
