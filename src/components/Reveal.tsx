import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = HTMLMotionProps<'div'> & {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' | 'scale'
  className?: string
  once?: boolean
}

const offsets = {
  up: { y: 36, x: 0, scale: 1 },
  down: { y: -24, x: 0, scale: 1 },
  left: { y: 0, x: 40, scale: 1 },
  right: { y: 0, x: -40, scale: 1 },
  none: { y: 0, x: 0, scale: 1 },
  scale: { y: 18, x: 0, scale: 0.94 },
}

export function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className,
  once = true,
  ...rest
}: RevealProps) {
  const reduced = useReducedMotion()
  const offset = offsets[direction]

  if (reduced) {
    return (
      <div className={className} {...(rest as object)}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale: offset.scale,
        filter: direction === 'up' ? 'blur(6px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
      }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
