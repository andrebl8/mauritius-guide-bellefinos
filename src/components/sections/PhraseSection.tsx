import { useState } from 'react'
import { phraseCategories, PHRASE_COUNT } from '@/data/phrases'
import { SectionLabel, TipBox } from '@/components/SectionLabel'

const GREEN = '#2F7B53'

export function PhraseSection() {
  const [activeId, setActiveId] = useState<string>('alle')
  const shown = activeId === 'alle' ? phraseCategories : phraseCategories.filter((c) => c.id === activeId)

  const filters = [{ id: 'alle', label: 'Alle', emoji: '✨' }, ...phraseCategories]

  return (
    <section id="kreolsk" style={{ padding: '64px 0 40px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="06 — Kreolsk" color={GREEN} />
        <h2
          className="mrg-serif"
          style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '16ch' }}
        >
          Enkle fraser på kreolsk
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '62ch', margin: '0 0 30px' }}>
          Kreol morisien er morsmålet til rundt ni av ti mauritiere. Alle forstår engelsk og fransk — men et
          «bonzour» eller «mersi boukou» på kreolsk endrer stemningen i en samtale umiddelbart. Her er{' '}
          {PHRASE_COUNT} fraser du kommer langt med.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 36 }}>
          {filters.map((f) => {
            const active = f.id === activeId
            return (
              <button
                key={f.id}
                className="mrg-hotel-pill"
                onClick={() => setActiveId(f.id)}
                style={{
                  background: active ? GREEN : 'transparent',
                  color: active ? '#fff' : '#4A453B',
                  border: `1px solid ${active ? GREEN : 'rgba(32,31,26,.2)'}`,
                }}
              >
                <span style={{ fontSize: 13 }}>{f.emoji}</span>
                {f.label}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'grid', gap: 36 }}>
          {shown.map((c) => (
            <div key={c.id}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 15 }}>{c.emoji}</span>
                <h3 className="mrg-serif" style={{ margin: 0, fontWeight: 600, fontSize: 28, lineHeight: 1.08, color: '#201F1A' }}>
                  {c.label}
                </h3>
              </div>
              <p style={{ margin: '0 0 18px', fontSize: 15.5, lineHeight: 1.6, color: '#726B5D', maxWidth: '72ch' }}>{c.intro}</p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
                  gap: 16,
                  alignItems: 'start',
                }}
              >
                {c.phrases.map((p) => (
                  <div
                    key={p.creole}
                    className="mrg-card"
                    style={{ background: '#FCF9F3', border: '1px solid rgba(32,31,26,.14)', borderRadius: 3, padding: '22px 24px' }}
                  >
                    <p
                      className="mrg-serif"
                      lang="mfe"
                      style={{ margin: 0, fontWeight: 600, fontSize: 26, lineHeight: 1.1, color: '#201F1A' }}
                    >
                      {p.creole}
                    </p>
                    <p
                      style={{
                        margin: '7px 0 0',
                        fontSize: 12.5,
                        fontWeight: 600,
                        letterSpacing: '.1em',
                        textTransform: 'uppercase',
                        color: GREEN,
                      }}
                    >
                      {p.pronunciation}
                    </p>
                    <div style={{ height: 1, background: 'rgba(32,31,26,.12)', margin: '14px 0 12px' }} />
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#4A453B' }}>{p.norwegian}</p>
                    {p.note && (
                      <p style={{ margin: '10px 0 0', fontSize: 13.5, lineHeight: 1.55, color: '#726B5D' }}>{p.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <TipBox icon="🗣️" label="Uttale på 30 sekunder" color={GREEN} tint="rgba(47,123,83,.06)" border="rgba(47,123,83,.22)">
          <p style={{ margin: '0 0 12px', fontSize: 15.5, lineHeight: 1.62, color: '#4A453B', maxWidth: '78ch' }}>
            Kreolsk skrives lydrett, så du leser stort sett ordene slik de staves. Fire regler tar deg gjennom det
            meste:
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, color: '#4A453B', fontSize: 15, lineHeight: 1.7 }}>
            <li>
              <strong>ou</strong> uttales som norsk «u» — <em>boukou</em> blir «bu-ku».
            </li>
            <li>
              <strong>z</strong> erstatter fransk j/g — <em>bonzour</em> blir «bon-sur».
            </li>
            <li>
              <strong>e</strong> på slutten av ord uttales alltid — <em>manyer</em> blir «man-yer».
            </li>
            <li>
              <strong>Trykket</strong> ligger nesten alltid på siste stavelse.
            </li>
          </ul>
          <h4 className="mrg-serif" style={{ fontWeight: 600, fontSize: 21, margin: '20px 0 10px', color: '#201F1A' }}>
            Grammatikken er enklere enn du tror
          </h4>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: '#4A453B', maxWidth: '78ch' }}>
            Verb bøyes ikke. Du setter bare et lite ord foran: <strong>pe</strong> for noe som skjer nå (<em>mo pe
            manze</em> — jeg spiser), <strong>finn</strong> for fortid (<em>mo finn manze</em> — jeg har spist) og{' '}
            <strong>pou</strong> for framtid (<em>mo pou manze</em> — jeg skal spise). Samme verb hver gang.
          </p>
        </TipBox>
      </div>
    </section>
  )
}
