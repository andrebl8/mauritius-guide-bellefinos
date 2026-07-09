import { seasons } from '@/data/seasons'
import { SectionLabel, TipBox } from '@/components/SectionLabel'

export function SeasonalSection() {
  return (
    <section id="reisetid" style={{ padding: '64px 0 72px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="05 — Reisetid" color="#2B3A7A" />
        <h2
          className="mrg-serif"
          style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '16ch' }}
        >
          Når bør du reise?
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '62ch', margin: '0 0 40px' }}>
          Mauritius har et tropisk klima med to hovedsesonger. Her er en guide basert på vær, aktiviteter og
          regionale forskjeller.
        </p>

        <div style={{ display: 'grid', gap: 20 }}>
          {seasons.map((s) => (
            <div key={s.name} style={{ background: '#FCF9F3', border: '1px solid rgba(32,31,26,.14)', borderRadius: 4, padding: '32px 34px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
                <h3
                  className="mrg-serif"
                  style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 10, fontWeight: 600, fontSize: 30, lineHeight: 1, color: '#201F1A' }}
                >
                  <span style={{ fontSize: 18 }}>{s.emoji}</span>
                  {s.name}
                </h3>
                <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.08em', color: '#2B3A7A', background: 'rgba(43,58,122,.08)', padding: '5px 12px', borderRadius: 3 }}>
                  {s.months}
                </span>
              </div>
              <p style={{ margin: '0 0 22px', fontSize: 15.5, lineHeight: 1.64, color: '#544E43', maxWidth: '88ch' }}>{s.description}</p>
              <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8A8172', marginBottom: 14 }}>
                Regionale forskjeller
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: 14 }}>
                {s.regions.map((r) => (
                  <div key={r.name} style={{ background: '#F4EDE1', border: '1px solid rgba(32,31,26,.1)', borderRadius: 3, padding: '16px 18px' }}>
                    <h5 style={{ margin: '0 0 6px', fontSize: 13.5, fontWeight: 600, color: '#2B3A7A' }}>{r.name}</h5>
                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: '#5A5449' }}>{r.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <TipBox icon="💡" label="Reisetips" color="#2B3A7A" tint="rgba(43,58,122,.06)" border="rgba(43,58,122,.22)" marginTop={32}>
          <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.62, color: '#4A453B', maxWidth: '82ch' }}>
            Vil du ha tørre, milde dager med behagelige temperaturer og fine forhold for både strand og aktivitet? Da
            er juni og juli perfekte måneder — særlig på vestlige og nordlige deler av øya. For de beste prisene,
            vurder skuldersesongene (mai–juni eller september–oktober).
          </p>
        </TipBox>
      </div>
    </section>
  )
}
