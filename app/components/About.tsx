'use client';

const values = [
  {
    title: 'Outcomes over optics',
    body: 'We measure ourselves on systems shipped and value realized — not slides, not pilots, not PR.',
  },
  {
    title: 'Senior practitioners only',
    body: 'Every engagement is staffed by people who have led applied AI at scale. No staffing pyramids.',
  },
  {
    title: 'Conviction with rigor',
    body: 'Strong opinions, evidence-led. We will tell you when an idea is wrong, and back the right one to the wall.',
  },
  {
    title: 'Capability transfer',
    body: 'Our job is not to be there forever. We leave behind teams that can keep compounding without us.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '120px 28px',
        background: '#ffffff',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 64,
            alignItems: 'start',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: '#8a6f1f',
                marginBottom: 14,
              }}
            >
              About
            </div>
            <h2
              style={{
                fontSize: 'clamp(32px, 4vw, 48px)',
                margin: '0 0 20px',
                color: '#0B1C2C',
                letterSpacing: -1,
                fontWeight: 600,
                lineHeight: 1.1,
              }}
            >
              The advisor we wish we had as operators
            </h2>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: 'rgba(11,28,44,0.62)',
                margin: '0 0 16px',
              }}
            >
              Quo Vadis was founded by a small group of operators and researchers
              who built and ran AI organizations inside Fortune 500s, hyperscalers,
              and frontier labs. We saw what worked, what stalled, and what only
              looked like progress.
            </p>
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.7,
                color: 'rgba(11,28,44,0.62)',
                margin: 0,
              }}
            >
              We exist to be the partner we wished existed when we were on the
              other side of the table — pragmatic, technically credible, and
              accountable to outcomes.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 18,
            }}
          >
            {values.map((v) => (
              <div
                key={v.title}
                className="card-border"
                style={{
                  padding: 24,
                  borderRadius: 14,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 2,
                    background: '#D4AF37',
                    marginBottom: 14,
                  }}
                />
                <h4
                  style={{
                    fontSize: 16,
                    margin: '0 0 8px',
                    color: '#0B1C2C',
                    fontWeight: 600,
                    letterSpacing: -0.1,
                  }}
                >
                  {v.title}
                </h4>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: 'rgba(11,28,44,0.6)',
                    margin: 0,
                  }}
                >
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
