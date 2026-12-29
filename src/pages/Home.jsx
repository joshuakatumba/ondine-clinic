import { Link } from 'react-router';
import { Ask, Photo, Procedures, Slides, Team } from '../components/Blocks';
import { Compare } from '../components/Compare';
import { CASES } from '../content/site';
import { photo } from '../lib';

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Meet your surgeon before you decide</h1>
          <p className="lead">Plastic surgery for women, by women. Come and talk first, then take your time.</p>
          <div><Link className="btn" to="/contact">Request a consultation</Link></div>
        </div>
        <figure><img {...photo('welcome')} alt="A woman in a green jumper looking across a field in evening light" fetchPriority="high" /></figure>
      </section>
      <section className="section services">
        <div className="services-top"><h2>What we can help with</h2><p>Not sure which one you need? Tell us what bothers you and we will talk it through.</p></div>
        <Procedures />
      </section>
      <section className="half">
        <Photo name="surgeon" className="photo-surgeon" alt="The surgeon in a white jacket" />
        <div className="half-text"><h2>The surgeon you meet is the surgeon who operates</h2><p>She sees you at the first visit, on the day and at every check afterwards.</p><p><Link to="/about">Meet the care team</Link></p></div>
      </section>
      <section className="half is-flipped">
        <Photo name="consultation" alt="Two women talking during a consultation, one taking notes" />
        <div className="half-text"><h2>Your first visit is a conversation</h2><p>You talk about what you want to change and what worries you. The surgeon examines you, explains what is possible and says so if surgery is not the answer.</p><p>You leave with a written plan and price.</p></div>
      </section>
      <Team />
      <Slides />
      <section className="moment">
        <div className="stack"><h2>Before and after</h2><p>Drag across the drawing to see what upper eyelid surgery changes.</p><p><Link to="/before-after">See all drawings</Link></p></div>
        <div className="ck-grid is-single"><Compare item={CASES[0]} /></div>
      </section>
      <section className="half">
        <Photo name="recovery" alt="A woman resting on a sofa at home with a cup beside her" />
        <div className="half-text"><h2>Going home is part of the plan</h2><p>Before surgery we agree who will be with you and when you can drive and work again. We also tell you which signs mean you should call us.</p><p><Link to="/first-week-after-surgery">What to expect in the first week</Link></p></div>
      </section>
      <Ask />
    </>
  );
}
