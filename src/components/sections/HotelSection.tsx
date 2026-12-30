import { useState } from 'react'
import { hotels } from '@/data/hotels'
import { hotelPhotos } from '@/data/photos'
import { SectionLabel } from '@/components/SectionLabel'
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder'

function starStr(n: number) {
  return '★'.repeat(n)
}

export function HotelSection() {
  const [hotelId, setHotelId] = useState(hotels[0].id)
  const hotel = hotels.find((h) => h.id === hotelId) ?? hotels[0]
  const pros = hotel.prosAndCons.map((x) => x.pro).filter(Boolean)
  const cons = hotel.prosAndCons.map((x) => x.con).filter(Boolean)

  return (
    <section id="hotell" style={{ padding: '64px 0 40px', scrollMarginTop: 82 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <SectionLabel text="04 — Hotell" color="#BE8A2C" />
        <h2
          className="mrg-serif"
          style={{ fontWeight: 600, fontSize: 'clamp(38px,5.5vw,64px)', lineHeight: 1.02, margin: '0 0 18px', maxWidth: '16ch' }}
        >
          Hvor du bør bo
        </h2>
        <p style={{ fontSize: 18, lineHeight: 1.6, color: '#544E43', maxWidth: '62ch', margin: '0 0 30px' }}>
          Fire anbefalte hoteller, fra autentiske landsbyresorts til diskret luksus. Velg et hotell for detaljene.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 36 }}>
          {hotels.map((h) => {
            const active = h.id === hotelId
            return (
              <button
                key={h.id}
                className="mrg-hotel-pill"
                onClick={() => setHotelId(h.id)}
                style={{
                  background: active ? '#BE8A2C' : 'transparent',
                  color: active ? '#fff' : '#4A453B',
                  border: `1px solid ${active ? '#BE8A2C' : 'rgba(32,31,26,.22)'}`,
                }}
              >
                <span>{h.name}</span>
                <span style={{ color: active ? 'rgba(255,255,255,.85)' : '#BE8A2C', fontSize: 12, letterSpacing: 1 }}>
                  {starStr(h.stars)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mrg-hotel-grid">
          <div className="mrg-hotel-left">
            <div style={{ height: 320, borderRadius: 4, overflow: 'hidden', marginBottom: 22 }}>
              <PhotoPlaceholder photo={hotelPhotos[hotel.id]} tone="hotel" alt={hotel.name} label={hotel.name} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <span style={{ color: '#BE8A2C', fontSize: 15, letterSpacing: 2 }}>{starStr(hotel.stars)}</span>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8A8172' }}>
                {hotel.location}
              </span>
            </div>
            <h3 className="mrg-serif" style={{ fontWeight: 600, fontSize: 'clamp(30px,4vw,46px)', lineHeight: 1.04, margin: '0 0 14px', color: '#201F1A' }}>
              {hotel.name}
            </h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.64, color: '#544E43', margin: 0 }}>{hotel.description}</p>
          </div>

          <div>
            <div style={{ display: 'grid', gap: 2, marginBottom: 28 }}>
              {hotel.features.map((ft) => (
                <div key={ft.title} style={{ padding: '18px 0', borderTop: '1px solid rgba(32,31,26,.12)' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 9, marginBottom: 6 }}>
                    <span style={{ fontSize: 14 }}>{ft.emoji}</span>
                    <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: '.02em', color: '#201F1A' }}>{ft.title}</h4>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: '#5A5449' }}>{ft.description}</p>
                </div>
              ))}
            </div>

            <div className="mrg-procon-grid" style={{ marginBottom: 24 }}>
              <div style={{ background: 'rgba(47,123,83,.07)', border: '1px solid rgba(47,123,83,.2)', borderRadius: 4, padding: '20px 22px' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#2F7B53', marginBottom: 12 }}>
                  Fordeler
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
                  {pros.map((p) => (
                    <li key={p} style={{ display: 'flex', gap: 9, fontSize: 13.5, lineHeight: 1.5, color: '#3E4A40' }}>
                      <span style={{ color: '#2F7B53', fontWeight: 700 }}>+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ background: 'rgba(192,71,58,.06)', border: '1px solid rgba(192,71,58,.2)', borderRadius: 4, padding: '20px 22px' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#C0473A', marginBottom: 12 }}>
                  Ulemper
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>
                  {cons.map((c) => (
                    <li key={c} style={{ display: 'flex', gap: 9, fontSize: 13.5, lineHeight: 1.5, color: '#5A4A46' }}>
                      <span style={{ color: '#C0473A', fontWeight: 700 }}>–</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div style={{ background: 'rgba(190,138,44,.08)', border: '1px solid rgba(190,138,44,.28)', borderRadius: 4, padding: '24px 26px' }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#A9781F', marginBottom: 10 }}>
                Vår anbefaling
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.66, color: '#4A453B' }}>{hotel.recommendation}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
