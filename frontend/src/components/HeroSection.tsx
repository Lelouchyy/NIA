export default function HeroSection() {
  return (
    <div style={{ padding: '4rem 4rem 4rem 0', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(2.4rem, 4vw, 3.6rem)', fontWeight: 700,
        color: 'var(--white)', lineHeight: 1.15, letterSpacing: '-0.01em',
      }}>
        Empowering <em style={{ fontStyle: 'normal', color: 'var(--green-100)' }}>Philippine Agriculture</em> Through Integrated Data
      </h2>

      <p style={{ fontSize: 15, fontWeight: 300, color: 'rgba(192,221,151,0.75)', lineHeight: 1.75, maxWidth: 480 }}>
        The NIA Agricultural Data Management System consolidates irrigation infrastructure, crop data, and field operations across all regions — enabling data-driven decisions for sustainable food production.
      </p>

      <div style={{ display: 'flex', gap: '2.5rem', marginTop: '0.5rem' }}>
        {[
          { num: '1.73M', label: 'Hectares Served' },
          { num: '246', label: 'Irrigation Systems' },
          { num: '17', label: 'Regions' },
        ].map((stat, i) => (
          <>
            {i > 0 && <div key={`div-${i}`} style={{ width: '0.5px', background: 'rgba(99,153,34,0.3)', height: 40, alignSelf: 'center' }} />}
            <div key={stat.num} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 700, color: 'var(--white)', lineHeight: 1 }}>{stat.num}</span>
              <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--green-100)', opacity: 0.7 }}>{stat.label}</span>
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
