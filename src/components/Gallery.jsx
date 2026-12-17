import { useCallback, useEffect, useRef, useState } from 'react';
import { asset, mod } from '../lib/utils.js';
import { Arrow } from './FilmCarousel.jsx';
import { useMotion } from './Motion.jsx';
import Still from './Still.jsx';

/** Galeri still dengan lightbox (panah, Esc, geser di layar sentuh). */
export default function Gallery({ images, title }) {
  const [at, setAt] = useState(null);
  const dialog = useRef(null);
  const x0 = useRef(null);
  const { lock } = useMotion();
  const open = at !== null;
  const move = useCallback((d) => setAt((i) => mod(i + d, images.length)), [images.length]);

  useEffect(() => {
    const d = dialog.current;
    if (open && !d.open) { d.showModal(); lock(true); }
    if (!open && d.open) { d.close(); lock(false); }
  }, [open, lock]);
  useEffect(() => () => lock(false), [lock]);

  return (
    <>
      <div className="gallery">
        {images.map((s, i) => (
          <button key={s.src} type="button" onClick={() => setAt(i)} aria-label={`Perbesar: ${s.alt}`} data-cursor="Open">
            <Still src={s.src} alt={s.alt} sizes={i === 0 ? '100vw' : '50vw'} reveal />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog} className="lightbox" aria-label={`Galeri ${title}`}
        onClose={() => { setAt(null); lock(false); }}
        onClick={(e) => e.target === e.currentTarget && setAt(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}
        onPointerDown={(e) => { x0.current = e.clientX; }}
        onPointerUp={(e) => { const dx = e.clientX - (x0.current ?? e.clientX); if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1); }}
      >
        {open && (
          <>
            <img key={at} src={asset(images[at].src)} alt={images[at].alt} draggable="false" />
            <div className="lightbox-bar">
              <p aria-live="polite">{images[at].alt}</p>
              <span>{at + 1} / {images.length}</span>
              <button type="button" onClick={() => move(-1)} aria-label="Still sebelumnya"><Arrow flip /></button>
              <button type="button" onClick={() => move(1)} aria-label="Still berikutnya"><Arrow /></button>
              <button type="button" onClick={() => setAt(null)}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
