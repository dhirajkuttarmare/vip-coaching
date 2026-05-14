import { useEffect, useRef } from 'react';
export const useScrollReveal = (threshold = 0.12) => {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold });
    const els = ref.current ? ref.current.querySelectorAll('.reveal,.reveal-left,.reveal-right') : [];
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
};
export default useScrollReveal;
