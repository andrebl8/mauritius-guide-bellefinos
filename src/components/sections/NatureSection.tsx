import { attractions } from '@/data/attractions'
import { chamarelPhoto } from '@/data/photos'
import { SectionLabel, TipBox } from '@/components/SectionLabel'
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder'

export function NatureSection() {
  return (
    <section id="natur" style={{ padding: '64px 0 40px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="02 — Natur & Kultur" color="#2F7B53" />

        <div className="mrg-natur-grid" style={{ marginBottom: 38 }}>
          <div>
            <h2
              className="mrg-serif"
              style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '16ch' }}
            >
              Fra fargede jorder til hellige innsjøer
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '52ch', margin: 0 }}>
              Mauritius er kjent for sine vakre naturlandskap og rike kulturarv. Det er mye å utforske — her er
              høydepunktene.
            </p>
          </div>
          <div style={{ height: 260, borderRadius: 4, overflow: 'hidden' }}>
            <PhotoPlaceholder photo={chamarelPhoto} tone="natur" alt="Chamarel, det fargede jordsmonnet" label="Chamarel, Mauritius" />
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          {attractions.map((a) => (
            <div
              key={a.name}
              className="mrg-card"
              style={{ background: '#FCF9F3', border: '1px solid rgba(32,31,26,.14)', borderRadius: 3, padding: 24 }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 15 }}>{a.emoji}</span>
                <h3 className="mrg-serif" style={{ margin: 0, fontWeight: 600, fontSize: 24, lineHeight: 1.08, color: '#201F1A' }}>
                  {a.name}
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.62, color: '#5A5449' }}>{a.description}</p>
              {a.warning && (
                <p style={{ margin: '10px 0 0', fontSize: 14.5, lineHeight: 1.62, fontWeight: 600, color: '#C0473A' }}>
                  ⚠️ {a.warning}
                </p>
              )}
              {a.links?.map((link) => (
                <p key={link.url} style={{ margin: '10px 0 0', fontSize: 14 }}>
                  <a href={link.url} target="_blank" rel="noopener" style={{ color: '#2F7B53', fontWeight: 600 }}>
                    {link.label} →
                  </a>
                </p>
              ))}
            </div>
          ))}
        </div>

        <TipBox icon="💡" label="Kulturtips" color="#2F7B53" tint="rgba(47,123,83,.07)" border="rgba(47,123,83,.24)">
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.62, color: '#4A453B', maxWidth: '78ch' }}>
            Når du besøker templer som Grand Bassin, kle deg anstendig av respekt for lokale skikker. Det kulturelle
            mangfoldet på Mauritius gjenspeiles i festivalene, matkulturen og de religiøse stedene.
          </p>
        </TipBox>
      </div>
    </section>
  )
}
