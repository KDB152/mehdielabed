'use client';

import { useEffect, useRef } from 'react';

// Réseau de capteurs animé : les points dérivent, se relient quand ils sont proches,
// et la souris (ou le doigt) devient un nœud de plus.
export default function Reseau() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, visible = true;
    const souris = { x: -999, y: -999 };
    let points: { x: number; y: number; vx: number; vy: number }[] = [];

    function taille() {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 16000);
      points = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    }

    function dessiner() {
      ctx.clearRect(0, 0, w, h);
      const portee = 120;

      for (const p of points) {
        if (!calme) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }

      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < portee) {
            ctx.strokeStyle = `rgba(28,26,23,${0.18 * (1 - d / portee)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const ds = Math.hypot(a.x - souris.x, a.y - souris.y);
        if (ds < portee * 1.6) {
          ctx.strokeStyle = `rgba(224,83,44,${0.7 * (1 - ds / (portee * 1.6))})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(souris.x, souris.y);
          ctx.stroke();
        }
        ctx.fillStyle = ds < portee * 1.6 ? '#e0532c' : 'rgba(28,26,23,0.55)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (souris.x > 0) {
        ctx.fillStyle = '#e0532c';
        ctx.beginPath();
        ctx.arc(souris.x, souris.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = visible ? requestAnimationFrame(dessiner) : 0;
    }

    function bouge(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      souris.x = e.clientX - r.left;
      souris.y = e.clientY - r.top;
    }
    function sort() {
      souris.x = souris.y = -999;
    }

    taille();
    dessiner();
    // Pas de calcul quand l'en-tête est sorti de l'écran.
    const obs = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) dessiner();
    });
    obs.observe(canvas);
    window.addEventListener('resize', taille);
    canvas.parentElement!.addEventListener('pointermove', bouge);
    canvas.parentElement!.addEventListener('pointerleave', sort);
    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('resize', taille);
      canvas.parentElement?.removeEventListener('pointermove', bouge);
      canvas.parentElement?.removeEventListener('pointerleave', sort);
    };
  }, []);

  return <canvas ref={ref} className="reseau" aria-hidden="true" />;
}
