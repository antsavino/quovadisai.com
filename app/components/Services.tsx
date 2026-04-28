'use client';

const services = [
  {
    tag: 'Strategy',
    title: 'AI Roadmap & Operating Model',
    body: 'Translate executive ambition into a sequenced portfolio of AI bets, with funding, accountability, and measurable outcomes.',
    bullets: ['Opportunity diagnostic', 'Capability assessment', 'Investment thesis'],
  },
  {
    tag: 'Architecture',
    title: 'Reference & Solution Architecture',
    body: 'Design model, data, and platform architectures that scale from pilot to enterprise without rework.',
    bullets: ['Model selection', 'Data foundation', 'MLOps & guardrails'],
  },
  {
    tag: 'Build',
    title: 'Applied AI Engineering',
    body: 'Embedded delivery teams that ship production agents, copilots, and analytical systems on your stack.',
    bullets: ['LLM applications', 'Agentic workflows', 'Eval-driven delivery'],
  },
  {
    tag: 'Adoption',
    title: 'Change & Enablement',
    body: 'Move from launched to loved — operating rituals, role redesign, and capability building that lock in value.',
    bullets: ['Workforce reshape', 'Champion networks', 'Adoption telemetry'],
  },
  {
    tag: 'Governance',
    title: 'Risk, Trust & Assurance',
    body: 'Stand up policies and controls that satisfy regulators and boards while keeping velocity intact.',
    bullets: ['Model risk policy', 'Red-teaming', 'Audit-ready evidence'],
  },
  {
    tag: 'Advisory',
    title: 'Board & Executive Counsel',
    body: 'Confidential advisory engagements for CEOs, CIOs, and boards navigating high-stakes AI decisions.',
    bullets: ['Strategic reviews', 'Vendor selection', 'Acquisition diligence'],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: '120px 28px',
        background: '#ffffff',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionHeader eyebrow="Services" title="Where we partner" />

        <div
          style={{
            marginTop: 56,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 20,
          }}
        >
          {services.map((s) => (
            <article
              key={s.title}
              className="card-border"
              style={{
                padding: 28,
                borderRadius: 16,
                transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(212,175,55,0.45)';
                e.currentTarget.style.boxShadow = '0 12px 36px rgba(11,28,44,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(11,28,44,0.08)';
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(11,28,44,0.04)';
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  background: 'rgba(212,175,55,0.1)',
                  color: '#8a6f1f',
                  border: '1px solid rgba(212,175,55,0.3)',
                  borderRadius: 999,
                  fontSize: 11,
                  letterSpacing: 1.4,
                  textTransform: 'uppercase',
                  marginBottom: 18,
                }}
              >
                {s.tag}
              </span>

              <h3
                style={{
                  fontSize: 22,
                  margin: '0 0 12px',
                  color: '#0B1C2C',
                  letterSpacing: -0.3,
                  fontWeight: 600,
                }}
              >
                {s.title}
              </h3>

              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: 'rgba(11,28,44,0.62)',
                  margin: '0 0 18px',
                }}
              >
                {s.body}
              </p>

              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      fontSize: 13.5,
                      color: 'rgba(11,28,44,0.7)',
                      padding: '6px 0',
                      borderTop: '1px solid rgba(11,28,44,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 999,
                        background: '#D4AF37',
                      }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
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
        {eyebrow}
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
        {title}
      </h2>
    </div>
  );
}
