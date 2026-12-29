import { Link, useSearchParams } from 'react-router';
import { Ask, Band, Folds, Photo, Prose, Team } from '../components/Blocks';
import { ContactDetails, Form } from '../components/Booking';
import { Compare } from '../components/Compare';
import { CASES, articles, procedures } from '../content/site';
import { photo } from '../lib';
import privacy from '../content/privacy.json';

export const About = () => (
  <>
    <Band img="garden" alt="A smiling nurse in navy scrubs in front of a brick house with a garden"><h1>Women looking after women</h1><p className="lead">From the first call to the last check, everyone who cares for you here is a woman.</p></Band>
    <section className="half">
      <Photo name="surgeon" className="photo-surgeon" alt="The surgeon in a white jacket" />
      <div className="half-text"><h2>Your surgeon leads the team</h2><p>She plans your operation, carries it out and sees you afterwards.</p><p>Ask her about her training, her licence and how often she performs your operation. A good surgeon likes those questions.</p></div>
    </section>
    <Team />
    <section className="half is-flipped">
      <Photo name="check" alt="A doctor listening to a patient during a check" />
      <div className="half-text"><h2>You see the same faces each time</h2><p>The people you meet at your first visit are there on the day of surgery and at every check, so you never have to start your story again.</p><p><Link to="/contact">Arrange to meet the team</Link></p></div>
    </section>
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
        <p className="lead">Drag across each drawing to see what the operation changes and where the scar sits.</p>
        <div className="ck-cases">
          <nav className="ck-filter" aria-label="Filter by procedure">
            {filters.map((f) => <Link key={f.slug} to={f.slug ? `?procedure=${f.slug}` : '/before-after'} replace aria-current={chosen === f.slug ? 'true' : undefined}>{f.name}</Link>)}
          </nav>
          <div className="ck-grid">{shown.map((c) => <Compare key={c.id} item={c} />)}</div>
          <p className="ck-status" role="status">{shown.length ? '' : 'No cases for this procedure yet.'}</p>
        </div>
      </section>
      <Band img="talk" side="is-center" alt="Two women talking across a table by a large window"><h2>Ask to see real results</h2><p className="lead">Your surgeon can show you photos of patients who gave permission. She can also tell you what is realistic for you.</p><div className="buttons"><Link className="btn" to="/contact">Request a consultation</Link></div></Band>
    </>
  );
}

export const Advice = () => (
  <>
    <Band img="armchair" side="is-right" alt="A woman in a cream jumper sitting in an armchair by a window"><h1>Advice for patients</h1><p className="lead">Short, plain answers for before and after surgery.</p></Band>
    <div className="section posts"><ul>
      {articles.map((a) => <li key={a.slug}><Link to={`/${a.slug}`} tabIndex={-1} aria-hidden="true"><img {...photo(a.image)} alt="" /></Link><h2><Link to={`/${a.slug}`}>{a.title}</Link></h2><p>{a.short}</p></li>)}
    </ul></div>
  </>
);

export function Contact() {
  const [params] = useSearchParams();
  const procedure = procedures.find((p) => p.slug === params.get('procedure'));
  return (
    <>
      <section className="section contact">
        <div className="contact-form"><h1>Tell us what you have in mind</h1><div className="ck-booking" id="booking"><Form procedure={procedure?.name} /></div></div>
        <div className="contact-side"><Photo name="consultation" alt="Two women talking during a consultation, one taking notes" /><h2 className="lead">Rather talk now?</h2><ContactDetails /></div>
      </section>
      <Band img="sill" alt="A woman sitting on a window sill looking outside"><h2>You do not have to decide today</h2><p className="lead">Come with questions. Go home with answers and take as long as you need.</p></Band>
    </>
  );
}

export const Privacy = () => <><div className="page-top"><h1>{privacy.title}</h1></div><Prose body={privacy.body} /></>;

export const Article = ({ article: a }) => (
  <>
    <div className="half procedure-top"><div className="half-text"><h1>{a.title}</h1><p className="lead">{a.short}</p></div><Photo name={a.image} alt={a.alt} /></div>
    <Prose body={a.body} />
  </>
);

export function Procedure({ procedure: p }) {
  const cases = CASES.filter((c) => c.procedure === p.slug);
  return (
    <>
      <div className="half procedure-top">
        <div className="half-text"><h1>{p.name}</h1><p className="lead">{p.short}</p><dl className="ck-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        <Photo name={p.image} alt="" />
      </div>
      <Folds body={p.body} />
      {cases.length > 0 && <section className="ck-page-cases"><h2>Before and after</h2><div className="ck-grid">{cases.map((c) => <Compare key={c.id} item={c} />)}</div></section>}
      <Band img="together" alt="Two women laughing together on a sofa"><h2>Bring someone you trust</h2><p className="lead">A friend or relative is welcome at your consultation. After a general anaesthetic, someone should also stay with you for the first night at home.</p></Band>
      <Ask procedure={p.slug} />
    </>
  );
}
