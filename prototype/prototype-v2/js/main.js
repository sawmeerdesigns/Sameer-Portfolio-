(function () {
  'use strict';
  const root = document.documentElement;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Live local time in the footer.
  const timeEl = document.querySelector('[data-kathmandu-time]');
  if (timeEl) {
    const format = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kathmandu', hour: 'numeric', minute: '2-digit' });
    const tick = () => {
      const now = new Date();
      timeEl.textContent = format.format(now);
      timeEl.dateTime = now.toISOString();
      setTimeout(tick, 60000 - (now.getTime() % 60000)); // re-render on each minute boundary
    };
    tick();
  }

  // Hero "Copy email": Clipboard API, with a legacy fallback for older browsers.
  const copyButton = document.querySelector('[data-copy-email]');
  const copyStatus = document.querySelector('[data-copy-status]');
  if (copyButton) {
    const email = copyButton.dataset.copyEmail;
    const label = copyButton.innerHTML;
    let resetTimer = 0;
    const legacyCopy = () => {
      const field = Object.assign(document.createElement('textarea'), { value: email });
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand('copy');
      field.remove();
      if (!ok) throw new Error('copy failed');
    };
    copyButton.addEventListener('click', async () => {
      let message;
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
        else legacyCopy();
        copyButton.innerHTML = 'Copied <span aria-hidden="true">✓</span>';
        copyButton.classList.add('is-copied');
        message = `Email address ${email} copied to clipboard.`;
      } catch (e) {
        copyButton.textContent = email;
        message = `Couldn’t copy automatically. The address is ${email}.`;
      }
      if (copyStatus) copyStatus.textContent = message;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyButton.innerHTML = label;
        copyButton.classList.remove('is-copied');
      }, 2000);
    });
  }

  // Dark is the default; the choice is remembered per browser.
  const toggle = document.querySelector('.theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.textContent = theme === 'light' ? 'Dark mode' : 'Light mode';
      toggle.setAttribute('aria-pressed', String(theme === 'light'));
    }
    if (themeColor) themeColor.setAttribute('content', theme === 'light' ? '#faf9f7' : '#121110');
  }
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: theme still applies for this visit */ }
    });
  }

  // No backend yet: the form validates, then hands off to the visitor's mail app.
  // ponytail: mailto handoff; replace with the Phase 2 server route (validation, spam protection).
  const form = document.getElementById('contact-form');
  const status = document.getElementById('cf-status');
  const CONTACT_EMAIL = 'sawmeeracharya@gmail.com';
  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = [...form.querySelectorAll('input, textarea')];
      fields.forEach((f) => f.setAttribute('aria-invalid', String(!f.checkValidity())));
      const firstInvalid = fields.find((f) => !f.checkValidity());
      if (firstInvalid) {
        status.textContent = firstInvalid.type === 'email' && firstInvalid.value
          ? 'Please enter a valid email address.'
          : 'Please fill in your name, email and message.';
        firstInvalid.focus();
        return;
      }
      const data = new FormData(form);
      const subject = `Portfolio enquiry from ${data.get('name').trim()}`;
      const body = `${data.get('message').trim()}\n\n${data.get('name').trim()}\n${data.get('email').trim()}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = `Your email app should open with the message ready to send. If it doesn’t, write to ${CONTACT_EMAIL}.`;
    });
    form.addEventListener('input', (event) => {
      if (event.target.getAttribute('aria-invalid') === 'true' && event.target.checkValidity()) {
        event.target.setAttribute('aria-invalid', 'false');
      }
    });
  }
})();
