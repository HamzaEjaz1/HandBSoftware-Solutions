import { useEffect, useState } from 'react'
import { deleteComment, fetchAdminComments, moderateComment, type CommentRow } from './admin-api'

export function AdminCommentsPage() {
  const [comments, setComments] = useState<CommentRow[]>([])
  const [pendingOnly, setPendingOnly] = useState(true)
  const [error, setError] = useState('')

  const load = () => {
    fetchAdminComments(pendingOnly)
      .then((r) => setComments(r.comments))
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed'))
  }

  useEffect(load, [pendingOnly])

  return (
    <>
      <header className="admin-header">
        <h1>Comments</h1>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9aa3cf' }}>
          <input type="checkbox" checked={pendingOnly} onChange={(e) => setPendingOnly(e.target.checked)} />
          Pending only
        </label>
      </header>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Author</th>
              <th>Comment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((c) => (
              <tr key={c.id}>
                <td className="mono">{c.post_slug}</td>
                <td>{c.author_name}</td>
                <td>{c.body}</td>
                <td>
                  {!c.approved && (
                    <button
                      type="button"
                      className="admin-btn"
                      onClick={() => void moderateComment(c.id, true).then(load)}
                    >
                      Approve
                    </button>
                  )}{' '}
                  <button
                    type="button"
                    className="admin-btn danger"
                    onClick={() => void deleteComment(c.id).then(load)}
                  >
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