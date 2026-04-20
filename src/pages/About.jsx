import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About({ setPage }) {
  const [r1,v1]=useScrollReveal(); const [r2,v2]=useScrollReveal();
  const nav=(p)=>{setPage(p);window.scrollTo({top:0,behavior:'smooth'});};

  return (
    <div style={{paddingTop:100}}>
      <section style={{position:'relative',padding:'90px 0 70px',background:'linear-gradient(180deg,#0d2818 0%,#0a0a0a 100%)',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/cafe2.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.11}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative',textAlign:'center'}}>
          <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:20}}>Our Story</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(48px,6vw,88px)',color:'#f5f0e8',fontWeight:300,marginBottom:24}}>
            Born on the <span style={{fontStyle:'italic',color:'#c9a84c'}}>Rooftop</span>
          </h1>
          <p style={{color:'#7a7a6a',maxWidth:600,margin:'0 auto',fontSize:16,lineHeight:1.9}}>
            A vision that dared to reimagine leisure in Cuttack — blending the thrill of sport with the elegance of a premium cafe under the open sky.
          </p>
        </div>
      </section>

      <section style={{background:'#0a0a0a',padding:'100px 0'}} ref={r1}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'center',opacity:v1?1:0,transform:v1?'none':'translateY(40px)',transition:'all 0.9s ease'}}>
            <div>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
                <div style={{width:40,height:1,background:'#c9a84c'}}/>
                <span style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase'}}>The Vision</span>
              </div>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,3vw,48px)',color:'#f5f0e8',fontWeight:300,marginBottom:24,lineHeight:1.3}}>
                Redefining How<br/><span style={{fontStyle:'italic',color:'#c9a84c'}}>Cuttack Plays</span>
              </h2>
              <p style={{color:'#7a7a6a',fontSize:15,lineHeight:1.9,marginBottom:20}}>
                Sip & Score was built with one belief: that Cuttack deserved a place where sport, food, and ambience converge at the highest level. A space that feels cinematic, exclusive, yet wonderfully accessible.
              </p>
              <p style={{color:'#7a7a6a',fontSize:15,lineHeight:1.9,marginBottom:32}}>
                Perched atop SGBL Mega Mart in CDA, our rooftop transforms every visit into a memory. Whether you are rallying on the pickleball court at golden hour or sharing a pizza with friends under fairy lights — this is your city's new favourite chapter.
              </p>
              <div style={{display:'flex',gap:32}}>
                {[['Sport','Play hard, play smart'],['Cafe','Crafted with love'],['Vibe','Always elevated']].map(([t,s])=>(
                  <div key={t}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:'#c9a84c',fontStyle:'italic'}}>{t}</div><div style={{fontSize:11,color:'#6b6b5a',marginTop:4}}>{s}</div></div>
                ))}
              </div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              <img src="/images/cafe-sign.png" alt="" style={{width:'100%',height:280,objectFit:'cover'}}/>
              <img src="/images/mirror.png" alt="" style={{width:'100%',height:280,objectFit:'cover',marginTop:24}}/>
              <img src="/images/cafe3.png" alt="" style={{width:'100%',height:220,objectFit:'cover',marginTop:-24}}/>
              <img src="/images/neon-sign.png" alt="" style={{width:'100%',height:220,objectFit:'cover'}}/>
            </div>
          </div>
        </div>
      </section>

      <section style={{background:'#070f0a',padding:'100px 0'}} ref={r2}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{textAlign:'center',marginBottom:64}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,4vw,52px)',color:'#f5f0e8',fontWeight:300}}>
              Why People Love <span style={{fontStyle:'italic',color:'#c9a84c'}}>Sip & Score</span>
            </h2>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:24,opacity:v2?1:0,transition:'all 0.9s ease 0.2s'}}>
            {[
              {icon:'🏓',title:'Premium Sports',desc:'Three world-class facilities under one rooftop'},
              {icon:'☕',title:'Gourmet Cafe',desc:'Specialty coffee, fresh pizzas, mocktails and more'},
              {icon:'🌆',title:'Skyline Views',desc:"Cuttack's most stunning rooftop panorama"},
              {icon:'🎉',title:'Private Events',desc:'Birthdays, corporates, and exclusive gatherings'},
              {icon:'🌿',title:'Green Ambience',desc:'Lush botanical interiors and fairy light aesthetics'},
              {icon:'📸',title:'Creator Friendly',desc:'Made for content, made for memories'},
            ].map((item,i)=>(
              <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.12)',padding:'40px 32px',textAlign:'center',transition:'all 0.4s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.4)';e.currentTarget.style.transform='translateY(-6px)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,168,76,0.12)';e.currentTarget.style.transform='none';}}>
                <div style={{fontSize:36,marginBottom:20}}>{item.icon}</div>
                <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,color:'#c9a84c',marginBottom:12}}>{item.title}</h3>
                <p style={{color:'#6b6b5a',fontSize:14,lineHeight:1.7}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{background:'#0d2818',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',textAlign:'center'}}>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(32px,4vw,52px)',color:'#f5f0e8',fontWeight:300,marginBottom:32}}>
            Come Experience It <span style={{fontStyle:'italic',color:'#c9a84c'}}>Yourself</span>
          </h2>
          <button onClick={()=>nav('contact')} style={{background:'#c9a84c',color:'#0a0a0a',border:'none',padding:'15px 48px',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600}}>
            Get Directions
          </button>
        </div>
      </section>
    </div>
  );
}
