// Sends contact-form messages to CONTACT_TO_EMAIL through Resend's HTTP API.
// ponytail: honeypot only, no rate limit; add one (e.g. Vercel firewall rule on /api/contact) if spam gets through.
const MAX = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return Response.json({ error: 'not configured' }, { status: 503 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ error: 'bad request' }, { status: 400 }); }
  const get = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : '');
  // Bots fill the hidden "website" field; pretend success so they move on.
  if (get('website')) return Response.json({ ok: true });

  // Newlines stripped so the name can't break out of the subject line.
  const name = get('name').replace(/[\r\n]+/g, ' ');
  const email = get('email');
  const message = get('message');
  if (!name || !message || !EMAIL_RE.test(email) || name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `${message}\n\n${name}\n${email}`,
    }),
  });
  if (!res.ok) {
    console.error('Resend failed', res.status, await res.text());
    return Response.json({ error: 'send failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
