import { useState } from 'react'
import { foods } from '@/data/foods'
import { SectionLabel, TipBox } from '@/components/SectionLabel'

export function FoodSection() {
  const [openFood, setOpenFood] = useState<Record<string, boolean>>({})

  return (
    <section id="mat" style={{ padding: '64px 0 40px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="01 — Mat" color="#C0473A" />
        <h2
          className="mrg-serif"
          style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '18ch' }}
        >
          Mauritisk matkultur
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '62ch', margin: '0 0 40px' }}>
          Et kjøkken påvirket av indisk, kinesisk, kreolsk og europeisk mattradisjon. Her er rettene du må prøve —
          trykk på et kort for hele historien.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,320px),1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          {foods.map((f) => {
            const open = !!openFood[f.name]
            return (
              <div
                key={f.name}
                className="mrg-card"
                style={{ background: '#FCF9F3', border: '1px solid rgba(32,31,26,.14)', borderRadius: 3, overflow: 'hidden' }}
              >
                <button
                  className="mrg-food-toggle"
                  onClick={() => setOpenFood((prev) => ({ ...prev, [f.name]: !prev[f.name] }))}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                    <span style={{ fontSize: 15 }}>{f.emoji}</span>
                    <h3
                      className="mrg-serif"
                      style={{ margin: 0, flex: 1, fontWeight: 600, fontSize: 25, lineHeight: 1.08, color: '#201F1A' }}
                    >
                      {f.name}
                    </h3>
                    <span style={{ fontSize: 22, lineHeight: 1, color: '#C0473A', fontWeight: 500 }}>{open ? '–' : '+'}</span>
                  </div>
                  <p style={{ margin: '11px 0 0', fontSize: 14.5, lineHeight: 1.55, color: '#726B5D' }}>{f.short}</p>
                </button>
                {open && (
                  <div style={{ padding: '0 24px 22px' }}>
                    <div style={{ height: 1, background: 'rgba(32,31,26,.12)', margin: '0 0 14px' }} />
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.68, color: '#4A453B' }}>{f.full}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <TipBox icon="💡" label="Lokalt tips" color="#C0473A" tint="rgba(192,71,58,.06)" border="rgba(192,71,58,.22)">
          <p style={{ margin: '0 0 8px', fontSize: 15.5, lineHeight: 1.62, color: '#4A453B' }}>
            For en autentisk opplevelse: kjøp mat fra de lokale matbilene og spis på stranden. Gatemat på Mauritius
            gir deg en ekte smak av den lokale kulturen.
          </p>
          <h4 className="mrg-serif" style={{ fontWeight: 600, fontSize: 21, margin: '18px 0 10px', color: '#201F1A' }}>
            Hvor finner du den beste gatematen?
          </h4>
          <ul style={{ margin: 0, paddingLeft: 20, color: '#4A453B', fontSize: 15, lineHeight: 1.7 }}>
            <li>
              <strong>Port Louis Central Market</strong> — alle de nevnte gatekakene, særlig gâteau piment, patate,
              arouille og samossas.
            </li>
            <li>
              <strong>Chinatown, Port Louis</strong> — for Napolitaine, søte godbiter og Gato Zinzli i små bakerier.
            </li>
            <li>
              <strong>Quatre Bornes Market</strong> — livlig marked med fokus på fritters og desserter.
            </li>
            <li>
              <strong>S&amp;N Gateau Piment, Port Louis</strong> — kjent for særlig gode gâteau piment.
            </li>
          </ul>
        </TipBox>
      </div>
    </section>
  )
}
