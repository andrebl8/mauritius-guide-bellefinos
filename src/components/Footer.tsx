export function Footer() {
  return (
    <footer style={{ background: '#16224A', color: '#E9E3D6' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px clamp(20px,5vw,32px) 56px', textAlign: 'center' }}>
        <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center', marginBottom: 24 }}>
          <i style={{ width: 4, height: 22, background: '#C0473A', display: 'block' }} />
          <i style={{ width: 4, height: 22, background: '#5B79E0', display: 'block' }} />
          <i style={{ width: 4, height: 22, background: '#E0B44A', display: 'block' }} />
          <i style={{ width: 4, height: 22, background: '#4FB47E', display: 'block' }} />
        </span>
        <div
          className="mrg-serif"
          style={{
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 'clamp(38px,7vw,72px)',
            lineHeight: 1,
            color: '#fff',
            marginBottom: 18,
          }}
        >
          God reise 🌴
        </div>
        <p style={{ margin: 0, fontSize: 13.5, letterSpacing: '.05em', color: 'rgba(233,227,214,.7)' }}>
          © {new Date().getFullYear()} Mauritius Reiseguide · Paradiset venter
        </p>
      </div>
    </footer>
  )
}
