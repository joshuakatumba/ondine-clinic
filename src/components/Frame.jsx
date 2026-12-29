import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { LINKS, procedures } from '../content/site';
import { ContactDetails } from './Booking';

const root = document.documentElement;
const Links = (props) => <nav {...props}>{LINKS.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}</nav>;

export function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(root.dataset.mode === 'dark');
  const button = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (dark) root.dataset.mode = 'dark'; else delete root.dataset.mode;
    try { localStorage.setItem('ondine.mode', dark ? 'dark' : 'light'); } catch { /* the choice lasts for this page */ }
  }, [dark]);
  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); button.current.focus(); } };
    const behind = [document.getElementById('main'), document.querySelector('.site-footer')];
    const wide = matchMedia('(min-width: 900px)'), close = () => setOpen(false);
    root.classList.add('locked');
    behind.forEach((el) => { el.inert = true; });
    addEventListener('keydown', key);
    wide.addEventListener('change', close);
    return () => {
      root.classList.remove('locked');
      behind.forEach((el) => { el.inert = false; });
      removeEventListener('keydown', key);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="site-header">
      <p className="brand"><Link to="/">Ondine Clinic</Link></p>
      <Links id="links" className={`links${open ? ' is-open' : ''}`} aria-label="Main" onClick={() => setOpen(false)} />
      <button type="button" className="mode" aria-label="Dark mode" aria-pressed={dark} onClick={() => setDark(!dark)}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></svg>
      </button>
      <button type="button" className="menu" ref={button} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">{open ? <path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z" /> : <path d="M4 7.5h16V9H4zM4 15h16v1.5H4z" />}</svg>
      </button>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot">
        <div className="foot-name"><p className="brand"><Link to="/">Ondine Clinic</Link></p><p>Plastic surgery for women, by women.</p></div>
        <div className="foot-pages"><h2>Pages</h2><Links className="ck-links" aria-label="Footer" /></div>
        <div className="foot-services"><h2>Procedures</h2><ul className="ck-links">{procedures.map((p) => <li key={p.slug}><Link to={`/${p.slug}`}>{p.name}</Link></li>)}</ul></div>
        <div className="foot-contact"><h2>Contact</h2><ContactDetails /></div>
      </div>
      <div className="ck-note"><p>Ondine Clinic is a concept clinic, designed and built by Joshua Katumba.</p><p><Link to="/privacy-policy">Privacy policy</Link></p></div>
    </footer>
  );
}
