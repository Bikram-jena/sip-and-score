export default function Footer({ setPage }) {
  const nav=(p)=>{setPage(p);window.scrollTo({top:0,behavior:'smooth'});};
  return (
    <footer style={{background:'#060c08',borderTop:'1px solid rgba(201,168,76,0.12)',padding:'80px 0 36px'}}>
      <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:56,marginBottom:56}}>
          <div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:30,color:'#c9a84c',marginBottom:14}}>Sip & Score</div>
            <p style={{color:'#6b6b5a',fontSize:13,lineHeight:1.9,maxWidth:240,marginBottom:24}}>Cuttack's ultimate rooftop leisure destination. Where sport meets luxury.</p>
            <div style={{display:'flex',gap:12}}>
              {[{icon:'📸',link:'https://www.instagram.com/sipandscore__/'},{icon:'💬',link:'https://wa.me/919777650103'},{icon:'📍',link:'https://www.google.com/maps/place/Sip+%26+Score'}].map((s,i)=>(
                <a key={i} href={s.link} target="_blank" rel="noopener noreferrer" style={{width:38,height:38,border:'1px solid rgba(201,168,76,0.25)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,textDecoration:'none',transition:'border-color 0.3s'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor='#c9a84c'}
                  onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.25)'}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:20}}>Pages</div>
            {['home','about','sports','cafe','events','gallery','reviews','creators','contact'].map(p=>(
              <button key={p} onClick={()=>nav(p)} style={{display:'block',background:'none',border:'none',cursor:'pointer',color:'#6b6b5a',fontSize:13,padding:'5px 0',textTransform:'capitalize',fontFamily:"'DM Sans',sans-serif",transition:'color 0.3s'}}
                onMouseEnter={e=>e.target.style.color='#c9a84c'}
                onMouseLeave={e=>e.target.style.color='#6b6b5a'}>
                {p==='cafe'?'Café':p}
              </button>
            ))}
          </div>
          <div>
            <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:20}}>Sports</div>
            {['Pickleball Court','Cricket Nets','Football Turf','Book a Slot','Tournaments'].map(s=>(
              <div key={s} style={{color:'#6b6b5a',fontSize:13,padding:'5px 0'}}>{s}</div>
            ))}
          </div>
          <div>
            <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:20}}>Visit Us</div>
            <div style={{color:'#6b6b5a',fontSize:13,lineHeight:2.2}}>
              <div>SGBL Mega Mart Rooftop</div>
              <div>CDA, Cuttack, Odisha 751008</div>
              <div style={{marginTop:8,color:'#c9a84c'}}>1 PM – 11 PM Daily</div>
              <a href="tel:08480498200" style={{display:'block',color:'#b0a898',textDecoration:'none',marginTop:4}}>📞 084804 98200</a>
              <a href="https://wa.me/919777650103" target="_blank" rel="noopener noreferrer" style={{display:'block',color:'#b0a898',textDecoration:'none'}}>💬 +91 97776 50103</a>
              <a href="mailto:sipnscore25@gmail.com" style={{display:'block',color:'#b0a898',textDecoration:'none'}}>✉️ sipnscore25@gmail.com</a>
            </div>
          </div>
        </div>
        <div style={{height:1,background:'linear-gradient(90deg,transparent,rgba(201,168,76,0.25),transparent)',marginBottom:28}}/>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
          <div style={{color:'#4a4a3a',fontSize:12}}>© 2026 Sip & Score. All rights reserved.</div>
          <div style={{color:'#4a4a3a',fontSize:12}}>Designed by <a href="https://codecanvax.com" target="_blank" rel="noopener noreferrer" style={{color:'#c9a84c',textDecoration:'none'}}>CodeCanvax</a></div>
        </div>
      </div>
    </footer>
  );
}
