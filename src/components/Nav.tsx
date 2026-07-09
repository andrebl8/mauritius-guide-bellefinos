import { NAV_ITEMS } from '@/data/nav'

interface NavProps {
  activeSection: string
}

export function Nav({ activeSection }: NavProps) {
  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(244,237,225,.86)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(32,31,26,.12)',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 clamp(20px,5vw,32px)',
          height: 66,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 11, color: '#201F1A', flexShrink: 0 }}>
          <span style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}>
            <i style={{ width: 3, height: 17, background: '#C0473A', display: 'block' }} />
            <i style={{ width: 3, height: 17, background: '#2B3A7A', display: 'block' }} />
            <i style={{ width: 3, height: 17, background: '#BE8A2C', display: 'block' }} />
            <i style={{ width: 3, height: 17, background: '#2F7B53', display: 'block' }} />
          </span>
          <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.24em', textTransform: 'uppercase' }}>Mauritius</span>
          <span style={{ fontSize: 12, color: '#8A8172', letterSpacing: '.04em' }}>· reiseguide</span>
        </a>
        <div className="mrg-nav-scroll" style={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0, overflowX: 'auto' }}>
          {NAV_ITEMS.map((n) => {
            const on = activeSection === n.id
            return (
              <a
                key={n.id}
                href={`#${n.id}`}
                style={{
                  padding: '7px 12px',
                  borderRadius: 3,
                  fontSize: 13.5,
                  fontWeight: on ? 600 : 500,
                  color: on ? '#201F1A' : '#726B5D',
                  whiteSpace: 'nowrap',
                }}
              >
                {n.label}
              </a>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
