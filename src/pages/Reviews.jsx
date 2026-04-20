import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const reviews = [
  {name:'Aryan Sharma',date:'April 2026',stars:5,tag:'Sports + Café',text:'Best rooftop experience in all of Cuttack. The pickleball court is pro-level and the cold coffee hits different after a game. 10/10 will keep coming back.'},
  {name:'Priya Das',date:'March 2026',stars:5,tag:'Date Night',text:'Perfect date night spot. The fairy lights, the food, the skyline — absolutely stunning. My partner and I were blown away by how premium everything felt.'},
  {name:'Rahul Panda',date:'March 2026',stars:5,tag:'Football Turf',text:'Came for the turf, stayed for the pizza. Now I come every weekend. This place is genuinely addictive. The night matches under floodlights are a vibe.'},
  {name:'Sneha Mohanty',date:'February 2026',stars:5,tag:'Birthday Party',text:'Hosted my birthday bash here. The team was so helpful with setup, the food was amazing, and the views at night were magical. Highly recommend for events.'},
  {name:'Karan Mishra',date:'February 2026',stars:4,tag:'Corporate Outing',text:'Organised a corporate outing for 20 people. Smooth experience overall, great ambience, and the sports activities were a hit with the team. Will book again.'},
  {name:'Ananya Roy',date:'January 2026',stars:5,tag:'Content Creator',text:'As a content creator, this place is a goldmine. Every corner is aesthetic, the lighting is perfect, and the staff are super accommodating. A must-visit.'},
  {name:'Vivek Nair',date:'January 2026',stars:5,tag:'Cricket Nets',text:'The cricket nets are surprisingly good for a rooftop setup. Clean, well-maintained, and the staff are helpful. Plus the chai after nets is perfect.'},
  {name:'Pooja Singh',date:'December 2025',stars:5,tag:'Café',text:'The four cheese pizza here is unreal. The mocktails are creative and the pasta is so good. Best café food I have had in Cuttack, no contest.'},
  {name:'Deepak Sahu',date:'December 2025',stars:4,tag:'Pickleball',text:'Played pickleball for the first time here. The staff taught us the rules and the court is really well done. Great experience for beginners.'},
];

const tags = ['All', 'Sports + Café', 'Date Night', 'Birthday Party', 'Corporate Outing', 'Content Creator', 'Football Turf', 'Cricket Nets', 'Pickleball', 'Café'];

export default function Reviews() {
  const [filter, setFilter] = useState('All');
  const [r1,v1] = useScrollReveal(0.05);

  const filtered = filter === 'All' ? reviews : reviews.filter(r => r.tag === filter);

  return (
    <div style={{paddingTop:100}}>
      {/* Hero */}
      <section style={{position:'relative',padding:'80px 0 60px',background:'linear-gradient(180deg,#0d2818 0%,#0a0a0a 100%)',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/cafe2.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.1}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative',textAlign:'center'}}>
          <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Guest Experiences</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(44px,6vw,80px)',color:'#f5f0e8',fontWeight:300}}>
            Customer <span style={{fontStyle:'italic',color:'#c9a84c'}}>Reviews</span>
          </h1>

          {/* Rating summary */}
          <div style={{display:'flex',justifyContent:'center',gap:60,marginTop:48,flexWrap:'wrap'}}>
            {[{val:'4.8',label:'Overall Rating',icon:'⭐'},{val:'674+',label:'Instagram Followers',icon:'📸'},{val:'100%',label:'Recommend Us',icon:'❤️'}].map((s,i)=>(
              <div key={i} style={{textAlign:'center'}}>
                <div style={{fontSize:36,marginBottom:6}}>{s.icon}</div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:48,color:'#c9a84c',lineHeight:1}}>{s.val}</div>
                <div style={{fontSize:11,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase',marginTop:6}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <div style={{background:'#070f0a',borderBottom:'1px solid rgba(201,168,76,0.12)',padding:'20px 40px',overflowX:'auto'}}>
        <div style={{display:'flex',gap:8,minWidth:'max-content',margin:'0 auto',maxWidth:1280}}>
          {tags.map(t=>(
            <button key={t} onClick={()=>setFilter(t)} style={{padding:'8px 18px',background:filter===t?'#c9a84c':'transparent',border:`1px solid ${filter===t?'#c9a84c':'rgba(201,168,76,0.2)'}`,color:filter===t?'#0a0a0a':'#7a7a6a',cursor:'pointer',fontSize:'11px',letterSpacing:'1px',fontFamily:"'DM Sans',sans-serif",transition:'all 0.2s',whiteSpace:'nowrap'}}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews grid */}
      <section style={{background:'#0a0a0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}} ref={r1}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:24,opacity:v1?1:0,transition:'opacity 0.9s'}}>
            {filtered.map((rev,i)=>(
              <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.13)',padding:'36px',position:'relative',transition:'all 0.3s'}}
                onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.4)'}
                onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.13)'}>
                <div style={{position:'absolute',top:20,right:24,fontSize:11,letterSpacing:'1px',color:'#c9a84c',background:'rgba(201,168,76,0.1)',padding:'3px 10px',border:'1px solid rgba(201,168,76,0.2)'}}>
                  {rev.tag}
                </div>
                <div style={{fontSize:40,color:'rgba(201,168,76,0.15)',fontFamily:"'Cormorant Garamond',serif",lineHeight:1,marginBottom:8}}>"</div>
                <div style={{color:'#c9a84c',marginBottom:14}}>{'★'.repeat(rev.stars)}</div>
                <p style={{color:'#b0a898',fontSize:14,lineHeight:1.8,marginBottom:24,fontStyle:'italic'}}>{rev.text}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{fontSize:11,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase'}}>— {rev.name}</div>
                  <div style={{fontSize:11,color:'#4a4a3a'}}>{rev.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Write a review CTA */}
      <section style={{background:'#070f0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',textAlign:'center'}}>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:'#f5f0e8',fontWeight:300,marginBottom:16}}>
            Loved Your <span style={{fontStyle:'italic',color:'#c9a84c'}}>Experience?</span>
          </h2>
          <p style={{color:'#7a7a6a',marginBottom:36,fontSize:15}}>Share your story and help others discover Sip & Score</p>
          <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
            <a href="https://g.page/r/review" target="_blank" rel="noopener noreferrer"
              style={{display:'inline-block',padding:'13px 36px',background:'#c9a84c',color:'#0a0a0a',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>
              ⭐ Write on Google
            </a>
            <a href="https://www.instagram.com/sipandscore__/" target="_blank" rel="noopener noreferrer"
              style={{display:'inline-block',padding:'13px 36px',background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif"}}>
              📸 Tag on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
