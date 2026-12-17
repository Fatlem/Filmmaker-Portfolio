import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { site } from './content/site.js';
import { getProject } from './content/projects.js';
import Cursor from './components/Cursor.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Loader from './components/Loader.jsx';
import { MotionProvider } from './components/Motion.jsx';
import About from './pages/About.jsx';
import Awards from './pages/Awards.jsx';
import Contact from './pages/Contact.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Portfolio from './pages/Portfolio.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';

const titles = { '/portfolio': 'Portfolio', '/about': 'About', '/awards': 'Awards', '/contact': 'Contact' };

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const { pathname } = useLocation();

  useEffect(() => {
    const t = pathname === '/' ? '' : titles[pathname] || getProject(pathname.split('/')[2])?.title || 'Tidak ditemukan';
    document.title = t ? `${t} · ${site.brand}` : site.brand;
  }, [pathname]);

  return (
    <MotionProvider>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>Lewati ke konten</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Cursor />
      <Loader onDone={done} />
    </MotionProvider>
  );
}
