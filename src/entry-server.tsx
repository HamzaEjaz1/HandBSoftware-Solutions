import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { SiteShell } from './pages/HomePage'

export function renderPath(pathname: string) {
  return renderToString(
    <MemoryRouter initialEntries={[pathname]}>
      <SiteShell>
        <AppRoutes />
      </SiteShell>
    </MemoryRouter>,
  )
}
