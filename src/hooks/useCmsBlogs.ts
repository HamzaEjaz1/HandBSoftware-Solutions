import { useEffect, useState } from 'react'
import type { BlogCoverVariant, BlogPost } from '../data/blogs'
import { CRM_ENABLED } from '../lib/crm'

type ApiPost = {
  slug: string
  title: string
  excerpt: string
  author: string
  authorRole: string
  cover: string
  imageAlt?: string
  tags: string[]
  location: string
  content: string[]
  readTime: string
  date: string
}

export function useCmsBlogList() {
  const [posts, setPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    if (!CRM_ENABLED) return
    fetch('/api/blogs')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { posts?: ApiPost[] } | null) => {
        if (!data?.posts?.length) return
        setPosts(data.posts.map(toBlogPost))
      })
      .catch(() => undefined)
  }, [])

  return posts
}

function toBlogPost(p: ApiPost): BlogPost {
  return {
    id: `cms-${p.slug}`,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    cover: (p.cover as BlogCoverVariant) || 'agents',
    imageAlt: p.imageAlt ?? p.title,
    author: p.author,
    authorRole: p.authorRole,
    date: p.date,
    readTime: p.readTime,
    tags: p.tags,
    location: p.location,
    content: p.content,
    comments: [],
  }
}

export function useCmsBlog(slug: string | undefined) {
  const [post, setPost] = useState<BlogPost | null>(null)

  useEffect(() => {
    if (!CRM_ENABLED || !slug) return
    fetch(`/api/blogs?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { post?: ApiPost } | null) => {
        if (data?.post) setPost(toBlogPost(data.post))
      })
      .catch(() => undefined)
  }, [slug])

  return post
}