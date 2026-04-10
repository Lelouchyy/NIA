import { useState } from 'react';

export default function LoginCard() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ padding: '2.5rem 1.5rem', display: 'flex', justifyContent: 'center' }}>
      <div style={{
        width: '100%', maxWidth: 420,
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(99,153,34,0.35)',
        borderRadius: 16, padding: '2.5rem 2rem',
        position: 'relative', overflow: 'hidden',
        boxSizing: 'border-box',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'linear-gradient(90deg, #3B6D11, #EF9F27, #3B6D11)',
        }} />

        {/* Logo */}
        <div style={{
          width: 42, height: 42, borderRadius: 10,
          background: 'linear-gradient(135deg, #639922 0%, #3B6D11 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.25rem',
        }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2C8 2 5 5 5 9c0 3 2 5.5 5 7 1-1.5 1.5-3 1.5-4.5 0-2-1-3.5-1-3.5s3 1 3 4.5c0 1.5-.5 3-1.5 4.5C15 15.5 17 13 17 10 17 5.5 14 2 11 2z" fill="rgba(255,255,255,0.9)" />
            <path d="M11 16.5c.3.8.5 1.7.5 2.5h-1c0-.8.2-1.7.5-2.5z" fill="rgba(255,255,255,0.6)" />
          </svg>
        </div>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '0.25rem' }}>
          <h1 style={{ fontSize: 18, fontWeight: 500, color: '#fff', margin: 0, letterSpacing: '0.01em' }}>
            Sign in to <span style={{ color: '#97C459' }}>AgriData</span>
          </h1>
        </div>

        {/* Note box */}
        <div style={{
          background: 'rgba(99,153,34,0.1)',
          border: '0.5px solid rgba(99,153,34,0.25)',
          borderRadius: 8, padding: '10px 14px',
          margin: '1.25rem 0 1.5rem',
          fontSize: 12, color: 'rgba(192,221,151,0.75)',
          lineHeight: 1.6, textAlign: 'center',
        }}>
          <strong style={{ color: 'rgba(192,221,151,0.95)', fontWeight: 500 }}>Note:</strong> If you're a{' '}
          <strong style={{ color: 'rgba(192,221,151,0.95)', fontWeight: 500 }}>tenant</strong> or{' '}
          <strong style={{ color: 'rgba(192,221,151,0.95)', fontWeight: 500 }}>owner</strong>, you{' '}
          <strong style={{ color: 'rgba(192,221,151,0.95)', fontWeight: 500 }}>do not need to sign up</strong>{' '}
          — your property admin will create your account and provide access via email.
        </div>

        {/* Employee ID */}
        <div style={{ marginBottom: '1.1rem' }}>
          <label style={{
            display: 'block', fontSize: 11, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: 'rgba(192,221,151,0.7)', marginBottom: 7,
          }}>
            Employee ID / Email
          </label>
          <input
            type="text"
            placeholder="e.g. NIA-2024-00123"
            style={{
              width: '100%', boxSizing: 'border-box', padding: '10px 14px',
              background: 'rgba(255,255,255,0.05)',
              border: '0.5px solid rgba(99,153,34,0.3)',
              borderRadius: 8, color: '#fff',
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: 'none',
            }}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: '1.1rem' }}>
          <label style={{
            display: 'block', fontSize: 11, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: 'rgba(192,221,151,0.7)', marginBottom: 7,
          }}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              style={{
                width: '100%', boxSizing: 'border-box', padding: '10px 42px 10px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '0.5px solid rgba(99,153,34,0.3)',
                borderRadius: 8, color: '#fff',
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, outline: 'none',
              }}
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'rgba(192,221,151,0.45)', padding: 0, fontSize: 14, lineHeight: 1,
              }}
            >
              {showPassword ? '◎' : '●'}
            </button>
          </div>
        </div>

        {/* Options */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          margin: '0.5rem 0 1.5rem', fontSize: 12,
        }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'rgba(192,221,151,0.65)', cursor: 'pointer' }}>
            <input type="checkbox" style={{ accentColor: '#639922', width: 13, height: 13, cursor: 'pointer' }} />
            Remember me
          </label>
          <a href="#" style={{ color: 'rgba(192,221,151,0.65)', textDecoration: 'none', fontSize: 12 }}>
            Forgot password?
          </a>
        </div>

        {/* Submit */}
        <button style={{
          width: '100%', padding: 12,
          background: '#639922', border: 'none', borderRadius: 8,
          color: '#fff', fontFamily: "'DM Sans', sans-serif",
          fontSize: 14, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.02em',
        }}>
          Sign In to AgriData
        </button>

        {/* Divider */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          margin: '1.25rem 0 0.5rem',
          fontSize: 11, color: 'rgba(192,221,151,0.3)',
        }}>
          <div style={{ flex: 1, height: '0.5px', background: 'rgba(99,153,34,0.2)' }} />
          or
          <div style={{ flex: 1, height: '0.5px', background: 'rgba(99,153,34,0.2)' }} />
        </div>

        {/* Footer */}
        <p style={{
          textAlign: 'center', marginTop: '0.25rem',
          fontSize: 11, color: 'rgba(192,221,151,0.35)',
          fontWeight: 300, lineHeight: 1.7,
        }}>
          For account issues, contact your{' '}
          <strong style={{ fontWeight: 500, color: 'rgba(192,221,151,0.5)' }}>Regional NIA Office</strong> or email<br />
          <a href="mailto:itsupport@nia.gov.ph" style={{ color: 'rgba(192,221,151,0.5)' }}>
            itsupport@nia.gov.ph
          </a>
        </p>
      </div>
    </div>
  );
}