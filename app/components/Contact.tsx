'use client';

import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      style={{
        padding: '120px 28px',
        background: '#f9f8f6',
        borderTop: '1px solid rgba(11,28,44,0.06)',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 56,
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
            Contact
          </div>
          <h2
            style={{
              fontSize: 'clamp(32px, 4vw, 48px)',
              margin: '0 0 18px',
              color: '#0B1C2C',
              letterSpacing: -1,
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            Start the conversation
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.65,
              color: 'rgba(11,28,44,0.62)',
              margin: '0 0 28px',
            }}
          >
            Tell us where you are and where you want to go. We reply personally
            within two business days.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Email', 'partners@quovadisai.com'],
              ['London', '20 St James’s · Mayfair'],
              ['New York', 'Hudson Yards · 10001'],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '14px 0',
                  borderTop: '1px solid rgba(11,28,44,0.08)',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    letterSpacing: 1.4,
                    textTransform: 'uppercase',
                    color: 'rgba(11,28,44,0.45)',
                  }}
                >
                  {k}
                </span>
                <span style={{ fontSize: 14, color: '#0B1C2C' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="card-border"
          style={{
            padding: 28,
            borderRadius: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <Field label="Name">
            <input
              required
              type="text"
              placeholder="Your full name"
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </Field>
          <Field label="Work email">
            <input
              required
              type="email"
              placeholder="you@company.com"
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </Field>
          <Field label="Organization">
            <input
              type="text"
              placeholder="Company / fund"
              style={inputStyle}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </Field>
          <Field label="What are you trying to achieve?">
            <textarea
              required
              rows={5}
              placeholder="A few sentences is plenty."
              style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
              onFocus={focusStyle}
              onBlur={blurStyle}
            />
          </Field>

          <button
            type="submit"
            style={{
              marginTop: 6,
              padding: '14px 22px',
              background: '#0B1C2C',
              color: '#ffffff',
              border: '1px solid #0B1C2C',
              borderRadius: 999,
              fontSize: 15,
              letterSpacing: 0.4,
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {submitted ? 'Thank you — we will be in touch.' : 'Send'}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span
        style={{
          fontSize: 12,
          letterSpacing: 1.2,
          textTransform: 'uppercase',
          color: 'rgba(11,28,44,0.55)',
        }}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  background: '#ffffff',
  border: '1px solid rgba(11,28,44,0.12)',
  borderRadius: 10,
  color: '#0B1C2C',
  fontSize: 15,
  outline: 'none',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.currentTarget.style.borderColor = '#D4AF37';
  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.15)';
};

const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.currentTarget.style.borderColor = 'rgba(11,28,44,0.12)';
  e.currentTarget.style.boxShadow = 'none';
};
