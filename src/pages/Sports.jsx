import { useState } from 'react';

const sports = [
  {id:'pickleball',name:'Pickleball',tagline:'The fastest growing sport in India',img:'/images/pickleball.png',price:'₹300',per:'per 30 min',capacity:'4 players',icon:'🏓',
    desc:"India's fastest-growing sport on our premium indoor court. Fully equipped with professional paddles and high-intensity LED lighting.",
    features:['Professional paddles provided','High-intensity LED lighting','Fully enclosed court','Coaching available on request'],
    slots:['1:00 PM','1:30 PM','2:00 PM','3:00 PM','3:30 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'],
    rules:['Max 4 players per session','Sports footwear mandatory','Arrive 10 mins early','Cancellation 2 hours prior'],
  },
  {id:'cricket',name:'Cricket Nets',tagline:'Perfect your technique above the city',img:'/images/cafe1.png',price:'₹200',per:'per 30 min',capacity:'6 players',icon:'🏏',
    desc:'Hone your batting and bowling skills at our rooftop cricket nets. Ideal for practice sessions or group training under the Cuttack sky.',
    features:['Full cricket equipment','Batting & bowling nets','Rooftop setting','Evening slots available'],
    slots:['1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'],
    rules:['Max 6 players','Appropriate footwear required','Equipment care mandatory','No aggressive play'],
  },
  {id:'football',name:'Football Turf',tagline:'Rooftop 5-a-side under floodlights',img:'/images/cafe2.png',price:'₹500',per:'per 60 min',capacity:'10 players',icon:'⚽',
    desc:'Premium AstroTurf football ground with full floodlights for epic night matches and a stunning rooftop setting.',
    features:['Premium AstroTurf surface','Full floodlights for night games','Goals and equipment included','Rooftop panorama views'],
    slots:['1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM'],
    rules:['Max 10 players (5v5)','Football boots recommended','Team captain responsible','Fair play enforced'],
  },
];

const passes = [
  {name:'Day Pass',price:'₹999',icon:'☀️',benefits:['Unlimited court access for 1 day','1 free coffee','Priority booking','Valid any day'],highlight:false},
  {name:'Monthly Premium',price:'₹4,999',icon:'⭐',benefits:['30 court sessions','3 free coffees per week','Priority slot booking','Event invites','15% cafe discount'],highlight:true},
  {name:'Group Pack',price:'₹2,499',icon:'👥',benefits:['5 court sessions','Valid for 1 month','For up to 4 people','1 complimentary snacks'],highlight:false},
];

export default function Sports() {
  const [active, setActive] = useState('pickleball');
  const [slot, setSlot] = useState(null);
  const sport = sports.find(s => s.id === active);

  return (
    <div style={{paddingTop:100}}>
      {/* Hero */}
      <section style={{position:'relative',padding:'80px 0 60px',background:'linear-gradient(180deg,#0d2818 0%,#0a0a0a 100%)',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/pickleball.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.1}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative',textAlign:'center'}}>
          <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Reserve Your Court</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(44px,6vw,80px)',color:'#f5f0e8',fontWeight:300}}>
            Sports <span style={{fontStyle:'italic',color:'#c9a84c'}}>Booking</span>
          </h1>
        </div>
      </section>

      {/* Tab selector */}
      <div style={{background:'#070f0a',borderBottom:'1px solid rgba(201,168,76,0.12)',position:'sticky',top:80,zIndex:100}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',display:'flex',gap:0}}>
          {sports.map(s=>(
            <button key={s.id} onClick={()=>{setActive(s.id);setSlot(null);}} style={{padding:'18px 36px',background:'none',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",color:active===s.id?'#c9a84c':'#6b6b5a',borderBottom:active===s.id?'2px solid #c9a84c':'2px solid transparent',transition:'all 0.3s'}}>
              {s.icon} {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sport detail */}
      <section style={{background:'#0a0a0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:72,alignItems:'start'}}>
            <div>
              <div style={{position:'relative',marginBottom:36}}>
                <img src={sport.img} alt={sport.name} style={{width:'100%',height:380,objectFit:'cover'}}/>
                <div style={{position:'absolute',bottom:20,left:20,background:'#c9a84c',color:'#0a0a0a',padding:'6px 18px',fontSize:11,letterSpacing:'2px',textTransform:'uppercase',fontWeight:600}}>{sport.capacity}</div>
              </div>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:40,color:'#f5f0e8',marginBottom:8}}>{sport.name}</h2>
              <p style={{color:'#c9a84c',fontSize:12,letterSpacing:'2px',textTransform:'uppercase',marginBottom:18}}>{sport.tagline}</p>
              <p style={{color:'#7a7a6a',fontSize:15,lineHeight:1.9,marginBottom:28}}>{sport.desc}</p>
              <div style={{marginBottom:28}}>
                <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:14}}>Includes</div>
                {sport.features.map((f,i)=>(
                  <div key={i} style={{display:'flex',alignItems:'center',gap:12,padding:'8px 0',borderBottom:'1px solid rgba(255,255,255,0.04)'}}>
                    <div style={{width:5,height:5,background:'#c9a84c',borderRadius:'50%',flexShrink:0}}/>
                    <span style={{color:'#b0a898',fontSize:14}}>{f}</span>
                  </div>
                ))}
              </div>
              <div style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.13)',padding:24}}>
                <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:14}}>Court Rules</div>
                {sport.rules.map((r,i)=>(
                  <div key={i} style={{display:'flex',gap:12,padding:'5px 0',color:'#6b6b5a',fontSize:13}}>
                    <span style={{color:'#c9a84c'}}>0{i+1}.</span> {r}
                  </div>
                ))}
              </div>
            </div>
            <div style={{position:'sticky',top:160}}>
              <div style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.2)',padding:40}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:28}}>
                  <div>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:48,color:'#c9a84c',lineHeight:1}}>{sport.price}</div>
                    <div style={{fontSize:10,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase'}}>{sport.per}</div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontSize:10,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase'}}>Hours</div>
                    <div style={{color:'#f5f0e8',fontSize:15,marginTop:4}}>1 PM – 11 PM</div>
                  </div>
                </div>
                <div style={{fontSize:10,letterSpacing:'2px',color:'#c9a84c',textTransform:'uppercase',marginBottom:14}}>Select Time Slot</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:7,marginBottom:28}}>
                  {sport.slots.map(s=>(
                    <button key={s} onClick={()=>setSlot(s)} style={{padding:'9px 4px',background:slot===s?'#c9a84c':'transparent',border:`1px solid ${slot===s?'#c9a84c':'rgba(201,168,76,0.18)'}`,color:slot===s?'#0a0a0a':'#6b6b5a',cursor:'pointer',fontSize:11,fontFamily:"'DM Sans',sans-serif",transition:'all 0.2s'}}
                      onMouseEnter={e=>{if(slot!==s){e.currentTarget.style.borderColor='#c9a84c';e.currentTarget.style.color='#c9a84c';}}}
                      onMouseLeave={e=>{if(slot!==s){e.currentTarget.style.borderColor='rgba(201,168,76,0.18)';e.currentTarget.style.color='#6b6b5a';}}}>
                      {s}
                    </button>
                  ))}
                </div>
                <a href={`https://wa.me/919777650103?text=Hi! I want to book ${sport.name}${slot?' at '+slot:''}.`} target="_blank" rel="noopener noreferrer"
                  style={{display:'block',textAlign:'center',padding:16,background:slot?'#c9a84c':'rgba(201,168,76,0.15)',color:slot?'#0a0a0a':'#6b6b5a',textDecoration:'none',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,marginBottom:12,transition:'all 0.3s'}}>
                  {slot?`Book ${slot} on WhatsApp`:'Select a Time Slot'}
                </a>
                <a href="https://playspots.in" target="_blank" rel="noopener noreferrer"
                  style={{display:'block',textAlign:'center',padding:13,background:'transparent',border:'1px solid rgba(255,255,255,0.1)',color:'#7a7a6a',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",transition:'all 0.3s'}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.4)';e.currentTarget.style.color='#c9a84c';}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.1)';e.currentTarget.style.color='#7a7a6a';}}>
                  Book via PlaySpots
                </a>
                <div style={{textAlign:'center',marginTop:16,color:'#4a4a3a',fontSize:11}}>Powered by <span style={{color:'#c9a84c'}}>PlaySpots</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Passes */}
      <section style={{background:'#070f0a',padding:'100px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{textAlign:'center',marginBottom:64}}>
            <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>For Regular Players</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,4vw,52px)',color:'#f5f0e8',fontWeight:300}}>
              Premium <span style={{fontStyle:'italic',color:'#c9a84c'}}>Passes</span>
            </h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:24}}>
            {passes.map((p,i)=>(
              <div key={i} style={{background:p.highlight?'linear-gradient(135deg,#0d2818,#1a3d22)':'#0d1a12',border:`1px solid ${p.highlight?'rgba(201,168,76,0.5)':'rgba(201,168,76,0.13)'}`,padding:'48px 36px',position:'relative',transition:'all 0.4s'}}
                onMouseEnter={e=>e.currentTarget.style.transform='translateY(-8px)'}
                onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                {p.highlight && <div style={{position:'absolute',top:-1,left:'50%',transform:'translateX(-50%)',background:'#c9a84c',color:'#0a0a0a',padding:'4px 20px',fontSize:9,letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:700}}>Most Popular</div>}
                <div style={{fontSize:36,marginBottom:16}}>{p.icon}</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,color:'#f5f0e8',marginBottom:6}}>{p.name}</div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:44,color:'#c9a84c',marginBottom:28}}>{p.price}<span style={{fontSize:16,color:'#6b6b5a',fontFamily:"'DM Sans',sans-serif",fontWeight:300}}>/pass</span></div>
                {p.benefits.map((b,j)=>(
                  <div key={j} style={{display:'flex',alignItems:'center',gap:10,padding:'7px 0',borderBottom:'1px solid rgba(255,255,255,0.04)',color:'#b0a898',fontSize:13}}>
                    <span style={{color:'#c9a84c',fontSize:10}}>✓</span> {b}
                  </div>
                ))}
                <a href={`https://wa.me/919777650103?text=Hi! I am interested in the ${p.name} pass.`} target="_blank" rel="noopener noreferrer"
                  style={{display:'block',marginTop:28,padding:'12px',background:p.highlight?'#c9a84c':'transparent',border:`1px solid ${p.highlight?'#c9a84c':'rgba(201,168,76,0.4)'}`,color:p.highlight?'#0a0a0a':'#c9a84c',textAlign:'center',fontSize:'10px',letterSpacing:'2px',textTransform:'uppercase',textDecoration:'none',fontFamily:"'DM Sans',sans-serif",fontWeight:p.highlight?700:400}}>
                  Get This Pass
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tournament CTA */}
      <section style={{background:'#0a0a0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{position:'relative',overflow:'hidden',background:'linear-gradient(135deg,#0d2818 0%,#1a3d22 100%)',border:'1px solid rgba(201,168,76,0.25)',padding:'64px 56px'}}>
            <div style={{position:'absolute',right:-40,top:-40,fontFamily:"'Bebas Neue',sans-serif",fontSize:200,color:'rgba(201,168,76,0.04)',lineHeight:1,pointerEvents:'none'}}>PLAY</div>
            <div style={{position:'relative',display:'grid',gridTemplateColumns:'1fr auto',gap:40,alignItems:'center',flexWrap:'wrap'}}>
              <div>
                <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>🏆 Upcoming Tournament</div>
                <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:'#f5f0e8',fontWeight:300,marginBottom:16}}>
                  Pickleball Open — April 28, 2026
                </h2>
                <p style={{color:'#7a7a6a',fontSize:15,lineHeight:1.8,marginBottom:24,maxWidth:520}}>
                  Our first official rooftop pickleball tournament. Register your team, compete for prizes worth ₹5,000, and claim the title of Cuttack's best.
                </p>
                <div style={{display:'flex',gap:32}}>
                  {[['🎯','8 teams','Maximum slots'],['🏆','₹5,000','Prize pool'],['📅','April 28','4 PM onwards']].map(([ic,val,sub])=>(
                    <div key={val}><div style={{fontSize:20,marginBottom:4}}>{ic}</div><div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:'#c9a84c'}}>{val}</div><div style={{fontSize:11,color:'#6b6b5a'}}>{sub}</div></div>
                  ))}
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:12,minWidth:180}}>
                <a href="https://wa.me/919777650103?text=Hi! I want to register for the Pickleball Tournament on April 28." target="_blank" rel="noopener noreferrer"
                  style={{display:'block',padding:'15px 32px',background:'#c9a84c',color:'#0a0a0a',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:700,textAlign:'center'}}>
                  Register Team
                </a>
                <a href="https://wa.me/919777650103" target="_blank" rel="noopener noreferrer"
                  style={{display:'block',padding:'13px 32px',background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",textAlign:'center'}}>
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
