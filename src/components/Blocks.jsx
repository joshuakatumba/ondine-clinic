import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { DAY, TEAM, procedures } from '../content/site';
import { calm, photo, useInView } from '../lib';

export function Photo({ name, alt, className, caption, sizes = '(min-width: 900px) 55vw, 100vw' }) {
  const [ref, seen] = useInView();
  return <figure className={className}><img ref={ref} className={seen} {...photo(name, sizes)} alt={alt} loading="lazy" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

/** A photo from edge to edge with a few words on it. */
export function Band({ img, alt, side = '', children }) {
  const [ref, seen] = useInView();
  return (
    <section ref={ref} className={`band ${side} ${seen}`}>
      <figure className={`photo-${img}`}><img {...photo(img)} alt={alt} /></figure>
      <div className="band-text">{children}</div>
    </section>
  );
}

export const Ask = ({ procedure }) => (
  <section className="ck-ask"><h2>Talk it through first</h2><Link className="btn" to={`/contact${procedure ? `?procedure=${procedure}` : ''}#booking`}>Request a consultation</Link></section>
);

export const Prose = ({ body }) => (
  <div className="prose">{body.map((block, i) => (block.h2 ? <h2 key={i}>{block.h2}</h2> : <p key={i}>{block.p}</p>))}</div>
);

/** The same text as headings that open and close. Who it suits and the risks start open. */
export function Folds({ body }) {
  const parts = [];
  for (const block of body) block.h2 ? parts.push({ title: block.h2, text: [] }) : parts.at(-1).text.push(block.p);
  return (
    <div className="prose">{parts.map((p) => (
      <details className="fold" key={p.title} open={['Is it right for you?', 'Risks'].includes(p.title)}><summary><h2>{p.title}</h2></summary><div className="fold-text">{p.text.map((t) => <p key={t}>{t}</p>)}</div></details>
    ))}</div>
  );
}

export const Team = () => (
  <section className="section"><h2>Who you will meet</h2>
    <div className="people">{TEAM.map((p) => <div className="stack" key={p.img}><Photo name={p.img} alt={p.alt} /><h3>{p.name}</h3><p>{p.text}</p></div>)}</div>
  </section>
);

function Card({ procedure: p, open, onOpen, wait }) {
  const [ref, seen] = useInView();
  const wasOpen = useRef(open); // on a phone the first tap opens a card and the second follows its link
  const stay = p.facts.find(([k]) => k === 'Hospital stay')[1], time = p.facts.find(([k]) => k === 'Surgery time')[1];
  const lower = (s) => s[0].toLowerCase() + s.slice(1);
  return (
    <li ref={ref} className={`ck-fold ${open ? 'is-open' : ''} ${seen}`} style={{ '--wait': `${wait}s` }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onOpen()} onPointerDown={() => { wasOpen.current = open; }}
      onFocus={(e) => e.target.matches(':focus-visible') && onOpen()}
      onClickCapture={(e) => { if (e.detail && !wasOpen.current) { e.preventDefault(); onOpen(); } }}>
      <div className="ck-fold-photo"><img {...photo(p.image, '(min-width: 900px) 40vw, 100vw')} alt="" /></div>
      <div className="ck-fold-text">
        <h3><Link to={`/${p.slug}`}>{p.name}</Link></h3>
        <div className="ck-fold-more"><div><p>{p.short}</p><p>{time}, {lower(stay)}</p><p><Link to={`/${p.slug}`}>Read about {lower(p.name)}</Link></p></div></div>
      </div>
    </li>
  );
}
function Row({ items }) {
  const [open, setOpen] = useState(items[0].slug);
  return <ul className="ck-folds">{items.map((p, i) => <Card key={p.slug} procedure={p} open={open === p.slug} onOpen={() => setOpen(p.slug)} wait={i * 0.08} />)}</ul>;
}
export const Procedures = () => <div className="ck-procedures"><Row items={procedures.slice(0, 4)} /><Row items={procedures.slice(4)} /></div>;

/** Swipe, scroll or use the two buttons. It never moves by itself. */
export function Slides() {
  const row = useRef(null);
  const [ends, setEnds] = useState({ back: true, next: false });
  const check = () => { const r = row.current; setEnds({ back: r.scrollLeft < 8, next: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 }); };
  useEffect(() => { check(); addEventListener('resize', check); return () => removeEventListener('resize', check); }, []);
  const move = (way) => { const [a, b] = row.current.children; row.current.scrollBy({ left: way * (b.offsetLeft - a.offsetLeft), behavior: calm ? 'auto' : 'smooth' }); };
  const button = (label, d, way, off) => <button type="button" aria-label={label} disabled={off} onClick={() => move(way)}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg></button>;
  return (
    <section className="section day">
      <h2 id="day">From the day of surgery to your last check</h2>
      <div className="slides" ref={row} tabIndex={0} role="group" aria-labelledby="day" onScroll={check}>{DAY.map((s) => <Photo key={s.img} name={s.img} alt={s.alt} caption={s.text} sizes="(min-width: 700px) 560px, 80vw" />)}</div>
      <div className="slide-buttons">{button('Previous photo', 'M15 5l-7 7 7 7', -1, ends.back)}{button('Next photo', 'M9 5l7 7-7 7', 1, ends.next)}</div>
    </section>
  );
}
