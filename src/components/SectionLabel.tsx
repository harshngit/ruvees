interface SectionLabelProps {
  text: string
  className?: string
  light?: boolean
}

export function SectionLabel({ text, className = '', light = false }: SectionLabelProps) {
  return (
    <span
      className={`text-xs font-medium tracking-[0.15em] uppercase ${
        light ? 'text-rv-text-light/60' : 'text-rv-text-muted'
      } ${className}`}
    >
      {text}
    </span>
  )
}
