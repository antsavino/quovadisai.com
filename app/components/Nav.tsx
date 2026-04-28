'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#testimonials', label: 'Clients' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'saturate(160%) blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'saturate(160%) blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(11,28,44,0.08)' : '1px solid transparent',
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '14px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <Logo size={36} />
          <span style={{ fontSize: 17, letterSpacing: 1.5, color: '#0B1C2C', fontWeight: 600 }}>
            QUO VADIS
          </span>
        </a>

        <ul
          style={{
            display: 'flex',
            gap: 32,
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="nav-links"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  color: 'rgba(11,28,44,0.7)',
                  textDecoration: 'none',
                  fontSize: 14,
                  letterSpacing: 0.3,
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#0B1C2C')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(11,28,44,0.7)')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{
            padding: '10px 22px',
            border: '1px solid rgba(212,175,55,0.55)',
            color: '#0B1C2C',
            borderRadius: 999,
            textDecoration: 'none',
            fontSize: 14,
            letterSpacing: 0.4,
            transition: 'background 0.2s ease, border-color 0.2s ease',
            background: 'rgba(212,175,55,0.06)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(212,175,55,0.14)';
            e.currentTarget.style.borderColor = '#D4AF37';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(212,175,55,0.06)';
            e.currentTarget.style.borderColor = 'rgba(212,175,55,0.55)';
          }}
        >
          Book a consultation
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="nav-toggle"
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid rgba(11,28,44,0.15)',
            color: '#0B1C2C',
            padding: '8px 12px',
            borderRadius: 8,
            cursor: 'pointer',
          }}
        >
          ☰
        </button>
      </nav>

      {open && (
        <div
          className="nav-mobile"
          style={{
            display: 'none',
            padding: '12px 28px 20px',
            background: '#fff',
            borderTop: '1px solid rgba(11,28,44,0.08)',
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                padding: '10px 0',
                color: '#0B1C2C',
                textDecoration: 'none',
                borderBottom: '1px solid rgba(11,28,44,0.06)',
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 820px) {
          :global(.nav-links) { display: none !important; }
          :global(.nav-toggle) { display: inline-flex !important; }
          :global(.nav-mobile) { display: block !important; }
        }
      `}</style>
    </header>
  );
}
