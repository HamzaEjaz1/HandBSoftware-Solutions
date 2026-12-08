import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { ROUTES } from '../lib/routes'

const title = 'Page not found | H&B Software Solutions'
const description =
  'This page is not on the H&B Software Solutions site. Go back home or contact the office at Swiss Center, D-12 Markaz, Islamabad.'

export function NotFoundPage() {
  return (
    <article className="section">
      <Seo title={title} description={description} path="/404" indexable={false} canonical={false} />
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="section-title">Page not found</h1>
        <p className="section-lead">
          That address is not a page on this site. Visit the homepage, or call the D-12 Markaz office.
        </p>
        <p>
          <Link to={ROUTES.home}>Back to the homepage</Link>
        </p>
      </div>
    </article>
  )
}
