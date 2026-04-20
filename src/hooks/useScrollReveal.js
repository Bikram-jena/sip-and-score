import { useEffect, useRef, useState } from 'react';
export function useScrollReveal(threshold=0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(()=>{
    const obs = new IntersectionObserver(([e])=>{if(e.isIntersecting){setVis(true);obs.unobserve(e.target);}},{threshold});
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[threshold]);
  return [ref,vis];
}
