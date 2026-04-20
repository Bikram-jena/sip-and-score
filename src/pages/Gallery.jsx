import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const categories = ['All', 'Café', 'Sports', 'Food', 'Ambience'];

const photos = [
  { src: '/images/cafe1.png', cat: 'Café', span: 'tall' },
  { src: '/images/pickleball.png', cat: 'Sports', span: 'normal' },
  { src: '/images/coffee.png', cat: 'Food', span: 'normal' },
  { src: '/images/neon-sign.png', cat: 'Ambience', span: 'wide' },
  { src: '/images/cafe2.png', cat: 'Café', span: 'tall' },
  { src: '/images/pizza.png', cat: 'Food', span: 'normal' },
  { src: '/images/cafe-sign.png', cat: 'Ambience', span: 'normal' },
  { src: '/images/food1.png', cat: 'Food', span: 'normal' },
  { src: '/images/cafe3.png', cat: 'Café', span: 'wide' },
  { src: '/images/mirror.png', cat: 'Ambience', span: 'normal' },
  { src: '/images/food2.png', cat: 'Food', span: 'normal' },
  { src: '/images/pasta.png', cat: 'Food', span: 'normal' },
  { src: '/images/cafe4.png', cat: 'Café', span: 'tall' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [ref, vis] = useScrollReveal(0.05);

  const filtered = activeCategory === 'All' ? photos : photos.filter(p => p.cat === activeCategory);

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Hero */}
      <section style={{
        position: 'relative', padding: '80px 0 60px',
        background: 'linear-gradient(180deg, #0d2818 0%, #0a0a0a 100%)',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/cafe2.png')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '16px' }}>
            Visual Stories
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(44px, 6vw, 80px)', color: '#f5f0e8', fontWeight: 300 }}>
            Our <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Gallery</span>
          </h1>
        </div>
      </section>

      {/* Filter tabs */}
      <div style={{ background: '#070f0a', borderBottom: '1px solid rgba(201,168,76,0.15)', padding: '0' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0', justifyContent: 'center' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: '18px 28px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase',
                fontFamily: "'DM Sans', sans-serif",
                color: activeCategory === cat ? '#c9a84c' : '#9a9a8a',
                borderBottom: activeCategory === cat ? '2px solid #c9a84c' : '2px solid transparent',
                transition: 'all 0.3s',
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <section style={{ background: '#0a0a0a', padding: '60px 0' }}>
        <div className="container" ref={ref}>
          <div style={{
            columns: '3 280px', columnGap: '16px',
            opacity: vis ? 1 : 0, transition: 'opacity 0.9s ease',
          }}>
            {filtered.map((photo, i) => (
              <div key={i} onClick={() => setLightbox(photo.src)} style={{
                breakInside: 'avoid', marginBottom: '16px', cursor: 'zoom-in',
                overflow: 'hidden', position: 'relative',
              }}>
                <img src={photo.src} alt={photo.cat} style={{
                  width: '100%',
                  height: photo.span === 'tall' ? '420px' : photo.span === 'wide' ? '280px' : '280px',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.5s ease, filter 0.3s ease',
                  filter: 'brightness(0.85)',
                }}
                onMouseEnter={e => { e.target.style.transform = 'scale(1.04)'; e.target.style.filter = 'brightness(1)'; }}
                onMouseLeave={e => { e.target.style.transform = 'none'; e.target.style.filter = 'brightness(0.85)'; }}
                />
                <div style={{
                  position: 'absolute', bottom: '12px', left: '12px',
                  background: 'rgba(10,10,10,0.7)', backdropFilter: 'blur(8px)',
                  padding: '4px 12px', fontSize: '10px', letterSpacing: '2px',
                  color: '#c9a84c', textTransform: 'uppercase',
                }}>
                  {photo.cat}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section style={{ background: '#070f0a', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '20px' }}>
            Follow Along
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px, 4vw, 48px)', color: '#f5f0e8', fontWeight: 300, marginBottom: '16px' }}>
            More on <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Instagram</span>
          </h2>
          <p style={{ color: '#9a9a8a', marginBottom: '32px', fontSize: '15px' }}>@sipandscore__</p>
          <a href="https://www.instagram.com/sipandscore__/" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block', padding: '14px 40px',
            background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
            color: '#fff', textDecoration: 'none', fontSize: '12px', letterSpacing: '2px',
            textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
          }}>
            📸 Follow on Instagram
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 2000,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out',
          padding: '40px',
        }}>
          <button onClick={() => setLightbox(null)} style={{
            position: 'absolute', top: '24px', right: '32px',
            background: 'none', border: 'none', color: '#c9a84c', fontSize: '32px', cursor: 'pointer',
          }}>✕</button>
          <img src={lightbox} alt="" style={{ maxWidth: '90vw', maxHeight: '85vh', objectFit: 'contain' }} />
        </div>
      )}
    </div>
  );
}
