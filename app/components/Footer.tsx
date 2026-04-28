'use client';

import Logo from './Logo';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#0B1C2C',
        color: 'rgba(255,255,255,0.7)',
        padding: '64px 28px 28px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 40,
            paddingBottom: 48,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <FooterLogo />
              <span style={{ fontSize: 16, letterSpacing: 1.5, color: '#ffffff', fontWeight: 600 }}>
                QUO VADIS
              </span>
            </div>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.65,
                color: 'rgba(255,255,255,0.55)',
                margin: 0,
                maxWidth: 320,
              }}
            >
              We guide enterprises through the AI frontier — strategy, architecture,
              and execution from boardroom to production.
            </p>
          </div>

          <FooterCol
            title="Practice"
            links={[
              ['Services', '#services'],
              ['Process', '#process'],
              ['About', '#about'],
              ['Clients', '#testimonials'],
            ]}
          />

          <FooterCol
            title="Engage"
            links={[
              ['Book a consultation', '#contact'],
              ['partners@quovadisai.com', 'mailto:partners@quovadisai.com'],
            ]}
          />

          <FooterCol
            title="Offices"
            links={[
              ['London — Mayfair', '#contact'],
              ['New York — Hudson Yards', '#contact'],
            ]}
          />
        </div>

        <div
          style={{
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 12.5,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: 0.3,
          }}
        >
          <span>© {new Date().getFullYear()} Quo Vadis AI. All rights reserved.</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a
              href="#"
              style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >
              Privacy
            </a>
            <a
              href="#"
              style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >
              Terms
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4
        style={{
          fontSize: 12,
          letterSpacing: 2,
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          margin: '0 0 16px',
          fontWeight: 600,
        }}
      >
        {title}
      </h4>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              style={{
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                fontSize: 14,
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#D4AF37')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLogo() {
  return (
    <svg width={32} height={32} viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M120 28 C170 28, 208 66, 208 116 C208 152 188 182 158 196 L172 216 C148 228 128 228 108 222"
        stroke="#ffffff" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M108 222 C70 210 34 168 34 116 C34 66 72 28 120 28"
        stroke="#ffffff" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M158 196 Q178 206 192 218"
        stroke="#ffffff" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M60 208 Q90 198 120 206 Q150 214 180 204"
        stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="114" r="44" stroke="#ffffff" strokeWidth="1" opacity="0.4" fill="none" />
      <path d="M118 78 L124 108 L118 103 L112 108 Z" fill="#D4AF37" />
      <circle cx="118" cy="114" r="4" fill="#D4AF37" />
    </svg>
  );
}
