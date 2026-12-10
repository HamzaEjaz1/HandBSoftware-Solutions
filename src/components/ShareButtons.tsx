import { Link2, Share2 } from 'lucide-react'
import { useState } from 'react'
import { trackEvent } from '../lib/crm'
import './ShareButtons.css'

type Props = {
  url: string
  title: string
  className?: string
}

function openShare(url: string, label: string) {
  void trackEvent({ event_type: 'share', label, path: window.location.pathname })
  window.open(url, '_blank', 'noopener,noreferrer,width=600,height=520')
}

export function ShareButtons({ url, title, className = '' }: Props) {
  const [copied, setCopied] = useState(false)
  const encoded = encodeURIComponent(url)
  const text = encodeURIComponent(title)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      void trackEvent({ event_type: 'share', label: 'copy_link', path: window.location.pathname })
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      /* ignore */
    }
  }

  return (
    <div className={`share-bar ${className}`} aria-label="Share this page">
      <span className="share-bar-label">
        <Share2 size={16} aria-hidden="true" />
        Share
      </span>
      <div className="share-bar-actions">
        <button
          type="button"
          className="share-btn"
          onClick={() =>
            openShare(`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`, 'linkedin')
          }
        >
          LinkedIn
        </button>
        <button
          type="button"
          className="share-btn"
          onClick={() =>
            openShare(`https://twitter.com/intent/tweet?url=${encoded}&text=${text}`, 'twitter')
          }
        >
          X
        </button>
        <button
          type="button"
          className="share-btn"
          onClick={() =>
            openShare(`https://www.facebook.com/sharer/sharer.php?u=${encoded}`, 'facebook')
          }
        >
          Facebook
        </button>
        <button type="button" className="share-btn" onClick={() => void copy()}>
          <Link2 size={14} aria-hidden="true" />
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  )
}