export default function Navbar() {
  return (
    <nav style={{
      position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '1.25rem 3rem',
      borderBottom: '0.5px solid rgba(99,153,34,0.25)',
      background: 'rgba(23,52,4,0.6)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 48, height: 48, background: 'var(--green-600)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 700,
          color: 'var(--white)', border: '2px solid var(--green-100)', flexShrink: 0,
        }}>NIA</div>
        <div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700,
            color: 'var(--white)', letterSpacing: '0.02em', lineHeight: 1.2,
          }}>National Irrigation Administration</h1>
          <span style={{
            fontSize: 11, fontWeight: 400, color: 'var(--green-100)',
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>Republic of the Philippines</span>
        </div>
      </div>

      <div style={{
        fontSize: 11, background: 'var(--green-600)', color: 'var(--white)',
        padding: '4px 12px', borderRadius: 20, fontWeight: 500,
      }}>AgriData System v2.0</div>
    </nav>
  );
}
