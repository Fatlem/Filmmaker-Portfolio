import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, projects } from '../content/projects.js';
import { sized } from '../lib/utils.js';
import Link from '../components/Link.jsx';
import PageTitle from '../components/PageTitle.jsx';
import Ph from '../components/Ph.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

// Pola baris editorial, dipilih sesuai jumlah karya agar tidak ada baris bolong.
const ROWS = { 1: ['12'], 2: ['7', '5'], 3: ['4', '4', '4'], 4: ['7', '5', '5', '7'] };
const layout = (n) => {
  const out = []; const cycle = [2, 3, 2.5]; let k = 0;
  while (out.length < n) {
    const left = n - out.length;
    if (left <= 4) { out.push(...ROWS[left]); break; }
    const c = cycle[k % 3]; k += 1;
    if (c === 2) out.push('7', '5'); else if (c === 3) out.push('4', '4', '4'); else out.push('5', '7');
  }
  return out;
};

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const cat = categories.includes(params.get('category')) ? params.get('category') : '';
  const view = params.get('view') === 'list' ? 'list' : 'grid';
  const set = (k, v) => setParams((q) => { const x = new URLSearchParams(q); if (v) x.set(k, v); else x.delete(k); return x; }, { replace: true, preventScrollReset: true });
  const items = cat ? projects.filter((p) => p.category === cat) : projects;
  const cols = layout(items.length);

  return (
    <div className="wrap">
      <PageTitle note={<>{projects.length} films<br />Selected works</>}>Portfolio</PageTitle>
      <div className="filters">
        <div role="group" aria-label="Filter kategori">
          <button type="button" aria-pressed={!cat} onClick={() => set('category', '')}>All</button>
          {categories.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => set('category', c)}>{c}</button>)}
        </div>
        <div role="group" aria-label="Tampilan">
          <button type="button" aria-pressed={view === 'grid'} onClick={() => set('view', '')}>Grid</button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => set('view', 'list')}>List</button>
        </div>
      </div>
      <p className="sr" role="status">{items.length} karya ditampilkan</p>

      {view === 'grid' ? (
        <div className="works" key={cat}>
          {items.map((p, i) => <ProjectCard key={p.slug} p={p} className={`c${cols[i]}`} sizes={`(max-width: 700px) 100vw, ${Math.round((+cols[i] / 12) * 100)}vw`} />)}
        </div>
      ) : <List items={items} key={cat} />}
      {items.length === 0 && <p className="empty">Belum ada karya di kategori ini.</p>}
    </div>
  );
}

function List({ items }) {
  const [hot, setHot] = useState(null);
  const peek = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse' || !peek.current) return;
    peek.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(${e.clientX > window.innerWidth * 0.6 ? '-108%' : '8%'}, -50%)`;
  };
  return (
    <>
      <ul className="list" onPointerMove={move} onPointerLeave={() => setHot(null)}>
        {items.map((p) => (
          <li key={p.slug} data-reveal>
            <Link to={`/portfolio/${p.slug}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(p)}>
              <img src={sized(p.poster, 640)} alt="" loading="lazy" />
              <span className="serif list-title">{p.title}</span>
              <span>{p.category}</span><span className="list-role"><Ph>{p.role}</Ph></span><span className="list-dur">{p.duration}</span><span>{p.year}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`peek ${hot ? 'on' : ''}`} ref={peek} aria-hidden="true">{items.map((p) => <img key={p.slug} src={sized(p.poster, 640)} alt="" className={hot === p ? 'on' : ''} />)}</div>
    </>
  );
}
