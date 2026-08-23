import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import { Stagger, StaggerItem } from './Stagger'
import { SectionBackdrop } from './SectionBackdrop'
import { BlogCover } from './BlogCover'
import { getFeaturedBlogs } from '../data/blogs'
import { ROUTES } from '../lib/routes'
import './BlogsSection.css'
import './BlogCover.css'

export function BlogsSection() {
  const featured = getFeaturedBlogs(3)

  return (
    <section id="blogs" className="section blogs-section">
      <SectionBackdrop variant="grid" />
      <div className="container">
        <Reveal className="section-head blogs-head">
          <div>
            <p className="eyebrow">Insights</p>
            <h2 className="section-title section-title-wide">
              Silicon Valley tech trends &amp; market insights
            </h2>
          </div>
          <p className="section-lead blogs-lead">
            Modern perspectives on AI agents, RAG, edge models, devtools, and startup
            playbooks shaping the US tech market in 2026.
          </p>
        </Reveal>

        <Stagger className="blogs-grid" stagger={0.08}>
          {featured.map((post) => (
            <StaggerItem key={post.id}>
              <Link to={ROUTES.blog(post.slug)} className="blog-card glass-panel">
                <div className="blog-card-image">
                  <BlogCover variant={post.cover} label={post.tags[0]} />
                  <span className="blog-card-tag mono">{post.tags[0]}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>
                      <MapPin size={13} aria-hidden="true" /> {post.location}
                    </span>
                    <span>
                      <Clock size={13} aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="blog-card-link">
                    Read article <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="blogs-cta-wrap">
          <Link to={ROUTES.blogs} className="btn btn-ghost blogs-all-btn">
            View all articles <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
