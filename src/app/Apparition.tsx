'use client';

import { useEffect } from 'react';

// Fait apparaître au défilement les blocs qui sont encore sous l'écran.
// Sans JavaScript, tout reste visible.
export default function Apparition() {
  useEffect(() => {
    const obs = new IntersectionObserver((entrees) => {
      for (const e of entrees) {
        if (e.isIntersecting) {
          e.target.classList.remove('cache');
          obs.unobserve(e.target);
        }
      }
    });
    document.querySelectorAll('.revele').forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('cache');
        obs.observe(el);
      }
    });
    return () => obs.disconnect();
  }, []);

  return null;
}
