import {
  useCallback,
  useRef,
  type MouseEvent,
  type ReactNode,
  type CSSProperties,
} from 'react'
import { Link } from 'react-router-dom'
import type { To } from 'react-router-dom'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { isExternalHref } from '../lib/routes'

type Props = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  as?: 'button' | 'a' | 'div'
  /** React Router path (preferred for internal navigation) */
  to?: To
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  'aria-label'?: string
}

export function MagneticButton({
  children,
  className,
  style,
  as = 'button',
  to,
  href,
  type = 'button',
  onClick,
  'aria-label': ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const box = useRef<DOMRect | null>(null)
  const reduced = usePrefersReducedMotion()

  const onEnter = useCallback(() => {
    if (ref.current) box.current = ref.current.getBoundingClientRect()
  }, [])

  const onMove = useCallback(
    (e: MouseEvent) => {
      if (reduced || !ref.current || !box.current) return
      const rect = box.current
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`
    },
    [reduced],
  )

  const onLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = 'translate(0, 0)'
  }, [])

  const shared = {
    ref: ref as never,
    className,
    style: { transition: 'transform 0.25s cubic-bezier(0.22,1,0.36,1)', ...style },
    onMouseEnter: onEnter,
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    onClick,
    'aria-label': ariaLabel,
  }

  if (to) {
    return (
      <Link to={to} {...shared}>
        {children}
      </Link>
    )
  }

  if (as === 'a' && href) {
    const external = isExternalHref(href)
    return (
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...shared}
      >
        {children}
      </a>
    )
  }

  if (as === 'div') {
    return <div {...shared}>{children}</div>
  }

  return (
    <button type={type} {...shared}>
      {children}
    </button>
  )
}
