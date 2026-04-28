'use client';

const steps = [
  {
    n: '01',
    title: 'Diagnose',
    body: 'A two-week sprint to map your value chain, data estate, and existing AI surface area against the opportunities that actually move the P&L.',
  },
  {
    n: '02',
    title: 'Design',
    body: 'We co-author the target architecture, sequencing of bets, and the operating model needed to deliver — sized to your risk appetite.',
  },
  {
    n: '03',
    title: 'Deploy',
    body: 'Embedded squads ship the first production system within a quarter, with eval pipelines and observability from day one.',
  },
  {
    n: '04',
    title: 'Compound',
    body: 'We hand the keys back. Capability transfer, ongoing advisory, and a flywheel that keeps producing wins after we are gone.',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        padding: '120px 28px',
        background: '#f9f8f6',
        borderTop: '1px solid rgba(11,28,44,0.06)',
        borderBottom: '1px solid rgba(11,28,44,0.06)',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ maxWidth: 720 }}>
          <div
            style={{
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#8a6f1f',
              marginBottom: 14,
            }}
          >
            Process
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 4vw, 48px)',
              margin: 0,
              color: '#0B1C2C',
              letterSpacing: -1,
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            From ambition to compounding outcomes
          </h2>
          <p
            style={{
              marginTop: 18,
              fontSize: 17,
              lineHeight: 1.6,
              color: 'rgba(11,28,44,0.6)',
            }}
          >
            A four-stage engagement designed to retire risk early, ship value
            quickly, and leave behind durable capability.
          </p>
        </div>

        <div
          style={{
            marginTop: 64,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 1,
            background: 'rgba(11,28,44,0.08)',
            border: '1px solid rgba(11,28,44,0.08)',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {steps.map((s) => (
            <div
              key={s.n}
              style={{
                background: '#ffffff',
                padding: 32,
                position: 'relative',
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(212,175,55,0.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = '#ffffff')}
            >
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 700,
                  color: 'rgba(11,28,44,0.08)',
                  letterSpacing: -2,
                  lineHeight: 1,
                  marginBottom: 18,
                }}
              >
                {s.n}
              </div>
              <h3
                style={{
                  fontSize: 20,
                  margin: '0 0 10px',
                  color: '#0B1C2C',
                  letterSpacing: -0.2,
                  fontWeight: 600,
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: 14.5,
                  lineHeight: 1.65,
                  color: 'rgba(11,28,44,0.62)',
                  margin: 0,
                }}
              >
                {s.body}
              </p>
              <div
                style={{
                  position: 'absolute',
                  top: 32,
                  right: 32,
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: '#D4AF37',
                  boxShadow: '0 0 0 4px rgba(212,175,55,0.18)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
