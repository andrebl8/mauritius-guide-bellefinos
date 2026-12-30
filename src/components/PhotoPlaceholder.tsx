import type { CSSProperties } from 'react'
import type { Photo } from '@/data/photos'

type Tone = 'hero' | 'natur' | 'hotel'

const GRADIENTS: Record<Tone, string> = {
  hero: 'linear-gradient(150deg, #0c1a3a 0%, #16224a 45%, #1f3a5f 75%, #2b3a7a 100%)',
  natur: 'linear-gradient(150deg, #2f7b53 0%, #6b7a3a 45%, #9c7a3a 75%, #be8a2c 100%)',
  hotel: 'linear-gradient(150deg, #4a3216 0%, #8a5f1f 45%, #be8a2c 75%, #e0b44a 100%)',
}

interface PhotoPlaceholderProps {
  photo?: Photo
  alt: string
  label: string
  tone: Tone
  style?: CSSProperties
}

export function PhotoPlaceholder({ photo, alt, label, tone, style }: PhotoPlaceholderProps) {
  if (photo) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
        <img src={photo.src} alt={photo.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        <div className="mrg-photo-credit">
          {photo.caption && <>{photo.caption} · </>}
          Foto:{' '}
          <a href={photo.authorUrl} target="_blank" rel="noopener">
            {photo.author}
          </a>{' '}
          /{' '}
          <a href={photo.licenseUrl} target="_blank" rel="noopener">
            {photo.license}
          </a>
        </div>
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={alt}
      style={{
        width: '100%',
        height: '100%',
        background: GRADIENTS[tone],
        display: 'flex',
        alignItems: 'flex-end',
        padding: 'clamp(16px,3vw,28px)',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <span
        style={{
          fontSize: 12.5,
          fontWeight: 600,
          letterSpacing: '.06em',
          color: 'rgba(255,255,255,.72)',
          maxWidth: '32ch',
          lineHeight: 1.4,
        }}
      >
        {label}
      </span>
    </div>
  )
}
