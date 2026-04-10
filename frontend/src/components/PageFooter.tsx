export default function PageFooter() {
  return (
    <footer style={{
      position: 'relative', zIndex: 5,
      borderTop: '0.5px solid rgba(99,153,34,0.15)',
      padding: '1rem 3rem', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', background: 'rgba(23,52,4,0.4)',
    }}>
      <span style={{ fontSize: 11, color: 'var(--green-100)', opacity: 0.4, fontWeight: 300 }}>
        © 2024 National Irrigation Administration — Republic of the Philippines
      </span>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {['Privacy Policy', 'Terms of Use', 'Accessibility', 'Help Desk'].map((link) => (
          <a key={link} href="#" style={{ fontSize: 11, color: 'var(--green-100)', opacity: 0.4, textDecoration: 'none' }}>
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
