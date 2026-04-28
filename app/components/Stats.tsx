'use client';

const stats = [
  { value: '$2.4B+', label: 'Enterprise value influenced' },
  { value: '60+', label: 'AI deployments shipped' },
  { value: '14', label: 'Industries served' },
  { value: '98%', label: 'Client retention' },
];

export default function Stats() {
  return (
    <section
      style={{
        background: '#f9f8f6',
        borderTop: '1px solid rgba(11,28,44,0.06)',
        borderBottom: '1px solid rgba(11,28,44,0.06)',
        padding: '54px 28px',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 36,
        }}
      >
        {stats.map((s) => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div
              className="gold-shimmer"
              style={{
                fontSize: 'clamp(36px, 4vw, 52px)',
                fontWeight: 700,
                letterSpacing: -1,
                marginBottom: 8,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 13,
                letterSpacing: 1.2,
                textTransform: 'uppercase',
                color: 'rgba(11,28,44,0.55)',
              }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
