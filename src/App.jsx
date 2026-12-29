import { useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router';
import { WhatsAppButton } from './components/Booking';
import { Footer, Header } from './components/Frame';
import { articles, procedures } from './content/site';
import privacy from './content/privacy.json';
import { About, Advice, Article, BeforeAfter, Contact, Privacy, Procedure } from './pages/Pages';
import { Home } from './pages/Home';

const NAMES = Object.fromEntries([
  ['/about', 'Care team'], ['/before-after', 'Before and after'], ['/advice', 'Advice'], ['/contact', 'Contact'], [`/${privacy.slug}`, privacy.title],
  ...procedures.map((p) => [`/${p.slug}`, p.name]), ...articles.map((a) => [`/${a.slug}`, a.title]),
]);

function BySlug() {
  const { slug } = useParams();
  const procedure = procedures.find((p) => p.slug === slug), article = articles.find((a) => a.slug === slug);
  if (procedure) return <Procedure key={slug} procedure={procedure} />;
  if (article) return <Article key={slug} article={article} />;
  return <Navigate to="/" replace />;
}

export function App() {
  const { pathname, hash } = useLocation();
  const main = useRef(null), first = useRef(true);

  useEffect(() => {
    document.title = NAMES[pathname] ? `${NAMES[pathname]} | Ondine Clinic` : 'Ondine Clinic | A sample website. This clinic is not real.';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (!first.current) { scrollTo({ top: 0, behavior: 'instant' }); main.current.focus({ preventScroll: true }); }
    first.current = false;
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} style={{ outline: 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/before-after" element={<BeforeAfter />} />
          <Route path="/advice" element={<Advice />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="/:slug" element={<BySlug />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
