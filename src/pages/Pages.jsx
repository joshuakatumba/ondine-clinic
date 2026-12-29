import { Link, useSearchParams } from 'react-router';
import { Photo, Prose, Team } from '../components/Blocks';
import { Booking } from '../components/Booking';
import { Compare } from '../components/Compare';
import { CASES, articles, procedures } from '../content/site';
import privacy from '../content/privacy.json';

export const About = () => (
  <>
    <section className="half">
      <Photo name="surgeon" className="photo-surgeon" eager alt="The surgeon in a white jacket" />
      <div className="half-text"><h1>Women looking after women</h1><p>From the first call to the last check, everyone who cares for you here is a woman.</p><p>Your surgeon leads the team and is with you at every stage. Ask her about her training, her licence and how often she performs your operation. A good surgeon likes those questions.</p></div>
    </section>
    <Team />
    <Booking />
  </>
);

export function BeforeAfter() {
  const [params] = useSearchParams();
  const chosen = params.get('procedure') ?? '';
  const filters = [{ slug: '', name: 'All' }, ...procedures.filter((p) => CASES.some((c) => c.procedure === p.slug))];
  const shown = CASES.filter((c) => !chosen || c.procedure === chosen);
  return (
    <>
      <section className="section">
        <h1>Before and after</h1>
        <p className="lead">Drag across each drawing to see what the operation changes and where the scar sits. You can look at photos of real patients, shown with their permission, at your consultation.</p>
        <div className="ck-cases">
          <nav className="ck-filter" aria-label="Filter by procedure">
            {filters.map((f) => <Link key={f.slug} to={f.slug ? `?procedure=${f.slug}` : '/before-after'} replace preventScrollReset aria-current={chosen === f.slug ? 'true' : undefined}>{f.name}</Link>)}
          </nav>
          <div className="ck-grid">{shown.map((c) => <Compare key={c.id} item={c} />)}</div>
          <p className="ck-status" role="status">{shown.length ? '' : 'No cases for this procedure yet.'}</p>
        </div>
      </section>
      <Booking />
    </>
  );
}

export const Advice = () => (
  <>
    <div className="page-top"><h1>Advice for patients</h1></div>
    <div className="section posts"><ul>
      {articles.map((a) => <li key={a.slug}><Link to={`/${a.slug}`} tabIndex={-1} aria-hidden="true"><img src={`/img/${a.image}.webp`} alt="" /></Link><h2><Link to={`/${a.slug}`}>{a.title}</Link></h2><p>{a.short}</p></li>)}
    </ul></div>
  </>
);

export const Contact = () => <Booking heading={<><h1>Talk to us</h1><p>Send the form, or use WhatsApp if that is easier.</p></>} />;

export const Privacy = () => <><div className="page-top"><h1>{privacy.title}</h1></div><Prose body={privacy.body} /></>;

export const Article = ({ article }) => (
  <><div className="page-top"><h1>{article.title}</h1><p>{article.date}</p></div><Prose body={article.body} /><Booking /></>
);

export function Procedure({ procedure: p }) {
  const cases = CASES.filter((c) => c.procedure === p.slug);
  return (
    <>
      <div className="page-top"><h1>{p.name}</h1><p className="lead">{p.short}</p><dl className="ck-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      <Prose body={p.body} />
      {cases.length > 0 && <section className="ck-page-cases"><h2>Before and after</h2><div className="ck-grid">{cases.map((c) => <Compare key={c.id} item={c} />)}</div></section>}
      <Booking procedure={p.name} />
    </>
  );
}
