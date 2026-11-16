'use client';
import { useId, useState, type FormEvent } from 'react';
import { Icon, NewTab } from './Icon';

type Field = HTMLInputElement | HTMLTextAreaElement;

// No backend yet: the form validates, then hands off to the visitor's mail app.
// ponytail: mailto handoff; replace with an /api/contact route (validation, spam protection) if a real form is needed.
export function ContactSection({ label, email: EMAIL, linkedinUrl }: { label: string; email: string; linkedinUrl?: string }) {
  const [status, setStatus] = useState('');
  // Unique ids: Next keeps the previous page mounted (hidden) after navigation, so fixed ids would collide.
  const id = useId();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = [...form.querySelectorAll<Field>('input, textarea')];
    fields.forEach((f) => f.setAttribute('aria-invalid', String(!f.checkValidity())));
    const firstInvalid = fields.find((f) => !f.checkValidity());
    if (firstInvalid) {
      setStatus(firstInvalid.type === 'email' && firstInvalid.value
        ? 'Please enter a valid email address.'
        : 'Please fill in your name, email and message.');
      firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k)).trim();
    const subject = `Portfolio enquiry from ${get('name')}`;
    const body = `${get('message')}\n\n${get('name')}\n${get('email')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the message ready to send. If it doesn’t, write to ${EMAIL}.`);
  };

  const clearValid = (e: FormEvent<HTMLFormElement>) => {
    const t = e.target as Field;
    if (t.getAttribute('aria-invalid') === 'true' && t.checkValidity()) t.setAttribute('aria-invalid', 'false');
  };

  return (
    <section className="wrap contact" id="contact">
      <div className="contact-copy">
        <p className="section-label">{label}</p>
        <h2>Have a good problem? <span>Let’s make it clearer</span></h2>
        <p>I’m interested in thoughtful teams, ambitious products and conversations about making digital products easier to use.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={`mailto:${EMAIL}`}>Say hello <Icon name="arrow" /></a>
          {linkedinUrl && <a className="text-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<NewTab /></a>}
        </div>
      </div>
      <form className="contact-form" noValidate onSubmit={submit} onInput={clearValid}>
        <div className="field"><label htmlFor={`${id}-name`}>Name</label><input id={`${id}-name`} name="name" type="text" autoComplete="name" required /></div>
        <div className="field"><label htmlFor={`${id}-email`}>Email</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" required /></div>
        <div className="field field-full"><label htmlFor={`${id}-message`}>Message</label><textarea id={`${id}-message`} name="message" required /></div>
        <p className="form-status" role="status" aria-live="polite">{status}</p>
        <div className="form-actions"><button className="button" type="submit">Send message</button><p className="form-note">Opens your email app with this message filled in. Nothing is sent from this site.</p></div>
      </form>
    </section>
  );
}
