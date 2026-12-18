import { awards } from '../content/awards.js';
import { about } from '../content/about.js';
import { projects } from '../content/projects.js';
import { site } from '../content/site.js';
import AwardsList from '../components/AwardsList.jsx';
import ClipLoop from '../components/ClipLoop.jsx';
import FilmCarousel from '../components/FilmCarousel.jsx';
import Link from '../components/Link.jsx';
import Ph from '../components/Ph.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Ribbon from '../components/Ribbon.jsx';
import Still from '../components/Still.jsx';
import Timeline from '../components/Timeline.jsx';

export default function Home({ ready }) {
  const picked = projects.filter((p) => p.featured);
  const featured = (picked.length ? picked : projects).slice(0, 4);
  return (
    <>
      {projects.length > 0 ? (
        <FilmCarousel ready={ready}>
          <p className="hero-tag">{site.tagline}</p>
        </FilmCarousel>
      ) : (
        <section className={`hero hero-empty ${ready ? 'is-ready' : ''}`}><h1 className="serif">{site.brand}</h1><p>Film pertama segera tayang.</p></section>
      )}

      <section className="story">
        {projects.length > 0 && <Ribbon />}
        {site.clip && <ClipLoop src={site.clip} />}
      </section>

      {featured.length > 0 && <section className="selected wrap">
        <div className="section-head" data-reveal>
          <h2>Selected Works</h2>
          <Link className="line" to="/short-movie">All short movies</Link>
        </div>
        <div className="selected-grid">
          {featured.map((p, i) => <ProjectCard key={p.slug} p={p} parallax sizes={i % 3 === 0 ? '(max-width: 820px) 100vw, 60vw' : '(max-width: 820px) 100vw, 40vw'} />)}
        </div>
      </section>}

      {about.experience.length > 0 && (
        <section className="wrap home-timeline">
          <h2 data-reveal>Work timeline</h2>
          <Timeline items={about.experience} />
        </section>
      )}

      {awards.length > 0 && (
        <section className="wrap home-awards">
          <div className="section-head" data-reveal><h2>Achievement</h2><Link className="line" to="/achievement">All achievements</Link></div>
          <AwardsList items={awards.slice(0, 3)} />
        </section>
      )}

      <section className="home-about">
        {site.aboutImage && <Still {...site.aboutImage} parallax />}
        <div className="home-about-text" data-reveal>
          <h2 className="serif"><Ph>{site.name || 'About'}</Ph></h2>
          <p><Ph>{about.bio}</Ph></p>
          <Link className="btn" to="/biograph">Read the biograph</Link>
        </div>
      </section>
    </>
  );
}
