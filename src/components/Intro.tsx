export function Intro() {
  return (
    <section style={{ padding: '88px 0 40px' }}>
      <div className="mrg-intro-grid" style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px,5vw,32px)' }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '.22em',
            textTransform: 'uppercase',
            color: '#8A8172',
            paddingTop: 10,
          }}
        >
          Velkommen ombord
        </div>
        <p
          className="mrg-serif"
          style={{
            fontWeight: 500,
            fontSize: 'clamp(26px,3.4vw,40px)',
            lineHeight: 1.28,
            color: '#2B2822',
            margin: 0,
            maxWidth: '26ch',
            textWrap: 'pretty',
          }}
        >
          Mauritius tilbyr en mangfoldig kulinarisk opplevelse, vakre naturlandskap og en rik kulturarv midt i Det
          indiske hav. Denne guiden samler favorittene våre — mat, natur, aktiviteter, hoteller og beste reisetid.
        </p>
      </div>
    </section>
  )
}
