import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Send,
  User,
} from 'lucide-react'
import { MagneticButton } from '../components/MagneticButton'
import { SectionBackdrop } from '../components/SectionBackdrop'
import { BlogCover } from '../components/BlogCover'
import { BLOGS, getBlogBySlug, type BlogComment } from '../data/blogs'
import { ShareButtons } from '../components/ShareButtons'
import { Seo } from '../components/Seo'
import { absoluteUrl, SITE } from '../data/site'
import { CRM_ENABLED, fetchApprovedComments, postComment } from '../lib/crm'
import { useCmsBlog } from '../hooks/useCmsBlogs'
import { ROUTES } from '../lib/routes'
import { NotFoundPage } from './NotFoundPage'
import '../components/BlogCover.css'
import './BlogDetailPage.css'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const staticPost = slug ? getBlogBySlug(slug) : undefined
  const cmsPost = useCmsBlog(slug)
  const post = staticPost ?? cmsPost ?? undefined
  const [comments, setComments] = useState<BlogComment[]>([])
  const [name, setName] = useState('')
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (!post || !slug) return
    if (!CRM_ENABLED) {
      setComments(post.comments)
      return
    }
    let cancelled = false
    void fetchApprovedComments(slug).then((apiComments) => {
      if (cancelled) return
      if (apiComments.length > 0) {
        setComments(
          apiComments.map((c) => ({
            id: c.id,
            author: c.author_name,
            role: 'Reader',
            date: new Date(c.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            }),
            text: c.body,
          })),
        )
      } else {
        setComments(post.comments)
      }
    })
    return () => {
      cancelled = true
    }
  }, [post, slug])

  if (!post) {
    return <NotFoundPage />
  }

  const related = BLOGS.filter((item) => item.id !== post.id && !item.draft).slice(0, 3)
  const path = ROUTES.blog(post.slug)
  const published = new Date(post.date)
  const datePublished = Number.isNaN(published.getTime())
    ? undefined
    : published.toISOString().slice(0, 10)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !comment.trim() || !slug) return

    if (CRM_ENABLED) {
      const result = await postComment(slug, name.trim(), comment.trim())
      setSubmitMessage(result.message)
      setSubmitted(true)
      setName('')
      setComment('')
      window.setTimeout(() => setSubmitted(false), 5000)
      return
    }

    const newComment: BlogComment = {
      id: `user-${Date.now()}`,
      author: name.trim(),
      role: 'Reader',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      text: comment.trim(),
    }

    setComments((prev) => [...prev, newComment])
    setName('')
    setComment('')
    setSubmitted(true)
    setSubmitMessage('Comment posted. Thank you for joining the discussion.')
    window.setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <article className="blog-detail-page">
      <Seo
        title={`${post.title} | H&B Software Solutions`}
        description={post.excerpt}
        path={path}
        type="article"
        indexable={!post.draft}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished,
            author: { '@type': 'Organization', name: post.author },
            publisher: { '@id': `${SITE.url}/#business` },
            mainEntityOfPage: absoluteUrl(path),
            url: absoluteUrl(path),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blogs') },
              { '@type': 'ListItem', position: 3, name: post.title, item: absoluteUrl(path) },
            ],
          },
        ]}
      />
      <SectionBackdrop variant="pulse" />

      <div className="container blog-detail-container">
        <Link to={ROUTES.blogs} className="blog-back">
          <ArrowLeft size={18} />
          All articles
        </Link>

        <header className="blog-detail-header">
          <div className="blog-detail-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="blog-detail-tag mono">
                {tag}
              </span>
            ))}
          </div>
          {post.draft && <p className="eyebrow">Draft · not published</p>}
          <h1>{post.title}</h1>
          <p className="blog-detail-excerpt">{post.excerpt}</p>
          <div className="blog-detail-meta">
            <span>
              <User size={15} aria-hidden="true" /> {post.author} · {post.authorRole}
            </span>
            <span>
              <Calendar size={15} aria-hidden="true" /> {post.date}
            </span>
            <span>
              <Clock size={15} aria-hidden="true" /> {post.readTime}
            </span>
            <span>
              <MapPin size={15} aria-hidden="true" /> {post.location}
            </span>
          </div>
        </header>

        <figure className="blog-detail-cover glass-panel">
          <BlogCover variant={post.cover} label={post.tags[0]} />
        </figure>

        <div className="blog-detail-content glass-panel">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <ShareButtons url={absoluteUrl(path)} title={post.title} className="glass-panel" />

        <section className="blog-comments glass-panel" aria-labelledby="blog-comments-title">
          <div className="blog-comments-head">
            <h2 id="blog-comments-title">
              <MessageCircle size={22} aria-hidden="true" />
              Comments ({comments.length})
            </h2>
          </div>

          <ul className="blog-comments-list">
            {comments.map((item) => (
              <li key={item.id} className="blog-comment">
                <div className="blog-comment-avatar" aria-hidden="true">
                  {initials(item.author)}
                </div>
                <div className="blog-comment-body">
                  <div className="blog-comment-top">
                    <strong>{item.author}</strong>
                    <span className="mono">{item.role}</span>
                    <time>{item.date}</time>
                  </div>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <form className="blog-comment-form" onSubmit={onSubmit}>
            <h3>Leave a comment</h3>
            <div className="blog-comment-fields">
              <label>
                <span className="sr-only">Your name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label className="blog-comment-textarea">
                <span className="sr-only">Your comment</span>
                <textarea
                  placeholder="Share your thoughts on this article..."
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary">
              <Send size={16} aria-hidden="true" />
              Post comment
            </button>
            {submitted && (
              <p className="blog-comment-success" role="status">
                {submitMessage}
              </p>
            )}
          </form>
        </section>

        {related.length > 0 && (
          <section className="blog-related" aria-labelledby="blog-related-title">
            <h2 id="blog-related-title">More from the blog</h2>
            <div className="blog-related-grid">
              {related.map((item) => (
                <Link key={item.id} to={ROUTES.blog(item.slug)} className="blog-related-card glass-panel">
                  <div className="blog-related-image">
                    <BlogCover variant={item.cover} label={item.tags[0]} />
                  </div>
                  <div className="blog-related-body">
                    <span className="mono">{item.tags[0]}</span>
                    <h3>{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="blog-detail-cta">
          <MagneticButton as="a" to={ROUTES.homeSections.contact} className="btn btn-primary glow-btn">
            Build with us <ArrowUpRight size={18} />
          </MagneticButton>
        </div>
      </div>
    </article>
  )
}
