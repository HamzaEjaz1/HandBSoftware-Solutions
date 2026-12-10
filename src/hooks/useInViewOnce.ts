import { useEffect, useRef, useState } from 'react'

export function useInViewOnce<T extends HTMLElement>(amount = 0.6) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: amount },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [amount, inView])

  return { ref, inView }
}