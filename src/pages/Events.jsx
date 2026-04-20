import { useScrollReveal } from '../hooks/useScrollReveal';

const eventTypes = [
  { icon: '🎂', name: 'Birthday Parties', desc: 'Celebrate your special day above the city with a private rooftop setup, custom décor, and priority court booking.' },
  { icon: '💼', name: 'Corporate Meetups', desc: 'Premium venue for team outings, client entertainment, and corporate socials with dedicated service.' },
  { icon: '💑', name: 'Couple Dates', desc: 'An intimate rooftop setting with skyline views, candlelit café ambience, and unforgettable moments.' },
  { icon: '🎓', name: 'College Gatherings', desc: 'Sports + food combo events perfect for college groups, fests, and friend reunions.' },
  { icon: '🏆', name: 'Tournaments', desc: 'Official pickleball and football tournaments with prizes, referees, and live scoring.' },
  { icon: '📺', name: 'Live Screenings', desc: 'Watch the big match, IPL, or a blockbuster on our rooftop screen with food and drinks.' },
];

const upcomingEvents = [
  { title: 'Pickleball Open Tournament', date: 'April 28, 2026', time: '4 PM – 9 PM', spots: '8 slots left', color: '#c9a84c' },
  { title: 'IPL Live Screening Night', date: 'May 2, 2026', time: '7 PM – 11 PM', spots: 'Free entry', color: '#2d5a3d' },
  { title: 'Birthday Bash Package', date: 'Book Anytime', time: '1 PM – 11 PM', spots: 'Private booking', color: '#8b7355' },
  { title: 'Corporate 5v5 Football', date: 'May 10, 2026', time: '5 PM – 8 PM', spots: '4 teams left', color: '#c9a84c' },
];

export default function Events({ setPage }) {
  const [ref1, vis1] = useScrollReveal();
  const [ref2, vis2] = useScrollReveal();

  return (
    <div style={{ paddingTop: '100px' }}>
      {/* Hero */}
      <section style={{
        position: 'relative', padding: '80px 0 60px',
        background: 'linear-gradient(180deg, #0d2818 0%, #0a0a0a 100%)',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/cafe1.png')", backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.12 }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '16px' }}>
            Celebrate Above the City
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(44px, 6vw, 80px)', color: '#f5f0e8', fontWeight: 300, marginBottom: '20px' }}>
            <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Events</span> & Experiences
          </h1>
          <p style={{ color: '#9a9a8a', maxWidth: '500px', margin: '0 auto', fontSize: '16px', lineHeight: 1.9 }}>
            From intimate rooftop dates to full-scale tournaments — every occasion finds its home at Sip & Score.
          </p>
        </div>
      </section>

      {/* Event types */}
      <section style={{ background: '#0a0a0a' }} ref={ref1}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 4vw, 52px)', color: '#f5f0e8', fontWeight: 300 }}>
              Every Occasion, <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Elevated</span>
            </h2>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px',
            opacity: vis1 ? 1 : 0, transform: vis1 ? 'none' : 'translateY(40px)',
            transition: 'all 0.9s ease',
          }}>
            {eventTypes.map((e, i) => (
              <div key={i} style={{
                background: '#0d1a12', border: '1px solid rgba(201,168,76,0.12)',
                padding: '40px', transition: 'all 0.4s ease',
              }}
              onMouseEnter={el => { el.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; el.currentTarget.style.transform = 'translateY(-6px)'; }}
              onMouseLeave={el => { el.currentTarget.style.borderColor = 'rgba(201,168,76,0.12)'; el.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ fontSize: '40px', marginBottom: '20px' }}>{e.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', color: '#c9a84c', marginBottom: '16px' }}>{e.name}</h3>
                <p style={{ color: '#9a9a8a', fontSize: '14px', lineHeight: 1.8 }}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section style={{ background: '#070f0a' }} ref={ref2}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 4vw, 52px)', color: '#f5f0e8', fontWeight: 300 }}>
              Upcoming <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Events</span>
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {upcomingEvents.map((event, i) => (
              <div key={i} style={{
                background: '#0d1a12', border: '1px solid rgba(201,168,76,0.12)',
                padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px',
                opacity: vis2 ? 1 : 0, transform: vis2 ? 'none' : 'translateX(-30px)',
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ width: '4px', height: '60px', background: event.color, flexShrink: 0 }} />
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', color: '#f5f0e8', marginBottom: '8px' }}>{event.title}</h3>
                    <div style={{ display: 'flex', gap: '24px', color: '#9a9a8a', fontSize: '13px' }}>
                      <span>📅 {event.date}</span>
                      <span>⏰ {event.time}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ padding: '6px 16px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c', fontSize: '12px', letterSpacing: '1px' }}>
                    {event.spots}
                  </div>
                  <button style={{
                    padding: '12px 28px', background: '#c9a84c', color: '#0a0a0a',
                    border: 'none', cursor: 'pointer', fontSize: '11px', letterSpacing: '2px',
                    textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                  }}>
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Private Event */}
      <section style={{ background: '#0a0a0a', padding: '100px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '4px', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '1px', background: '#c9a84c' }} /> Private Events
              </div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 3vw, 48px)', color: '#f5f0e8', fontWeight: 300, lineHeight: 1.3, marginBottom: '24px' }}>
                Host Your Next Event<br /><span style={{ fontStyle: 'italic', color: '#c9a84c' }}>Above the City</span>
              </h2>
              <p style={{ color: '#9a9a8a', fontSize: '15px', lineHeight: 1.9, marginBottom: '40px' }}>
                Exclusive rooftop venue available for private bookings. Our team will customize every detail — from décor and menu to entertainment and sports packages.
              </p>
              <a href="https://wa.me/91?text=Hi, I'd like to book a private event at Sip and Score" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-block', padding: '16px 48px', background: '#c9a84c', color: '#0a0a0a',
                textDecoration: 'none', fontSize: '12px', letterSpacing: '3px',
                textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
              }}>
                Inquire on WhatsApp
              </a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <img src="/images/cafe1.png" alt="" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <img src="/images/neon-sign.png" alt="" style={{ width: '100%', height: '240px', objectFit: 'cover', marginTop: '24px' }} />
              <img src="/images/cafe-sign.png" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <img src="/images/pickleball.png" alt="" style={{ width: '100%', height: '200px', objectFit: 'cover', marginTop: '-24px' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
