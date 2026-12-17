import { useEffect, useRef } from 'react';
import { projects } from '../content/projects.js';
import { prefersReducedMotion, sized } from '../lib/utils.js';
import Link from './Link.jsx';

const items = [...Array(3)].flatMap((_, k) => projects.map((p) => ({ src: p.stills[k]?.src || p.poster, slug: p.slug, title: p.title })))
  .flatMap((x, i, a) => (i ? [] : Array.from({ length: 22 }, (_, k) => a[(k * (a.length % 7 ? 7 : 5)) % a.length])));

/** Pita frame yang mengalir mengikuti scroll. */
export default function Ribbon() {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current; const els = [...el.children]; const reduced = prefersReducedMotion(); let raf = 0;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = reduced ? 0.5 : (vh - r.top) / (vh + r.height);
      const w = r.width; const h = r.height; const small = w < 700; const span = small ? 2.6 : 1.5;
      els.forEach((e, i) => {
        let t = i / els.length + p * 0.42; t -= Math.floor(t);
        const x = (t * span - (span - 1) / 2) * w;
        const u = x / w;
        const y = h * (0.5 + 0.2 * Math.sin(u * 4.6 + 0.4));
        const slope = Math.cos(u * 4.6 + 0.4);
        const near = Math.exp(-(((u - 0.6) / 0.26) ** 2));
        const s = 0.5 + near * 0.95;
        e.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${(slope * 13).toFixed(1)}deg) scale(${s.toFixed(3)})`;
        e.style.zIndex = Math.round(near * 50); e.style.filter = `brightness(${(0.45 + near * 0.6).toFixed(2)})`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <div className="ribbon" ref={box} aria-hidden="true">
      {items.map((x, i) => <Link key={i} to={`/portfolio/${x.slug}`} tabIndex={-1}><img src={sized(x.src, 640)} alt="" loading="lazy" draggable="false" /></Link>)}
    </div>
  );
}
