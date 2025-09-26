import { Link } from 'react-router-dom';
import ImageWithFallback from '../components/ImageWithFallback';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: 16 }}>
      <section className="card" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20, alignItems: 'center', marginBottom: 20, padding: 20 }}>
        <div>
          <h1 className="accent-red" style={{ marginTop: 0 }}>Welcome to Our Learning Hub</h1>
          <p style={{ color: 'var(--muted)', fontSize: 18 }}>Quality education with engaging programs for young learners.</p>
          <Link to="/programs" className="button-primary">Explore Programs</Link>
        </div>
        <ImageWithFallback src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&auto=format&fit=crop&w=1200" alt="Hero" style={{ width: '100%', borderRadius: 12, minHeight: 220, objectFit: 'cover' }} />
      </section>

      <section className="card" style={{ padding: 20, marginBottom: 20 }}>
        <h2 style={{ marginTop: 0 }}>About Highlight</h2>
        <p style={{ color: 'var(--muted)' }}>We believe in nurturing creativity, curiosity, and confidence in every child.</p>
        <Link to="/about" style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>Read More →</Link>
      </section>

      <section>
        <h2>Why Choose Us</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {[{
            title: 'Interactive Curriculum',
            text: 'Engaging lessons that blend play and exploration.'
          }, {
            title: 'Experienced Teachers',
            text: 'Caring mentors who guide every child’s growth.'
          }, {
            title: 'Safe & Creative Environment',
            text: 'A welcoming space designed for young learners.'
          }].map((c) => (
            <div key={c.title} className="card" style={{ padding: 16 }}>
              <h3 style={{ marginTop: 0 }}>{c.title}</h3>
              <p style={{ marginBottom: 0, color: 'var(--muted)' }}>{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
} 