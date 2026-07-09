const facts = [
  { label: 'Språk', value: 'Kreolsk · Fransk · Engelsk' },
  { label: 'Valuta', value: 'Rupee (MUR)' },
  { label: 'Tidssone', value: 'GMT +4' },
  { label: 'Beste reisetid', value: 'Mai – Oktober' },
]

export function FactBar() {
  return (
    <section style={{ borderBottom: '1px solid rgba(32,31,26,.12)', background: '#F8F2E7' }}>
      <div className="mrg-fact-grid" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        {facts.map((ft) => (
          <div key={ft.label} style={{ padding: '22px 24px 22px 0', borderLeft: '1px solid rgba(32,31,26,.1)', paddingLeft: 24 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '.18em',
                textTransform: 'uppercase',
                color: '#8A8172',
                marginBottom: 7,
              }}
            >
              {ft.label}
            </div>
            <div className="mrg-serif" style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.15, color: '#201F1A' }}>
              {ft.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
