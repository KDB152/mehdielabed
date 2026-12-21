'use client';

import { useEffect } from 'react';

// Fait apparaître les sections au défilement.
export default function Apparition() {
  useEffect(() => {
    const els = document.querySelectorAll('.revele');
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return null;
}
