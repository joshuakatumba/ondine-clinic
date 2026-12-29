import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { CONTACT, procedures } from '../content/site';

const whatsapp = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hello, I would like to book a consultation.')}`;

export const WhatsAppButton = () => (
  <a className="ck-whatsapp" href={whatsapp} target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.300-.180-3 .790.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.250-.120-1.460-.720-1.680-.800-.230-.080-.390-.120-.560.120-.160.250-.640.800-.780.970-.150.160-.290.180-.530.060-1.450-.730-2.400-1.300-3.360-2.940-.250-.440.250-.410.720-1.360.080-.160.040-.300-.020-.420l-.760-1.820c-.200-.480-.400-.420-.560-.420h-.470a.900.900 0 0 0-.660.300c-.220.250-.860.850-.860 2.070s.890 2.400 1.010 2.560c.120.170 1.740 2.660 4.220 3.730 1.570.680 2.180.730 2.960.620.480-.070 1.460-.600 1.670-1.180.200-.570.200-1.070.140-1.170-.060-.110-.220-.170-.470-.290Z"/></svg>
    <span>WhatsApp</span>
  </a>
);

export function ContactDetails() {
  return (
    <div className="ck-contact">
      <p><a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a></p>
      <p><a href={whatsapp} target="_blank" rel="noopener">Message us on WhatsApp</a></p>
      <p>{CONTACT.address.map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>)}</p>
      <p>{CONTACT.hours}</p>
    </div>
  );
}

const CHECKS = {
  name: (v) => (v.trim().length < 2 ? 'Enter your name.' : ''),
  phone: (v) => (/^[+\d][\d\s().-]{6,}$/.test(v.trim()) ? '' : 'Enter a phone number we can reach you on.'),
  email: (v) => (!v || /^\S+@\S+\.\S+$/.test(v) ? '' : 'Check the email address.'),
  agree: (v) => (v ? '' : 'Tick this box so we may contact you.'),
};

/** The request form. This is a sample site, so nothing is sent or saved. */
function Form({ procedure = '' }) {
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const note = useRef(null);
  useEffect(() => { if (done) note.current.focus(); }, [done]);

  if (done) return <p className="ck-done" role="status" tabIndex={-1} ref={note}>Your form is filled in correctly. This is a sample website, so nothing was sent and nobody will contact you.</p>;

  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget), found = {};
    for (const [key, check] of Object.entries(CHECKS)) { const problem = check(data.get(key) ?? ''); if (problem) found[key] = problem; }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) e.currentTarget.elements[first].focus(); else setDone(true);
  };
  const state = (key) => ({ 'aria-invalid': errors[key] ? true : undefined, 'aria-describedby': errors[key] ? `err-${key}` : undefined });
  const error = (key) => errors[key] && <span className="ck-error" id={`err-${key}`}>{errors[key]}</span>;

  return (
    <form noValidate onSubmit={submit}>
      <p><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" maxLength={100} required {...state('name')} />{error('name')}</p>
      <p><label htmlFor="phone">Phone or WhatsApp</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required {...state('phone')} />{error('phone')}</p>
      <p><label htmlFor="email">Email (optional)</label><input id="email" name="email" type="email" autoComplete="email" {...state('email')} />{error('email')}</p>
      <p><label htmlFor="procedure">Procedure</label><select id="procedure" name="procedure" defaultValue={procedure}><option value="">I am not sure yet</option>{procedures.map((p) => <option key={p.slug}>{p.name}</option>)}</select></p>
      <fieldset><legend>How should we reply?</legend>
        <label><input type="radio" name="reply" value="WhatsApp" defaultChecked /> WhatsApp</label>
        <label><input type="radio" name="reply" value="Phone call" /> Phone call</label>
      </fieldset>
      <p className="ck-wide"><label htmlFor="note">Anything we should know? (optional)</label><textarea id="note" name="note" rows={4} maxLength={2000} /></p>
      <p className="ck-wide ck-agree"><label><input type="checkbox" name="agree" value="1" required {...state('agree')} /> <span>You may contact me about this request. <Link to="/privacy-policy">Privacy policy</Link></span></label>{error('agree')}</p>
      <p className="ck-wide"><button type="submit" className="btn">Request a consultation</button></p>
    </form>
  );
}

export function Booking({ procedure, heading }) {
  return (
    <section className="section two">
      <div className="stack">{heading ?? <h2>Request a consultation</h2>}<ContactDetails /></div>
      <div className="card"><div className="ck-booking" id="booking"><Form procedure={procedure} /></div></div>
    </section>
  );
}
