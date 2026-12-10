'use client';
import { useId, useState, type FormEvent } from 'react';
import { externalLink, Icon, NewTab } from '@/components/ui/Icon/Icon';
import './Contact.css';

type Field = HTMLInputElement | HTMLTextAreaElement;

// Sends through /api/contact; if that fails, falls back to the visitor's mail app.
export function ContactSection({ label, email: EMAIL, linkedinUrl }: { label: string; email: string; linkedinUrl?: string }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  // Unique ids: Next keeps the previous page mounted (hidden) after navigation, so fixed ids would collide.
  const id = useId();

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = [...form.querySelectorAll<Field>('input:not(.hp), textarea')];
    fields.forEach((f) => f.setAttribute('aria-invalid', String(!f.checkValidity())));
    const firstInvalid = fields.find((f) => !f.checkValidity());
    if (firstInvalid) {
      setStatus(firstInvalid.type === 'email' && firstInvalid.value
        ? 'Please enter a valid email address'
        : 'Please fill in your name, email and message');
      firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k)).trim();
    setSending(true);
    setStatus('Sending…');
    const ok = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: get('name'), email: get('email'), message: get('message'), website: get('website') }),
    }).then((r) => r.ok, () => false);
    setSending(false);
    if (ok) {
      form.reset();
      setStatus('Thanks, your message is on its way. I’ll reply by email.');
      return;
    }
    const subject = `Portfolio enquiry from ${get('name')}`;
    const body = `${get('message')}\n\n${get('name')}\n${get('email')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`The message couldn’t be sent from here, so your email app should open with it filled in. If it doesn’t, write to ${EMAIL}.`);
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
          {linkedinUrl && <a className="text-link" href={linkedinUrl} {...externalLink}>LinkedIn<NewTab /></a>}
        </div>
      </div>
      <form className="contact-form" noValidate onSubmit={submit} onInput={clearValid}>
        <div className="field"><label htmlFor={`${id}-name`}>Name</label><input id={`${id}-name`} name="name" type="text" autoComplete="name" required /></div>
        <div className="field"><label htmlFor={`${id}-email`}>Email</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" required /></div>
        <div className="field field-full"><label htmlFor={`${id}-message`}>Message</label><textarea id={`${id}-message`} name="message" maxLength={5000} required /></div>
        <input className="hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="form-status" role="status" aria-live="polite">{status}</p>
        <div className="form-actions"><button className="button" type="submit" disabled={sending}>Send message</button><p className="form-note">Goes straight to my inbox. I’ll reply to the email you give.</p></div>
      </form>
    </section>
  );
}
