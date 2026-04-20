import { useScrollReveal } from '../hooks/useScrollReveal';

const perks = [
  {icon:'🎬',title:'Cinematic Shooting Spots',desc:'Every corner of Sip & Score is built for content. Fairy lights, neon signs, botanical ceilings, court action shots — your reel will pop.'},
  {icon:'🏓',title:'Sports Action Content',desc:'Dynamic pickleball rallies, cricket net sessions, football match clips — sports content that goes viral with the right creator.'},
  {icon:'☕',title:'Café Aesthetics',desc:'Latte art close-ups, pizza pulls, golden-hour drinks on the rooftop — perfect for food and lifestyle content.'},
  {icon:'🌆',title:'Rooftop Skyline Views',desc:'Cuttack from above at sunset and night. The kind of backdrop that makes followers stop scrolling.'},
  {icon:'🤝',title:'Brand Collaborations',desc:'We actively collaborate with creators for sponsored content, event coverage, and long-term brand partnerships.'},
  {icon:'🎁',title:'Creator Perks',desc:'Complimentary access, food credits, priority court booking, and first-look at new events and launches.'},
];

const requirements = [
  {label:'Minimum Followers',value:'2,000+'},
  {label:'Platform',value:'Instagram / YouTube / Reels'},
  {label:'Content Type',value:'Lifestyle / Food / Sports / Vlog'},
  {label:'Deliverables',value:'2–3 posts / reels per visit'},
];

export default function Creators() {
  const [r1,v1] = useScrollReveal();
  const [r2,v2] = useScrollReveal();

  return (
    <div style={{paddingTop:100}}>
      {/* Hero */}
      <section style={{position:'relative',padding:'90px 0 70px',background:'linear-gradient(135deg,#060d08 0%,#0d2818 50%,#060d08 100%)',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/neon-sign.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.08}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center'}}>
            <div>
              <div style={{display:'inline-block',padding:'6px 18px',border:'1px solid rgba(201,168,76,0.4)',fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:28}}>
                🔥 Creator Program
              </div>
              <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(42px,5vw,72px)',color:'#f5f0e8',fontWeight:300,lineHeight:1.05,marginBottom:24}}>
                Create at Cuttack's Most{' '}
                <span style={{fontStyle:'italic',color:'#c9a84c'}}>Aesthetic Rooftop</span>
              </h1>
              <p style={{color:'#7a7a6a',fontSize:16,lineHeight:1.9,marginBottom:36}}>
                Whether you are a food blogger, sports creator, lifestyle influencer, or emerging reels artist — Sip & Score is your next content destination.
              </p>
              <div style={{display:'flex',gap:14,flexWrap:'wrap'}}>
                <a href="https://wa.me/919777650103?text=Hi! I am interested in a creator collaboration at Sip and Score." target="_blank" rel="noopener noreferrer"
                  style={{display:'inline-block',padding:'14px 36px',background:'#c9a84c',color:'#0a0a0a',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>
                  Collaborate With Us
                </a>
                <a href="https://www.instagram.com/sipandscore__/" target="_blank" rel="noopener noreferrer"
                  style={{display:'inline-block',padding:'14px 36px',background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',textDecoration:'none',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif"}}>
                  See Our Content
                </a>
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <img src="/images/neon-sign.png" alt="" style={{width:'100%',height:280,objectFit:'cover'}}/>
              <img src="/images/cafe-sign.png" alt="" style={{width:'100%',height:280,objectFit:'cover',marginTop:28}}/>
              <img src="/images/cafe4.png" alt="" style={{width:'100%',height:220,objectFit:'cover',marginTop:-28}}/>
              <img src="/images/mirror.png" alt="" style={{width:'100%',height:220,objectFit:'cover'}}/>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section style={{background:'#0a0a0a',padding:'100px 0'}} ref={r1}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{textAlign:'center',marginBottom:64}}>
            <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>What You Get</div>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,4vw,52px)',color:'#f5f0e8',fontWeight:300}}>
              Everything You Need to <span style={{fontStyle:'italic',color:'#c9a84c'}}>Create</span>
            </h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:24,opacity:v1?1:0,transform:v1?'none':'translateY(40px)',transition:'all 0.9s ease'}}>
            {perks.map((p,i)=>(
              <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.12)',padding:'40px 32px',transition:'all 0.4s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.4)';e.currentTarget.style.transform='translateY(-6px)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.12)';e.currentTarget.style.transform='none';}}>
                <div style={{fontSize:36,marginBottom:20}}>{p.icon}</div>
                <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:'#c9a84c',marginBottom:14}}>{p.title}</h3>
                <p style={{color:'#7a7a6a',fontSize:14,lineHeight:1.8}}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements + Apply */}
      <section style={{background:'#070f0a',padding:'100px 0'}} ref={r2}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start',opacity:v2?1:0,transition:'all 0.9s ease'}}>
            {/* Requirements */}
            <div>
              <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:24,display:'flex',alignItems:'center',gap:12}}>
                <div style={{width:40,height:1,background:'#c9a84c'}}/> Who We Work With
              </div>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:'#f5f0e8',fontWeight:300,marginBottom:36,lineHeight:1.3}}>
                Creator <span style={{fontStyle:'italic',color:'#c9a84c'}}>Requirements</span>
              </h2>
              {requirements.map((req,i)=>(
                <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'20px 0',borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
                  <span style={{color:'#7a7a6a',fontSize:14}}>{req.label}</span>
                  <span style={{color:'#c9a84c',fontSize:14,fontWeight:500}}>{req.value}</span>
                </div>
              ))}
              <div style={{marginTop:36,padding:24,background:'rgba(201,168,76,0.06)',border:'1px solid rgba(201,168,76,0.2)'}}>
                <p style={{color:'#b0a898',fontSize:14,lineHeight:1.8}}>
                  Don't meet the requirements yet? No worries — we still welcome micro-creators and passionate individuals. Reach out and let's talk.
                </p>
              </div>
            </div>

            {/* Apply form */}
            <div style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.2)',padding:48}}>
              <div style={{fontSize:11,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:32}}>Apply Now</div>
              <div style={{display:'flex',flexDirection:'column',gap:20}}>
                {[
                  {ph:'Your Name',type:'text'},
                  {ph:'Instagram / YouTube Handle',type:'text'},
                  {ph:'Number of Followers',type:'text'},
                  {ph:'Your Email',type:'email'},
                ].map((f,i)=>(
                  <input key={i} type={f.type} placeholder={f.ph} style={{width:'100%',padding:'13px 18px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(201,168,76,0.2)',color:'#f5f0e8',fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',boxSizing:'border-box'}}
                    onFocus={e=>e.target.style.borderColor='#c9a84c'}
                    onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.2)'}/>
                ))}
                <textarea rows={3} placeholder="Tell us about your content style..." style={{width:'100%',padding:'13px 18px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(201,168,76,0.2)',color:'#f5f0e8',fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',resize:'vertical',boxSizing:'border-box'}}
                  onFocus={e=>e.target.style.borderColor='#c9a84c'}
                  onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.2)'}/>
                <button style={{padding:16,background:'#c9a84c',color:'#0a0a0a',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,transition:'all 0.3s'}}
                  onMouseEnter={e=>e.currentTarget.style.background='#e8c96b'}
                  onMouseLeave={e=>e.currentTarget.style.background='#c9a84c'}>
                  Submit Application
                </button>
                <p style={{color:'#4a4a3a',fontSize:11,textAlign:'center'}}>We respond within 48 hours via WhatsApp/Instagram</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creator gallery */}
      <section style={{background:'#0a0a0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(28px,3vw,44px)',color:'#f5f0e8',fontWeight:300,textAlign:'center',marginBottom:48}}>
            Content <span style={{fontStyle:'italic',color:'#c9a84c'}}>Inspiration</span>
          </h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:10}}>
            {['/images/cafe1.png','/images/neon-sign.png','/images/cafe-sign.png','/images/pickleball.png','/images/coffee.png','/images/cafe4.png'].map((img,i)=>(
              <div key={i} style={{height:260,overflow:'hidden',position:'relative',cursor:'pointer'}}>
                <img src={img} alt="" style={{width:'100%',height:'100%',objectFit:'cover',filter:'brightness(0.8)',transition:'all 0.5s'}}
                  onMouseEnter={e=>{e.target.style.transform='scale(1.08)';e.target.style.filter='brightness(1)';}}
                  onMouseLeave={e=>{e.target.style.transform='none';e.target.style.filter='brightness(0.8)';}}/>
                <div style={{position:'absolute',inset:0,background:'linear-gradient(to top,rgba(0,0,0,0.5),transparent)',pointerEvents:'none'}}/>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
