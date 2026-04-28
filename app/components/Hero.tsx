'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    type P = { x: number; y: number; vx: number; vy: number };
    let particles: P[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(70, Math.floor((width * height) / 22000));
      particles = new Array(count).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      // connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const max = 140;
          if (d2 < max * max) {
            const alpha = (1 - Math.sqrt(d2) / max) * 0.18;
            ctx.strokeStyle = `rgba(11,28,44,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // dots
      for (const p of particles) {
        ctx.fillStyle = 'rgba(212,175,55,0.55)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 28px 80px',
        overflow: 'hidden',
        background: '#ffffff',
      }}
    >
      <div
        className="grid-bg"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.6,
          maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)',
        }}
      />
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      <div style={{ position: 'relative', maxWidth: 1080, width: '100%', textAlign: 'center' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 16px',
            border: '1px solid rgba(212,175,55,0.4)',
            borderRadius: 999,
            background: 'rgba(212,175,55,0.08)',
            color: '#8a6f1f',
            fontSize: 12,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: '#D4AF37',
              boxShadow: '0 0 0 4px rgba(212,175,55,0.18)',
            }}
          />
          AI Strategy &amp; Implementation
        </span>

        <h1
          style={{
            fontSize: 'clamp(40px, 7vw, 84px)',
            lineHeight: 1.05,
            margin: '0 0 22px',
            letterSpacing: -1,
            color: '#0B1C2C',
            fontWeight: 600,
          }}
        >
          Guiding enterprises through the{' '}
          <span className="gold-shimmer" style={{ fontWeight: 700 }}>
            AI frontier
          </span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(16px, 1.6vw, 19px)',
            lineHeight: 1.65,
            color: 'rgba(11,28,44,0.62)',
            maxWidth: 720,
            margin: '0 auto 40px',
          }}
        >
          Quo Vadis partners with leadership teams to translate ambition into
          deployed AI systems — strategy, architecture, and execution from boardroom
          to production.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#contact"
            style={{
              padding: '14px 30px',
              background: '#0B1C2C',
              color: '#fff',
              borderRadius: 999,
              textDecoration: 'none',
              fontSize: 15,
              letterSpacing: 0.4,
              border: '1px solid #0B1C2C',
              transition: 'transform 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            Book a consultation
          </a>
          <a
            href="#services"
            style={{
              padding: '14px 30px',
              background: 'transparent',
              color: '#0B1C2C',
              borderRadius: 999,
              textDecoration: 'none',
              fontSize: 15,
              letterSpacing: 0.4,
              border: '1px solid rgba(11,28,44,0.2)',
              transition: 'border-color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#D4AF37')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(11,28,44,0.2)')}
          >
            Explore services
          </a>
        </div>
      </div>
    </section>
  );
}
