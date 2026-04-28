'use client';

const quotes = [
  {
    quote:
      'They cut through eighteen months of stalled internal debate in a fortnight. The roadmap they gave us is the one we are still executing.',
    name: 'Chief Strategy Officer',
    org: 'Global insurance group',
  },
  {
    quote:
      'The team embedded with our engineers and shipped a production agent inside a quarter. It already handles a third of tier-one volume.',
    name: 'VP of Engineering',
    org: 'Listed fintech',
  },
  {
    quote:
      'The most credible AI advisors we have worked with — and we have worked with most of them. They tell you the truth.',
    name: 'CEO',
    org: 'Industrial manufacturer',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      style={{
        padding: '120px 28px',
        background: '#ffffff',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <div
            style={{
              fontSize: 12,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#8a6f1f',
              marginBottom: 14,
            }}
          >
            Clients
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
            What leaders we partner with say
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          {quotes.map((q, i) => (
            <figure
              key={i}
              className="card-border"
              style={{
                margin: 0,
                padding: 28,
                borderRadius: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
              }}
            >
              <div
                aria-hidden
                style={{
                  fontFamily: 'serif',
                  fontSize: 64,
                  lineHeight: 0.6,
                  color: 'rgba(212,175,55,0.55)',
                  height: 24,
                }}
              >
                &ldquo;
              </div>
              <blockquote
                style={{
                  margin: 0,
                  fontSize: 16.5,
                  lineHeight: 1.65,
                  color: '#0B1C2C',
                  fontWeight: 400,
                }}
              >
                {q.quote}
              </blockquote>
              <figcaption
                style={{
                  borderTop: '1px solid rgba(11,28,44,0.08)',
                  paddingTop: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    color: '#0B1C2C',
                    fontWeight: 600,
                  }}
                >
                  {q.name}
                </span>
                <span
                  style={{
                    fontSize: 12.5,
                    color: 'rgba(11,28,44,0.5)',
                    letterSpacing: 0.3,
                  }}
                >
                  {q.org}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
