import { heroPhoto } from '@/data/photos'
import { PhotoPlaceholder } from './PhotoPlaceholder'

export function Hero() {
  return (
    <header
      id="top"
      style={{
        position: 'relative',
        height: '90vh',
        minHeight: 560,
        overflow: 'hidden',
        background: '#12224a',
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <PhotoPlaceholder photo={heroPhoto} tone="hero" alt="Lagunen ved Belle Mare" label="Belle Mare, Mauritius" />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg,rgba(10,20,45,.12) 0%,rgba(10,20,45,0) 34%,rgba(10,20,45,.34) 68%,rgba(10,20,45,.78) 100%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, pointerEvents: 'none' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px) clamp(40px,7vw,60px)' }}>
          <div
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              letterSpacing: '.28em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,.82)',
              marginBottom: 18,
            }}
          >
            Det indiske hav · en reiseguide
          </div>
          <h1
            className="mrg-serif"
            style={{
              fontWeight: 600,
              color: '#fff',
              margin: 0,
              fontSize: 'clamp(72px,15vw,200px)',
              lineHeight: 0.9,
              letterSpacing: '-.01em',
            }}
          >
            Mauritius
          </h1>
          <p
            className="mrg-serif"
            style={{
              fontStyle: 'italic',
              fontWeight: 500,
              color: 'rgba(255,255,255,.92)',
              fontSize: 'clamp(22px,3.2vw,34px)',
              margin: '14px 0 0',
              maxWidth: '24ch',
              lineHeight: 1.25,
            }}
          >
            Paradisøya — samlet for familie og venner på vei ut i verden.
          </p>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 24,
          right: 32,
          fontSize: 11.5,
          letterSpacing: '.14em',
          color: 'rgba(255,255,255,.7)',
          textTransform: 'uppercase',
        }}
      >
        20°S · 57°Ø
      </div>
    </header>
  )
}
