import { activities } from '@/data/activities'
import { SectionLabel, TipBox } from '@/components/SectionLabel'

export function ActivitiesSection() {
  return (
    <section id="aktiviteter" style={{ padding: '64px 0 40px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="03 — Aktiviteter" color="#2B3A7A" />
        <h2
          className="mrg-serif"
          style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '18ch' }}
        >
          Opplevelser &amp; aktiviteter
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '62ch', margin: '0 0 40px' }}>
          Fra vannaktiviteter til kulturelle opplevelser — her er favorittene som gjør reisen minneverdig.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          {activities.map((a) => (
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
              {a.url && (
                <p style={{ margin: '10px 0 0', fontSize: 14 }}>
                  <a href={a.url} target="_blank" rel="noopener" style={{ color: '#2B3A7A', fontWeight: 600 }}>
                    {a.linkLabel} →
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>

        <TipBox icon="💡" label="Reisetips" color="#2B3A7A" tint="rgba(43,58,122,.06)" border="rgba(43,58,122,.22)">
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.62, color: '#4A453B', maxWidth: '78ch' }}>
            Ikke bare bli på resortet — utforsk øya! For hjelp med å bestille aktiviteter kan du kontakte lokale
            turoperatører som{' '}
            <a href="https://www.facebook.com/horizonholidays/" target="_blank" rel="noopener" style={{ color: '#2B3A7A', fontWeight: 600 }}>
              Horizon Holidays
            </a>
            .
          </p>
        </TipBox>
      </div>
    </section>
  )
}
