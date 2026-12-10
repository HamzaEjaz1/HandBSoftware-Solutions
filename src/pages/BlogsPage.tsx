import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Calendar, Clock, MapPin, MessageCircle } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import { SectionBackdrop } from '../components/SectionBackdrop'
import { BlogCover } from '../components/BlogCover'
import { publishedBlogs } from '../data/blogs'
import { useCmsBlogList } from '../hooks/useCmsBlogs'
import { Seo } from '../components/Seo'
import { SITE, absoluteUrl } from '../data/site'
import { ROUTES } from '../lib/routes'
import { breadcrumbJsonLd } from '../lib/jsonld'
import '../components/BlogsSection.css'
import '../components/BlogCover.css'
import './BlogsPage.css'

export function BlogsPage() {
  const cmsPosts = useCmsBlogList()
  const blogs = useMemo(() => {
    const map = new Map(publishedBlogs().map((b) => [b.slug, b]))
    for (const p of cmsPosts) map.set(p.slug, p)
    return [...map.values()]
  }, [cmsPosts])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="blogs-page">
      <Seo
        title="Blog | Software and AI insights | H&B Software Solutions"
        description="Software, AI, and product notes from H&B Software Solutions, the team at Swiss Center, D-12 Markaz, Islamabad."
        path="/blogs"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'H&B Software Solutions Blog',
            url: absoluteUrl('/blogs'),
            publisher: { '@id': `${SITE.url}/#business` },
          },
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blogs' },
          ]),
        ]}
      />
      <SectionBackdrop variant="network" />

      <div className="container">
        <Reveal className="blogs-page-hero">
          <p className="eyebrow">Blog</p>
          <h1>Silicon Valley tech insights</h1>
          <p className="blogs-page-lead">
            Deep dives on AI agents, RAG pipelines, edge models, venture trends, and
            startup playbooks from the heart of the US tech market.
          </p>
        </Reveal>

        <Stagger className="blogs-page-grid" stagger={0.06}>
          {blogs.map((post) => (
            <StaggerItem key={post.id}>
              <Link to={ROUTES.blog(post.slug)} className="blog-card glass-panel">
                <div className="blog-card-image">
                  <BlogCover variant={post.cover} label={post.tags[0]} />
                  <span className="blog-card-tag mono">{post.tags[0]}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>
                      <Calendar size={13} aria-hidden="true" /> {post.date}
                    </span>
                    <span>
                      <MapPin size={13} aria-hidden="true" /> {post.location}
                    </span>
                    <span>
                      <Clock size={13} aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <div className="blogs-page-card-foot">
                    <span className="blog-card-link">
                      Read article <ArrowUpRight size={16} />
                    </span>
                    <span className="blogs-comment-count">
                      <MessageCircle size={14} aria-hidden="true" />
                      {post.comments.length} comments
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  )
}
