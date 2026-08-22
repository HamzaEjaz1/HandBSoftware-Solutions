import {
  useCallback,
  useRef,
  type MouseEvent,
  type ReactNode,
  type CSSProperties,
} from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  as?: 'button' | 'a' | 'div'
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
  href,
  type = 'button',
  onClick,
  'aria-label': ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  const onMove = useCallback(
    (e: MouseEvent) => {
      if (reduced || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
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
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    onClick,
    'aria-label': ariaLabel,
  }

  if (as === 'a' && href) {
    return (
      <a href={href} {...shared}>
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
