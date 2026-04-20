import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function isOpenNow() {
  const now = new Date();
  const mins = now.getHours()*60 + now.getMinutes();
  return mins >= 780 && mins < 1380;
}

export default function Contact() {
  const [form, setForm] = useState({name:'',email:'',phone:'',message:'',type:'general'});
  const [submitted, setSubmitted] = useState(false);
  const [r,v] = useScrollReveal();
  const open = isOpenNow();

  return (
    <div style={{paddingTop:100}}>
      {/* Hero */}
      <section style={{position:'relative',padding:'80px 0 60px',background:'linear-gradient(180deg,#0d2818 0%,#0a0a0a 100%)',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:"url('/images/cafe4.png')",backgroundSize:'cover',backgroundPosition:'center',opacity:0.1}}/>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px',position:'relative',textAlign:'center'}}>
          <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:16}}>We Are Here</div>
          <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'clamp(44px,6vw,80px)',color:'#f5f0e8',fontWeight:300,marginBottom:24}}>
            Get in <span style={{fontStyle:'italic',color:'#c9a84c'}}>Touch</span>
          </h1>
          {/* Open/Closed badge */}
          <div style={{display:'inline-flex',alignItems:'center',gap:10,padding:'10px 24px',background:'rgba(13,26,18,0.8)',border:`1px solid ${open?'rgba(74,222,128,0.4)':'rgba(248,113,113,0.4)'}`,backdropFilter:'blur(12px)'}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:open?'#4ade80':'#f87171',boxShadow:`0 0 8px ${open?'#4ade80':'#f87171'}`}}/>
            <span style={{fontSize:12,letterSpacing:'2px',color:open?'#4ade80':'#f87171',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif"}}>
              {open ? 'We are Open Right Now — 1 PM to 11 PM' : 'Currently Closed — Opens at 1 PM'}
            </span>
          </div>
        </div>
      </section>

      {/* Contact details + form */}
      <section style={{background:'#0a0a0a',padding:'80px 0'}}>
        <div style={{maxWidth:1280,margin:'0 auto',padding:'0 40px'}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:72}} ref={r}>
            {/* Left */}
            <div style={{opacity:v?1:0,transform:v?'none':'translateX(-40px)',transition:'all 0.9s ease'}}>
              <div style={{fontSize:11,letterSpacing:'4px',color:'#c9a84c',textTransform:'uppercase',marginBottom:32,display:'flex',alignItems:'center',gap:12}}>
                <div style={{width:40,height:1,background:'#c9a84c'}}/> Contact Info
              </div>

              {/* Contact cards */}
              {[
                {icon:'📞',label:'Call Us',value:'084804 98200',link:'tel:08480498200',sub:'Available during opening hours'},
                {icon:'📱',label:'WhatsApp',value:'+91 97776 50103',link:'https://wa.me/919777650103',sub:'Fastest way to reach us'},
                {icon:'✉️',label:'Email',value:'sipnscore25@gmail.com',link:'mailto:sipnscore25@gmail.com',sub:'We reply within 24 hours'},
                {icon:'📸',label:'Instagram',value:'@sipandscore__',link:'https://www.instagram.com/sipandscore__/',sub:'DMs open for bookings'},
                {icon:'📍',label:'Address',value:'SGBL Mega Mart Rooftop, CDA',link:`https://www.google.com/maps/place/Sip+%26+Score/@20.4707118,85.845772,17z`,sub:'Cuttack, Odisha 751008'},
                {icon:'🕐',label:'Hours',value:'1:00 PM – 11:00 PM',link:null,sub:'Open every day'},
              ].map((item,i)=>(
                <div key={i} style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.12)',padding:'18px 24px',marginBottom:12,display:'flex',alignItems:'center',gap:18,transition:'all 0.3s'}}
                  onMouseEnter={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.4)'}
                  onMouseLeave={e=>e.currentTarget.style.borderColor='rgba(201,168,76,0.12)'}>
                  <div style={{fontSize:22,flexShrink:0,width:36,textAlign:'center'}}>{item.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:10,letterSpacing:'2px',color:'#6b6b5a',textTransform:'uppercase',marginBottom:3}}>{item.label}</div>
                    {item.link
                      ? <a href={item.link} target={item.link.startsWith('http')?'_blank':'_self'} rel="noopener noreferrer" style={{color:'#c9a84c',textDecoration:'none',fontSize:15,display:'block'}}>{item.value}</a>
                      : <div style={{color:'#e8e4dc',fontSize:15}}>{item.value}</div>
                    }
                    <div style={{color:'#4a4a3a',fontSize:12,marginTop:2}}>{item.sub}</div>
                  </div>
                </div>
              ))}

              {/* Quick action buttons */}
              <div style={{display:'flex',gap:10,marginTop:24,flexWrap:'wrap'}}>
                <a href="https://wa.me/919777650103" target="_blank" rel="noopener noreferrer" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'13px 20px',background:'#25D366',color:'#fff',textDecoration:'none',fontSize:'11px',letterSpacing:'1px',fontFamily:"'DM Sans',sans-serif",minWidth:140}}>
                  💬 WhatsApp
                </a>
                <a href="tel:08480498200" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'13px 20px',background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',textDecoration:'none',fontSize:'11px',letterSpacing:'1px',fontFamily:"'DM Sans',sans-serif",minWidth:140}}>
                  📞 Call Now
                </a>
                <a href="https://www.google.com/maps/place/Sip+%26+Score/@20.4707118,85.845772,17z" target="_blank" rel="noopener noreferrer" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'13px 20px',background:'transparent',border:'1px solid rgba(255,255,255,0.12)',color:'#8a8a7a',textDecoration:'none',fontSize:'11px',letterSpacing:'1px',fontFamily:"'DM Sans',sans-serif",minWidth:140}}>
                  📍 Directions
                </a>
              </div>
            </div>

            {/* Right — form */}
            <div style={{opacity:v?1:0,transform:v?'none':'translateX(40px)',transition:'all 0.9s ease 0.2s'}}>
              <div style={{background:'#0d1a12',border:'1px solid rgba(201,168,76,0.18)',padding:48}}>
                {!submitted ? (
                  <>
                    <div style={{fontSize:11,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:28}}>Send a Message</div>
                    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:28}}>
                      {['general','booking','event','feedback'].map(t=>(
                        <button key={t} onClick={()=>setForm({...form,type:t})} style={{padding:'7px 16px',background:form.type===t?'#c9a84c':'transparent',border:`1px solid ${form.type===t?'#c9a84c':'rgba(201,168,76,0.2)'}`,color:form.type===t?'#0a0a0a':'#7a7a6a',cursor:'pointer',fontSize:'10px',letterSpacing:'1px',textTransform:'capitalize',fontFamily:"'DM Sans',sans-serif",transition:'all 0.2s'}}>
                          {t}
                        </button>
                      ))}
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:18}}>
                      {[{k:'name',l:'Full Name',t:'text',ph:'Your name'},{k:'phone',l:'Phone',t:'tel',ph:'+91 XXXXX XXXXX'},{k:'email',l:'Email',t:'email',ph:'your@email.com'}].map(f=>(
                        <div key={f.k}>
                          <label style={{fontSize:10,letterSpacing:'2px',color:'#c9a84c',textTransform:'uppercase',display:'block',marginBottom:7}}>{f.l}</label>
                          <input type={f.t} placeholder={f.ph} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})}
                            style={{width:'100%',padding:'13px 16px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(201,168,76,0.2)',color:'#f5f0e8',fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',boxSizing:'border-box'}}
                            onFocus={e=>e.target.style.borderColor='#c9a84c'}
                            onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.2)'}/>
                        </div>
                      ))}
                      <div>
                        <label style={{fontSize:10,letterSpacing:'2px',color:'#c9a84c',textTransform:'uppercase',display:'block',marginBottom:7}}>Message</label>
                        <textarea rows={4} placeholder="How can we help?" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                          style={{width:'100%',padding:'13px 16px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(201,168,76,0.2)',color:'#f5f0e8',fontSize:14,fontFamily:"'DM Sans',sans-serif",outline:'none',resize:'vertical',boxSizing:'border-box'}}
                          onFocus={e=>e.target.style.borderColor='#c9a84c'}
                          onBlur={e=>e.target.style.borderColor='rgba(201,168,76,0.2)'}/>
                      </div>
                      <button onClick={()=>setSubmitted(true)} style={{padding:15,background:'#c9a84c',color:'#0a0a0a',border:'none',cursor:'pointer',fontSize:'11px',letterSpacing:'3px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif",fontWeight:600,transition:'all 0.3s'}}
                        onMouseEnter={e=>e.currentTarget.style.background='#e8c96b'}
                        onMouseLeave={e=>e.currentTarget.style.background='#c9a84c'}>
                        Send Message
                      </button>
                    </div>
                  </>
                ):(
                  <div style={{textAlign:'center',padding:'40px 0'}}>
                    <div style={{fontSize:48,marginBottom:20}}>✅</div>
                    <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:32,color:'#c9a84c',marginBottom:12}}>Message Sent!</h3>
                    <p style={{color:'#7a7a6a',lineHeight:1.8}}>We will get back to you within 24 hours.</p>
                    <button onClick={()=>setSubmitted(false)} style={{marginTop:28,padding:'11px 30px',background:'transparent',border:'1px solid rgba(201,168,76,0.4)',color:'#c9a84c',cursor:'pointer',fontSize:'10px',letterSpacing:'2px',textTransform:'uppercase',fontFamily:"'DM Sans',sans-serif"}}>
                      Send Another
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section style={{padding:0}}>
        <div style={{position:'relative'}}>
          <div style={{position:'absolute',top:24,left:'50%',transform:'translateX(-50%)',zIndex:10,background:'rgba(13,26,18,0.95)',backdropFilter:'blur(16px)',border:'1px solid rgba(201,168,76,0.3)',padding:'16px 32px',textAlign:'center',whiteSpace:'nowrap'}}>
            <div style={{fontSize:10,letterSpacing:'3px',color:'#c9a84c',textTransform:'uppercase',marginBottom:6}}>Find Us Here</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:'#f5f0e8'}}>SGBL Mega Mart Rooftop, CDA, Cuttack</div>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3741.2!2d85.8457723!3d20.4707118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a190fdca6ca8e69%3A0xb9e0377f40006c74!2sSip%20%26%20Score!5e0!3m2!1sen!2sin!4v1"
            width="100%" height="480" style={{border:'none',display:'block',filter:'grayscale(80%) invert(90%) hue-rotate(160deg)'}}
            allowFullScreen loading="lazy" title="Sip & Score Map"/>
        </div>
      </section>
    </div>
  );
}
