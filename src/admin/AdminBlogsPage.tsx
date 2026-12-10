import { useEffect, useState } from 'react'
import { deleteBlog, fetchAdminBlogs, saveBlog, type BlogRow } from './admin-api'

const emptyPost = (): Partial<BlogRow> & { slug: string; title: string } => ({
  slug: '',
  title: '',
  excerpt: '',
  author: 'H&B Team',
  author_role: 'Editor',
  cover: 'agents',
  tags: [],
  location: 'Islamabad, Pakistan',
  content: '',
  published: false,
  read_time: '5 min read',
})

export function AdminBlogsPage() {
  const [posts, setPosts] = useState<BlogRow[]>([])
  const [draft, setDraft] = useState(emptyPost())
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const load = () => {
    fetchAdminBlogs()
      .then((r) => setPosts(r.posts))
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed'))
  }

  useEffect(load, [])

  const edit = (post: BlogRow) => {
    setDraft({ ...post })
    setMessage('')
  }

  const onSave = async () => {
    setError('')
    try {
      await saveBlog(draft)
      setMessage('Saved.')
      setDraft(emptyPost())
      load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed')
    }
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return
    await deleteBlog(id)
    load()
  }

  return (
    <>
      <header className="admin-header">
        <h1>Blog posts</h1>
        <button type="button" className="admin-btn ghost" onClick={() => setDraft(emptyPost())}>
          New post
        </button>
      </header>
      {error && <p className="admin-error">{error}</p>}
      {message && <p style={{ color: '#86efac' }}>{message}</p>}

      <div className="admin-panel admin-form">
        <h2 style={{ marginTop: 0, fontSize: '1rem' }}>{draft.id ? 'Edit post' : 'Create post'}</h2>
        <label>
          Slug (URL)
          <input value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} disabled={Boolean(draft.id)} />
        </label>
        <label>
          Title
          <input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </label>
        <label>
          Excerpt
          <textarea value={draft.excerpt ?? ''} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} />
        </label>
        <label>
          Content (one paragraph per line)
          <textarea
            rows={8}
            value={draft.content ?? ''}
            onChange={(e) => setDraft({ ...draft, content: e.target.value })}
          />
        </label>
        <label>
          Tags (comma-separated)
          <input
            value={(draft.tags ?? []).join(', ')}
            onChange={(e) =>
              setDraft({
                ...draft,
                tags: e.target.value
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean),
              })
            }
          />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="checkbox"
            checked={Boolean(draft.published)}
            onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
          />
          Published (visible on site via API)
        </label>
        <button type="button" className="admin-btn" onClick={() => void onSave()}>
          Save post
        </button>
      </div>

      <div className="admin-panel">
        <h2 style={{ marginTop: 0, fontSize: '1rem' }}>CMS posts</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td className="mono">{p.slug}</td>
                <td>{p.published ? 'Live' : 'Draft'}</td>
                <td>
                  <button type="button" className="admin-btn ghost" onClick={() => edit(p)}>
                    Edit
                  </button>{' '}
                  <button type="button" className="admin-btn danger" onClick={() => void onDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}