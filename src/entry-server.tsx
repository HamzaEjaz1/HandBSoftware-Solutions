import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { SiteShell } from './pages/HomePage'

export async function renderPath(pathname: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[pathname]}>
      <SiteShell>
        <AppRoutes />
      </SiteShell>
    </MemoryRouter>,
  )
  await stream.allReady
  return new Response(stream).text()
}
