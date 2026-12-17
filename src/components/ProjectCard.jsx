import Link from './Link.jsx';
import Ph from './Ph.jsx';
import Still from './Still.jsx';

export default function ProjectCard({ p, sizes, className = '', parallax = false }) {
  return (
    <article className={`card ${className}`}>
      <Link to={`/portfolio/${p.slug}`} data-cursor="View">
        <Still src={p.poster} alt={p.posterAlt} sizes={sizes} focusX={p.focusX} reveal parallax={parallax} />
        <span className="card-head"><span className="serif card-title">{p.title}</span><span>{p.year}</span></span>
      </Link>
      <p className="card-meta"><span>{p.category}</span><span>{p.duration}</span><span><Ph>{p.role}</Ph></span></p>
    </article>
  );
}
