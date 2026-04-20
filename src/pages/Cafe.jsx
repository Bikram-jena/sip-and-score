import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const menuData = {
  starters: [
    { name: 'Nachos', price: '₹199' },
    { name: 'Loaded Nachos', price: '₹249' },
    { name: 'Cheese Garlic Bread', price: '₹169' },
  ],
  pizzas: [
    { name: 'Four Cheese Pizza', price: '₹449', img: '/images/pizza.png' },
    { name: 'Mexian Pizza', price: '₹399', img: '/images/pizza.png' },
    { name: 'Garden Fresh Veg Pizza', price: '₹349', img: '/images/food2.png' },
  ],
  pasta: [
    { name: 'Penne in White Sauce', price: '₹299', img: '/images/pasta.png' },
    { name: 'Pasta in Alfredo Sauce', price: '₹329', img: '/images/pasta.png' },
  ],
  burgers: [
    { name: 'Veg Monster Burger', price: '₹249' },
    { name: 'Extra Cheese Slice', price: '₹49' },
  ],
  coffee: [
    { name: 'Cappuccino / Americano', price: '₹99', img: '/images/coffee.png' },
    { name: 'Café Latte', price: '₹99', img: '/images/coffee.png' },
    { name: 'Mocha', price: '₹119', img: '/images/coffee.png' },
    { name: 'Affogato', price: '₹129' },
    { name: 'Espresso (Single/Double)', price: '₹69' },
    { name: 'Vanilla/Ice Cream Latte', price: '₹149' },
  ],
  mocktails: [
    { name: 'Virgin Mojito', price: '₹149' },
    { name: 'Green Apple', price: '₹149' },
    { name: 'Peach Iced Tea', price: '₹149' },
  ],
  milkshakes: [
    { name: 'Cutting Chai', price: '₹99' },
    { name: 'Cold coffee with Ice Cream', price: '₹149' },
    { name: 'Blue Coolada', price: '₹179' },
  ],
  desserts: [
    { name: 'Sizzling Brownie with Ice-cream', price: '₹199' },
    { name: 'Chocolate Lava Cake', price: '₹179' },
    { name: 'Blueberry Pastry', price: '₹149' },
    { name: 'Ice-cream Sundae', price: '₹159' },
  ],
};

const categories = [
  { key: 'coffee', label: '☕ Coffee' },
  { key: 'pizzas', label: '🍕 Pizzas' },
  { key: 'pasta', label: '🍝 Pasta' },
  { key: 'burgers', label: '🍔 Burgers' },
  { key: 'starters', label: '🥗 Starters' },
  { key: 'mocktails', label: '🍹 Mocktails' },
  { key: 'milkshakes', label: '🥤 Milkshakes' },
  { key: 'desserts', label: '🍮 Desserts' },
];

export default function Cafe() {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [ref1, vis1] = useScrollReveal();

  const items = menuData[activeCategory] || [];

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Hero */}
      <section style={{
        position: 'relative', padding: '80px 0 60px',
        background: 'linear-gradient(180deg, #0d2818 0%, #0a0a0a 100%)',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/cafe-sign.png')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '16px' }}>
            Curated Bites & Brews
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(44px, 6vw, 80px)', color: '#f5f0e8', fontWeight: 300, marginBottom: '20px' }}>
            The <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Café</span>
          </h1>
          <p style={{ color: '#9a9a8a', maxWidth: '500px', margin: '0 auto', fontSize: '16px', lineHeight: 1.9 }}>
            Come for the game. Stay for the café.
          </p>
        </div>
      </section>

      {/* Ambience Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', height: '280px', overflow: 'hidden' }}>
        {['/images/cafe1.png', '/images/cafe2.png', '/images/cafe-sign.png', '/images/cafe3.png', '/images/cafe4.png'].map((img, i) => (
          <div key={i} style={{ overflow: 'hidden', cursor: 'pointer' }}>
            <img src={img} alt="" style={{
              width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)',
              transition: 'all 0.5s ease',
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
            onMouseLeave={e => e.target.style.transform = 'none'}
            />
          </div>
        ))}
      </div>

      {/* Menu Section */}
      <section style={{ background: '#0a0a0a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 4vw, 52px)', color: '#f5f0e8', fontWeight: 300, marginBottom: '16px' }}>
              Our <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Menu</span>
            </h2>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)', maxWidth: '400px', margin: '0 auto' }} />
          </div>

          {/* Category tabs */}
          <div style={{
            display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '48px',
          }}>
            {categories.map(cat => (
              <button key={cat.key} onClick={() => setActiveCategory(cat.key)} style={{
                padding: '10px 20px', background: activeCategory === cat.key ? '#c9a84c' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${activeCategory === cat.key ? '#c9a84c' : 'rgba(201,168,76,0.2)'}`,
                color: activeCategory === cat.key ? '#0a0a0a' : '#9a9a8a',
                cursor: 'pointer', fontSize: '12px', letterSpacing: '1px',
                fontFamily: "'DM Sans', sans-serif", transition: 'all 0.3s',
              }}>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }} ref={ref1}>
            {items.map((item, i) => (
              <div key={i} style={{
                background: '#0d1a12', border: '1px solid rgba(201,168,76,0.12)',
                overflow: 'hidden',
                opacity: vis1 ? 1 : 0,
                transform: vis1 ? 'none' : 'translateY(20px)',
                transition: `all 0.6s ease ${i * 0.08}s`,
              }}>
                {item.img && (
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.85)' }} />
                  </div>
                )}
                <div style={{ padding: item.img ? '20px 24px' : '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#e8e4dc', fontSize: '15px' }}>{item.name}</span>
                  <span style={{ color: '#c9a84c', fontFamily: "'Bebas Neue', sans-serif", fontSize: '20px' }}>{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full menu image */}
      <section style={{ background: '#070f0a', padding: '80px 0' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '40px', color: '#f5f0e8', textAlign: 'center', marginBottom: '48px', fontWeight: 300 }}>
            Full <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Menu Card</span>
          </h2>
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <img src="/images/menu.png" alt="Full Menu" style={{ width: '100%', border: '1px solid rgba(201,168,76,0.2)' }} />
          </div>
        </div>
      </section>

      {/* Food gallery */}
      <section style={{ background: '#0a0a0a', padding: '80px 0' }}>
        <div className="container">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '40px', color: '#f5f0e8', textAlign: 'center', marginBottom: '48px', fontWeight: 300 }}>
            From Our <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Kitchen</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {['/images/coffee.png', '/images/pizza.png', '/images/food1.png', '/images/food2.png', '/images/pasta.png'].map((img, i) => (
              <div key={i} style={{ height: '240px', overflow: 'hidden', cursor: 'pointer' }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.target.style.transform = 'none'} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
