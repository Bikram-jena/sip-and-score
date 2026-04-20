import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Sports from './pages/Sports';
import Cafe from './pages/Cafe';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Creators from './pages/Creators';
import Contact from './pages/Contact';

const pageMap = { home: Home, about: About, sports: Sports, cafe: Cafe, events: Events, gallery: Gallery, reviews: Reviews, creators: Creators, contact: Contact };

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mx, setMx] = useState(-100); const [my, setMy] = useState(-100);
  const [fx, setFx] = useState(-100); const [fy, setFy] = useState(-100);

  useEffect(() => {
    const h = (e) => { setMx(e.clientX-6); setMy(e.clientY-6); setTimeout(()=>{setFx(e.clientX-18);setFy(e.clientY-18);},80); };
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);

  const setPage = (p) => { setCurrentPage(p); window.scrollTo({top:0,behavior:'smooth'}); };
  const Page = pageMap[currentPage] || Home;

  return (
    <>
      <div style={{position:'fixed',left:mx,top:my,width:12,height:12,background:'#c9a84c',borderRadius:'50%',pointerEvents:'none',zIndex:9999,mixBlendMode:'difference',transition:'transform 0.1s'}} />
      <div style={{position:'fixed',left:fx,top:fy,width:36,height:36,border:'1px solid rgba(201,168,76,0.6)',borderRadius:'50%',pointerEvents:'none',zIndex:9998,transition:'all 0.25s ease'}} />
      <Navbar currentPage={currentPage} setPage={setPage} />
      <main key={currentPage}><Page setPage={setPage} /></main>
      <Footer setPage={setPage} />
    </>
  );
}
