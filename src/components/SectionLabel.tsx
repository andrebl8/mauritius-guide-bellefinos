import type { ReactNode } from 'react'

interface SectionLabelProps {
  text: string
  color: string
}

export function SectionLabel({ text, color }: SectionLabelProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 10 }}>
      <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color }}>
        {text}
      </span>
      <div style={{ flex: 1, height: 1, background: 'rgba(32,31,26,.16)' }} />
    </div>
  )
}

interface TipBoxProps {
  icon: string
  label: string
  color: string
  tint: string
  border: string
  marginTop?: number
  children: ReactNode
}

export function TipBox({ icon, label, color, tint, border, marginTop = 44, children }: TipBoxProps) {
  return (
    <div style={{ marginTop, background: tint, border: `1px solid ${border}`, borderRadius: 4, padding: '30px 34px' }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color, marginBottom: 12 }}>
        {icon} {label}
      </div>
      {children}
    </div>
  )
}
