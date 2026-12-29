import { TEAM } from '../content/site';

export const Photo = ({ name, alt, eager, className }) => <figure className={className}><img src={`/img/${name}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} /></figure>;

export const Prose = ({ body }) => (
  <div className="prose">{body.map((block, i) => (block.h2 ? <h2 key={i}>{block.h2}</h2> : <p key={i}>{block.p}</p>))}</div>
);

export const Team = () => (
  <section className="section"><h2>Who you will meet</h2>
    <div className="people">{TEAM.map((p) => <div className="stack" key={p.img}><Photo name={p.img} alt={p.alt} /><h3>{p.name}</h3><p>{p.text}</p></div>)}</div>
  </section>
);
