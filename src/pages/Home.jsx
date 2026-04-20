import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function isOpenNow() {
  const now = new Date();
  const h = now.getHours(), m = now.getMinutes();
  const mins = h * 60 + m;
  return mins >= 780 && mins < 1380; // 1PM=780, 11PM=1380
}

function Counter({ end, suffix='' }) {
  const [count, setCount] = useState(0);
  const [ref, vis] = useScrollReveal(0.5);
  useEffect(()=>{
    if(!vis) return;
    let s=0; const inc=end/60;
    const t=setInterval(()=>{s+=inc;if(s>=end){setCount(end);clearInterval(t);}else setCount(Math.floor(s));},25);
    return()=>clearInterval(t);
  },[vis,end]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home({ setPage }) {
  const [loaded, setLoaded] = useState(false);
  const open = isOpenNow();
  const [r1,v1]=useScrollReveal(); const [r2,v2]=useScrollReveal();
  const [r3,v3]=useScrollReveal(); const [r4,v4]=useScrollReveal();
  const [r5,v5]=useScrollReveal();

  useEffect(()=>{setTimeout(()=>setLoaded(true),120);},[]);
  const nav=(p)=>{setPage(p);window.scrollTo({top:0,behavior:'smooth'});};

  const sports=[
    {name:'Pickleball',img:'/images/pickleball.png',price:'₹300',duration:'30 min',desc:'Premium indoor court with pro-grade LED lighting and equipment.',icon:'🏓'},
    {name:'Cricket Nets',img:'/images/cafe2.png',price:'₹200',duration:'30 min',desc:'Practice your strokes at our rooftop cricket nets.',icon:'🏏'},
    {name:'Football Turf',img:'/images/cafe1.png',price:'₹500',duration:'60 min',desc:'5v5 AstroTurf ground with floodlights for epic night matches.',icon:'⚽'},
  ];

  const reviews=[
    {name:'Aryan Sharma',stars:5,text:'Best rooftop vibe in all of Cuttack. Pickleball court is pro level and the cold coffee is 🔥'},
    {name:'Priya Das',stars:5,text:'Perfect date night! The fairy lights, the food, the skyline — absolutely stunning every time.'},
    {name:'Rahul Panda',stars:5,text:'Came for the turf, stayed for the pizza. Now I come every weekend. This place is addictive!'},
  ];

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section style={{position:'relative',height:'100vh',display:'flex',alignItems:'center',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/cafe1.png')",backgroundSize:'cover',backgroundPosition:'center',filter:'brightness(0.3)',transform:'scale(1.04)',transition:'transform 8s ease'}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,rgba(6,6,6,0.92) 0%,rgba(13,40,24,0.55) 55%,rgba(6,6,6,0.85) 100%)'}}/>
        <div style={{position:'absolute',left:0,top:'15%',bottom:'15%',width:3,background:'linear-gradient(180deg,transparent,#c9a84c,transparent)'}}/>

        <div className="container" style={{position:'relative',zIndex:3,width:'100%',maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{opacity:loaded?1:0,transform:loaded?'none':'translateY(32px)',transition:'all 1.2s cubic-bezier(0.22,1,0.36,1)'}}>
            <div style={{display:'inline-flex',alignItems:'center',gap:12,marginBottom:32}}>
              <div style={{width:40,height:1,background:'#c9a84c'}}/>
              <span style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase'}}>Cuttack · Odisha · India</span>
            </div>
            <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(52px,8vw,108px)',fontWeight:300,lineHeight:0.95,color:'#f5f0e8',marginBottom:8}}>Where Sport</h1>
            <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(52px,8vw,108px)',fontWeight:700,lineHeight:0.95,color:'#c9a84c',marginBottom:32,fontStyle:'italic'}}>Meets Luxury</h1>
            <p style={{fontSize:13,color:'#8a8a7a',letterSpacing:'3px',textTransform:'uppercase',marginBottom:48}}>Rooftop Café · Pickleball · Cricket · Football Turf</p>
            <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
              <button onClick={()=>nav('sports')} style={{padding:'15px 44px',background:'#c9a84c',color:'#0a0a0a',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,transition:'all 0.3s'}}
                onMouseEnter={e=>e.currentTarget.style.background='#e8c96b'}
                onMouseLeave={e=>e.currentTarget.style.background='#c9a84c'}>
                Book a Court
              </button>
              <button onClick={()=>nav('about')} style={{padding:'15px 44px',background:'transparent',color:'#f5f0e8',border:'1px solid rgba(255,255,255,0.25)',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",transition:'all 0.3s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='#c9a84c';e.currentTarget.style.color='#c9a84c';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.25)';e.currentTarget.style.color='#f5f0e8';}}>
                Explore More
              </button>
            </div>
          </div>
        </div>

        {/* Open/Closed status card — fixed position, clean */}
        <div style={{position:'absolute',right:40,bottom:60,zIndex:4,
          background:'rgba(13,26,18,0.92)',backdropFilter:'blur(20px)',
          border:'1px solid rgba(201,168,76,0.25)',padding:'24px 28px',minWidth:220,
          opacity:loaded?1:0,transition:'opacity 1s ease 0.6s'}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:14}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:open?'#4ade80':'#f87171',boxShadow:`0 0 8px ${open?'#4ade80':'#f87171'}`}}/>
            <span style={{fontSize:10,letterSpacing:'3px',color:open?'#4ade80':'#f87171',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif"}}>
              {open?'Open Now':'Closed Now'}
            </span>
          </div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:'#f5f0e8',marginBottom:6}}>1 PM – 11 PM</div>
          <div style={{height:1,background:'rgba(201,168,76,0.2)',marginBottom:14}}/>
          <div style={{color:'#8a8a7a',fontSize:13,lineHeight:1.8}}>SGBL Mega Mart Rooftop<br/>CDA, Cuttack</div>
          <a href="https://wa.me/919777650103" target="_blank" rel="noopener noreferrer"
            style={{display:'block',marginTop:14,padding:'8px 0',background:'rgba(37,211,102,0.12)',border:'1px solid rgba(37,211,102,0.3)',color:'#4ade80',textAlign:'center',fontSize:10,letterSpacing:'2px',textTransform:'uppercase',textDecoration:'none',fontFamily:"'DM Sans',sans-serif"}}>
            💬 WhatsApp Us
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{position:'absolute',bottom:40,left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:8,zIndex:3}}>
          <div style={{fontSize:9,letterSpacing:'3px',color:'#6b6b5a',textTransform:'uppercase'}}>Scroll</div>
          <div style={{width:1,height:55,background:'linear-gradient(180deg,#c9a84c,transparent)',animation:'pulse 1.6s ease-in-out infinite'}}/>
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}} @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
      </section>

      {/* ═══ MARQUEE STRIP ═══ */}
      <div style={{background:'#0d2818',borderTop:'1px solid rgba(201,168,76,0.2)',borderBottom:'1px solid rgba(201,168,76,0.2)',padding:'20px 0',overflow:'hidden'}}>
        <div style={{display:'flex',gap:72,whiteSpace:'nowrap',animation:'marquee 22s linear infinite'}}>
          {['Rooftop Venue','Premium Café','Pickleball Court','Cricket Nets','Football Turf','Skyline Views','Private Events','Creator Shoots','Live Tournaments'].concat(
           ['Rooftop Venue','Premium Café','Pickleball Court','Cricket Nets','Football Turf','Skyline Views','Private Events','Creator Shoots','Live Tournaments']
          ).map((t,i)=>(
            <span key={i} style={{fontSize:11,letterSpacing:'3px',textTransform:'uppercase',color:i%2===0?'#c9a84c':'#6b6b5a',flexShrink:0}}>{t} ◆</span>
          ))}
        </div>
      </div>

      {/* ═══ STATS ═══ */}
      <section style={{background:'#0a0a0a',padding:'72px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:40,textAlign:'center'}}>
            {[{val:674,suf:'+',label:'Instagram Followers'},{val:3,suf:'',label:'Sports Facilities'},{val:10,suf:'hrs',label:'Daily Operations'},{val:45,suf:'+',label:'Instagram Posts'}].map((s,i)=>(
              <div key={i}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:60,color:'#c9a84c',lineHeight:1}}><Counter end={s.val} suffix={s.suf}/></div>
                <div style={{fontSize:11,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase',marginTop:8}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SIGNATURE EXPERIENCE ═══ */}
      <section style={{background:'#070f0a',padding:'100px 0'}} ref={r1}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center',opacity:v1?1:0,transform:v1?'none':'translateY(40px)',transition:'all 0.9s cubic-bezier(0.22,1,0.36,1)'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}}>
              <img src="/images/cafe1.png" alt="" style={{width:'100%',height:260,objectFit:'cover',filter:'brightness(0.88)'}}/>
              <img src="/images/neon-sign.png" alt="" style={{width:'100%',height:260,objectFit:'cover',marginTop:32}}/>
              <img src="/images/cafe-sign.png" alt="" style={{width:'100%',height:200,objectFit:'cover',marginTop:-32}}/>
              <img src="/images/pickleball.png" alt="" style={{width:'100%',height:200,objectFit:'cover'}}/>
            </div>
            <div>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
                <div style={{width:40,height:1,background:'#c9a84c'}}/>
                <span style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase'}}>The Experience</span>
              </div>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(34px,3.5vw,52px)',fontWeight:300,color:'#f5f0e8',lineHeight:1.2,marginBottom:24}}>
                Cuttack's Premier<br/><span style={{fontStyle:'italic',color:'#c9a84c'}}>Rooftop Destination</span>
              </h2>
              <p style={{color:'#7a7a6a',lineHeight:1.9,marginBottom:32,fontSize:15}}>
                Perched atop SGBL Mega Mart, Sip & Score is where the city comes alive. Challenge friends on our pickleball court, practice at the cricket nets, or dominate the football turf — then unwind with handcrafted coffee and gourmet bites as Cuttack's skyline unfolds before you.
              </p>
              <div style={{display:'flex',gap:40,marginBottom:40}}>
                {['Play Hard','Sip Well','Live More'].map(t=>(
                  <div key={t} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:'#c9a84c',fontStyle:'italic'}}>{t}</div>
                ))}
              </div>
              <button onClick={()=>nav('about')} style={{background:'none',border:'1px solid rgba(201,168,76,0.5)',color:'#c9a84c',padding:'13px 36px',cursor:'pointer',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",transition:'all 0.3s'}}
                onMouseEnter={e=>{e.currentTarget.style.background='#c9a84c';e.currentTarget.style.color='#0a0a0a';}}
                onMouseLeave={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color='#c9a84c';}}>
                Our Story
              </button>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){[data-grid]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ═══ SPORTS CARDS ═══ */}
      <section style={{background:'#0a0a0a',padding:'100px 0'}} ref={r2}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{textAlign:'center',marginBottom:64,opacity:v2?1:0,transition:'opacity 0.9s'}}>
            <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Play Your Game</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(34px,4vw,54px)',color:'#f5f0e8',fontWeight:300}}>World-Class Sports Facilities</h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:24,opacity:v2?1:0,transform:v2?'none':'translateY(40px)',transition:'all 0.9s ease 0.2s'}}>
            {sports.map((s,i)=>(
              <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.13)',overflow:'hidden',transition:'all 0.4s ease'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.45)';e.currentTarget.style.transform='translateY(-8px)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.13)';e.currentTarget.style.transform='none';}}>
                <div style={{height:260,overflow:'hidden',position:'relative'}}>
                  <img src={s.img} alt={s.name} style={{width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.78)',transition:'transform 0.6s ease'}}
                    onMouseEnter={e=>e.target.style.transform='scale(1.06)'}
                    onMouseLeave={e=>e.target.style.transform='none'}/>
                  <div style={{position:'absolute',top:16,right:16,background:'rgba(201,168,76,0.9)',color:'#0a0a0a',padding:'4px 12px',fontSize:11,letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>{s.duration}</div>
                </div>
                <div style={{padding:28}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
                    <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,color:'#f5f0e8'}}>{s.icon} {s.name}</h3>
                    <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:'#c9a84c'}}>{s.price}</span>
                  </div>
                  <p style={{color:'#7a7a6a',fontSize:14,lineHeight:1.7,marginBottom:24}}>{s.desc}</p>
                  <button onClick={()=>nav('sports')} style={{width:'100%',padding:12,background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',cursor:'pointer',fontSize:'10px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",transition:'all 0.3s'}}
                    onMouseEnter={e=>{e.currentTarget.style.background='#c9a84c';e.currentTarget.style.color='#0a0a0a';}}
                    onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#c9a84c';}}>
                    Reserve Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* Tournament CTA */}
          <div style={{marginTop:48,background:'linear-gradient(135deg,#0d2818,#1a3d22)',border:'1px solid rgba(201,168,76,0.25)',padding:'40px 48px',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:24,opacity:v2?1:0,transition:'opacity 0.9s ease 0.4s'}}>
            <div>
              <div style={{fontSize:11,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:8}}>🏆 Next Tournament</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,color:'#f5f0e8',fontWeight:300}}>Pickleball Open · April 28</div>
              <div style={{color:'#7a7a6a',fontSize:13,marginTop:6}}>8 slots remaining · Prizes worth ₹5,000</div>
            </div>
            <button onClick={()=>nav('events')} style={{padding:'13px 36px',background:'#c9a84c',color:'#0a0a0a',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>
              Register Now
            </button>
          </div>
        </div>
      </section>

      {/* ═══ CAFÉ SHOWCASE ═══ */}
      <section style={{background:'#070f0a',padding:'100px 0'}} ref={r3}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{textAlign:'center',marginBottom:56}}>
            <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Curated Bites & Brews</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(34px,4vw,54px)',color:'#f5f0e8',fontWeight:300}}>The <span style={{fontStyle:'italic',color:'#c9a84c'}}>Café</span> Experience</h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr',gap:14,opacity:v3?1:0,transition:'all 0.9s ease'}}>
            <img src="/images/cafe2.png" alt="" style={{gridRow:'1/3',width:'100%',height:520,objectFit:'cover'}}/>
            <img src="/images/coffee.png" alt="" style={{width:'100%',height:252,objectFit:'cover'}}/>
            <img src="/images/pizza.png" alt="" style={{width:'100%',height:252,objectFit:'cover'}}/>
            <img src="/images/food2.png" alt="" style={{width:'100%',height:252,objectFit:'cover'}}/>
            <img src="/images/pasta.png" alt="" style={{width:'100%',height:252,objectFit:'cover'}}/>
          </div>
          <div style={{textAlign:'center',marginTop:48}}>
            <p style={{color:'#7a7a6a',fontSize:18,fontFamily:"'Cormorant Garamond',serif",fontStyle:'italic',marginBottom:32}}>"Come for the game. Stay for the café."</p>
            <button onClick={()=>nav('cafe')} style={{background:'#c9a84c',color:'#0a0a0a',border:'none',padding:'15px 48px',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,transition:'all 0.3s'}}
              onMouseEnter={e=>e.currentTarget.style.background='#e8c96b'}
              onMouseLeave={e=>e.currentTarget.style.background='#c9a84c'}>
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* ═══ REVIEWS PREVIEW ═══ */}
      <section style={{background:'#0a0a0a',padding:'100px 0'}} ref={r4}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:56,flexWrap:'wrap',gap:20}}>
            <div>
              <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Voices of Our Guests</div>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(34px,4vw,54px)',color:'#f5f0e8',fontWeight:300}}>What They Say</h2>
            </div>
            <div style={{display:'flex',alignItems:'center',gap:16}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:56,color:'#c9a84c',lineHeight:1}}>4.8</div>
              <div><div style={{color:'#c9a84c',fontSize:18}}>★★★★★</div><div style={{color:'#6b6b5a',fontSize:12,marginTop:4}}>Google Rating</div></div>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:24,opacity:v4?1:0,transform:v4?'none':'translateY(30px)',transition:'all 0.9s ease 0.2s'}}>
            {reviews.map((r,i)=>(
              <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.13)',padding:'40px',position:'relative'}}>
                <div style={{fontSize:44,color:'rgba(201,168,76,0.15)',fontFamily:"'Cormorant Garamond',serif",position:'absolute',top:20,left:28,lineHeight:1}}>"</div>
                <div style={{color:'#c9a84c',marginBottom:18,marginTop:16}}>{'★'.repeat(r.stars)}</div>
                <p style={{color:'#b0a898',fontSize:15,lineHeight:1.8,marginBottom:24,fontStyle:'italic'}}>{r.text}</p>
                <div style={{fontSize:11,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase'}}>— {r.name}</div>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:40}}>
            <button onClick={()=>nav('reviews')} style={{background:'none',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',padding:'13px 36px',cursor:'pointer',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",transition:'all 0.3s'}}
              onMouseEnter={e=>{e.currentTarget.style.background='#c9a84c';e.currentTarget.style.color='#0a0a0a';}}
              onMouseLeave={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color='#c9a84c';}}>
              Read All Reviews
            </button>
          </div>
        </div>
      </section>

      {/* ═══ INSTAGRAM CTA ═══ */}
      <section style={{background:'#070f0a',padding:'80px 0'}} ref={r5}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',opacity:v5?1:0,transition:'opacity 0.9s ease'}}>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:6,marginBottom:48}}>
            {['/images/cafe1.png','/images/pickleball.png','/images/coffee.png','/images/neon-sign.png','/images/pizza.png','/images/cafe4.png'].map((img,i)=>(
              <div key={i} style={{height:180,overflow:'hidden'}}>
                <img src={img} alt="" style={{width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.75) saturate(0.8)',transition:'all 0.4s'}}
                  onMouseEnter={e=>{e.target.style.filter='brightness(1) saturate(1)';e.target.style.transform='scale(1.06)';}}
                  onMouseLeave={e=>{e.target.style.filter='brightness(0.75) saturate(0.8)';e.target.style.transform='none';}}/>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center'}}>
            <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>Follow Us</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:'#f5f0e8',fontWeight:300,marginBottom:8}}>@sipandscore__</h2>
            <p style={{color:'#6b6b5a',marginBottom:32,fontSize:14}}>674 followers · 45 posts · Reels every week</p>
            <a href="https://www.instagram.com/sipandscore__/" target="_blank" rel="noopener noreferrer"
              style={{display:'inline-block',padding:'13px 40px',background:'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',color:'#fff',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:500}}>
              📸 Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA BANNER ═══ */}
      <section style={{position:'relative',overflow:'hidden',padding:'120px 0',background:'linear-gradient(135deg,#0d2818 0%,#1a3d22 50%,#0d2818 100%)'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/cafe1.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.12}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative',textAlign:'center'}}>
          <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:24}}>Your Evening Awaits</div>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(40px,6vw,80px)',color:'#f5f0e8',fontWeight:300,marginBottom:16}}>
            Play. Sip. <span style={{fontStyle:'italic',color:'#c9a84c'}}>Repeat.</span>
          </h2>
          <p style={{color:'#7a7a6a',fontSize:16,marginBottom:48,maxWidth:480,margin:'0 auto 48px'}}>Reserve your court and experience Cuttack's most iconic rooftop destination.</p>
          <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={()=>nav('sports')} style={{padding:'17px 56px',background:'#c9a84c',color:'#0a0a0a',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,transition:'all 0.3s'}}
              onMouseEnter={e=>e.currentTarget.style.transform='translateY(-3px)'}
              onMouseLeave={e=>e.currentTarget.style.transform='none'}>
              Book Now
            </button>
            <a href="https://wa.me/919777650103" target="_blank" rel="noopener noreferrer"
              style={{display:'inline-block',padding:'17px 56px',background:'transparent',color:'#f5f0e8',border:'1px solid rgba(255,255,255,0.25)',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",textDecoration:'none',transition:'all 0.3s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='#c9a84c';e.currentTarget.style.color='#c9a84c';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.25)';e.currentTarget.style.color='#f5f0e8';}}>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
