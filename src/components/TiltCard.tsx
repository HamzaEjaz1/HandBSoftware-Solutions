import { useCallback, useRef, type MouseEvent, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  className?: string
  intensity?: number
}

export function TiltCard({ children, className = '', intensity = 12 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const box = useRef<DOMRect | null>(null)
  const reduced = usePrefersReducedMotion()

  const onEnter = useCallback(() => {
    if (ref.current) box.current = ref.current.getBoundingClientRect()
  }, [])

  const onMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (reduced || !ref.current || !box.current) return
      const rect = box.current
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      ref.current.style.transform = `perspective(900px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg) translateY(-4px)`
    },
    [intensity, reduced],
  )

  const onLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = ''
  }, [])

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  )
}
