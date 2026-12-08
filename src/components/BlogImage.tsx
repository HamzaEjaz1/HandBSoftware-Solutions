import { useState } from 'react'
import './BlogImage.css'

type Props = {
  src: string
  alt: string
  loading?: 'eager' | 'lazy'
  className?: string
}

export function BlogImage({ src, alt, loading = 'lazy', className = '' }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`blog-image-fallback${className ? ` ${className}` : ''}`}
        role="img"
        aria-label={alt}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
