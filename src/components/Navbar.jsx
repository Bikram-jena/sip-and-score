import { useState, useEffect } from 'react';

const links = [
  {label:'Home',page:'home'},{label:'About',page:'about'},{label:'Sports',page:'sports'},
  {label:'Café',page:'cafe'},{label:'Events',page:'events'},{label:'Gallery',page:'gallery'},
  {label:'Reviews',page:'reviews'},{label:'Creators',page:'creators'},{label:'Contact',page:'contact'},
];

export default function Navbar({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(()=>{const h=()=>setScrolled(window.scrollY>60);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h);},[]);
  const nav=(p)=>{setPage(p);setOpen(false);};

  return (
    <>
      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,padding:scrolled?'12px 40px':'20px 40px',
        background:scrolled?'rgba(8,8,8,0.97)':'transparent',backdropFilter:scrolled?'blur(24px)':'none',
        borderBottom:scrolled?'1px solid rgba(201,168,76,0.12)':'none',transition:'all 0.4s ease',
        display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <button onClick={()=>nav('home')} style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',gap:'10px'}}>
          <img src="/images/neon-sign.png" alt="logo" style={{width:38,height:38,borderRadius:'50%',objectFit:'cover',border:'1px solid rgba(201,168,76,0.4)'}}/>
          <div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,fontWeight:700,color:'#c9a84c',lineHeight:1.1}}>Sip & Score</div>
            <div style={{fontSize:9,letterSpacing:'3px',color:'#6b6b5a',textTransform:'uppercase'}}>Rooftop · Cuttack</div>
          </div>
        </button>

        <div style={{display:'flex',gap:'28px',alignItems:'center'}} className="desk-nav">
          {links.map(l=>(
            <button key={l.page} onClick={()=>nav(l.page)} style={{background:'none',border:'none',cursor:'pointer',
              fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",
              color:currentPage===l.page?'#c9a84c':'#b0a898',
              borderBottom:currentPage===l.page?'1px solid #c9a84c':'1px solid transparent',
              paddingBottom:'2px',transition:'all 0.3s'}}
              onMouseEnter={e=>{if(currentPage!==l.page)e.target.style.color='#c9a84c';}}
              onMouseLeave={e=>{if(currentPage!==l.page)e.target.style.color='#b0a898';}}>
              {l.label}
            </button>
          ))}
          <button onClick={()=>nav('sports')} style={{background:'#c9a84c',color:'#0a0a0a',border:'none',
            padding:'9px 22px',fontSize:'10px',letterSpacing:'2px',textTransform:'uppercase',
            fontFamily:"'DM Sans',sans-serif",fontWeight:500,cursor:'pointer',transition:'all 0.3s'}}
            onMouseEnter={e=>e.target.style.background='#e8c96b'}
            onMouseLeave={e=>e.target.style.background='#c9a84c'}>
            Book Now
          </button>
        </div>

        <button onClick={()=>setOpen(!open)} className="burger" style={{display:'none',background:'none',border:'none',cursor:'pointer',flexDirection:'column',gap:'5px',padding:'4px'}}>
          {[0,1,2].map(i=>(
            <span key={i} style={{display:'block',width:24,height:1,background:'#c9a84c',transition:'all 0.3s',
              transform:open?(i===0?'rotate(45deg) translate(4px,4px)':i===1?'scaleX(0)':'rotate(-45deg) translate(4px,-4px)'):'none'}}/>
          ))}
        </button>
      </nav>

      {open && (
        <div style={{position:'fixed',inset:0,zIndex:999,background:'rgba(8,8,8,0.99)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'28px'}}>
          {links.map(l=>(
            <button key={l.page} onClick={()=>nav(l.page)} style={{background:'none',border:'none',cursor:'pointer',
              fontSize:'26px',color:currentPage===l.page?'#c9a84c':'#f5f0e8',
              fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>
              {l.label}
            </button>
          ))}
          <button onClick={()=>nav('sports')} style={{background:'#c9a84c',color:'#0a0a0a',border:'none',
            padding:'13px 40px',fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',
            fontFamily:"'DM Sans',sans-serif",fontWeight:500,cursor:'pointer',marginTop:16}}>
            Book Now
          </button>
        </div>
      )}
      <style>{`.desk-nav{display:flex!important;} .burger{display:none!important;} @media(max-width:1000px){.desk-nav{display:none!important;} .burger{display:flex!important;}}`}</style>
    </>
  );
}
