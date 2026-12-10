import './SectionBackdrop.css'

export type BackdropVariant =
  | 'grid'
  | 'network'
  | 'waves'
  | 'orbit'
  | 'circuit'
  | 'pulse'

type Props = {
  variant?: BackdropVariant
  className?: string
}

export function SectionBackdrop({ variant = 'grid', className = '' }: Props) {
  return (
    <div
      className={`section-backdrop section-backdrop--${variant}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    />
  )
}
