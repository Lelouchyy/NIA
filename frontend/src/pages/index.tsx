import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import LoginCard from '../components/LoginCard';
import PageFooter from '../components/PageFooter';

export default function NIALandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--green-900)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(99,153,34,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(99,153,34,0.1) 0%, transparent 40%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(99,153,34,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(99,153,34,0.05) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />
      <span style={{ display: 'inline-block', opacity: 0.12, position: 'absolute', pointerEvents: 'none', bottom: '10%', left: '5%', fontSize: 180, transform: 'rotate(-15deg)' }}>🌾</span>
      <span style={{ display: 'inline-block', opacity: 0.12, position: 'absolute', pointerEvents: 'none', top: '15%', right: '3%', fontSize: 120, transform: 'rotate(20deg)' }}>🌿</span>

      <Navbar />

      <main style={{
        flex: 1, display: 'grid', gridTemplateColumns: '1fr 420px',
        position: 'relative', zIndex: 5, padding: '0 3rem',
        alignItems: 'center', minHeight: 'calc(100vh - 80px)',
      }}>
        <HeroSection />
        <LoginCard />
      </main>

      <PageFooter />
    </div>
  );
}
