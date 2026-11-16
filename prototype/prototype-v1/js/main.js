(function () {
  'use strict';

  const content = typeof PORTFOLIO_CONTENT !== 'undefined' ? PORTFOLIO_CONTENT : null;
  if (!content) return;
  const settings = content.siteSettings;

  /* ---------- Icons (Material glyph paths, 24px frame) ---------- */

  const ICON_PATHS = {
    menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    'arrow-forward': 'm12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
    'arrow-back': 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
    'arrow-down': 'm20 12-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z',
    'arrow-up': 'm4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z',
    outward: 'M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z',
    pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
    play: 'M8 5v14l11-7z',
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  };

  function injectIconSprite() {
    const symbols = Object.entries(ICON_PATHS)
      .map(([name, d]) => `<symbol id="i-${name}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`)
      .join('');
    document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbols}</svg>`);
  }

  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  /* ---------- Links from site settings ---------- */

  const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

  // A missing URL renders as a visible "pending" marker, never as a dead link.
  function pendingLink(label) {
    return `<span class="pending-link" title="URL not configured yet">${label} · link pending</span>`;
  }

  function githubLink(className) {
    return settings.githubProfileUrl
      ? `<a class="${className}" href="${settings.githubProfileUrl}" ${externalAttrs}>GitHub ${icon('outward')}<span class="visually-hidden">(opens in a new tab)</span></a>`
      : pendingLink('GitHub');
  }

  function renderSiteLinks() {
    document.querySelectorAll('[data-github-slot]').forEach((slot) => { slot.innerHTML = githubLink('nav-link'); });
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll('[data-footer-note]').forEach((el) => { el.textContent = settings.footerNote; });

    const socials = content.socialLinks.map((s) =>
      s.url ? `<a href="${s.url}" ${externalAttrs}>${s.label} ${icon('outward')}<span class="visually-hidden">(opens in a new tab)</span></a>` : pendingLink(s.label));
    const email = settings.contactEmail
      ? `<a href="mailto:${settings.contactEmail}">${settings.contactEmail}</a>`
      : pendingLink('Email');

    const footerLinks = document.querySelector('[data-footer-links]');
    if (footerLinks) {
      footerLinks.insertAdjacentHTML('afterbegin', [email, githubLink(''), ...socials].map((l) => `<li>${l}</li>`).join(''));
    }

    const contactLinks = document.querySelector('[data-contact-links]');
    if (contactLinks) {
      const emailButton = settings.contactEmail
        ? `<a class="button button-brand" href="mailto:${settings.contactEmail}">Email ${settings.contactEmail} ${icon('arrow-forward')}</a>`
        : `<span class="button button-pending">Email address pending</span>`;
      const extra = [githubLink('button button-outline'), ...content.socialLinks.map((s) =>
        s.url ? `<a class="button button-outline" href="${s.url}" ${externalAttrs}>${s.label} ${icon('outward')}<span class="visually-hidden">(opens in a new tab)</span></a>` : pendingLink(s.label))];
      contactLinks.innerHTML = [emailButton, ...extra].join('');
    }

    const callout = document.querySelector('[data-github-callout]');
    if (callout) {
      callout.innerHTML = `<p>Repositories, experiments and work in progress live on GitHub.</p>${githubLink('button button-outline')}`;
    }
  }

  /* ---------- Artwork (CSS-built, replace with real images later) ---------- */

  const BRAND_RAMP = ['#fff8e7', '#fbf6e9', '#f8e0a0', '#f1cc70', '#e4b64e', '#c9a24b', '#b68f39', '#9a7628', '#765a1b', '#57400f', '#3b2a08'];
  const NEUTRAL_RAMP = ['#faf9f7', '#f5f3ef', '#ece9e3', '#ded9d0', '#c7c0b5', '#aaa195', '#756e66', '#514b44', '#35312d', '#1e1b19', '#121110'];
  const ramp = (colors) => `<div class="ramp">${colors.map((c) => `<i style="background:${c}"></i>`).join('')}</div>`;

  const ART = {
    system: () => `
      <div class="art art-system">
        <div class="art-panel">
          ${ramp(BRAND_RAMP)}${ramp(NEUTRAL_RAMP)}
          <div class="art-system-row">
            <span class="art-aa">Aa</span>
            <span class="art-meta">Manrope 400–800<br>Roboto Mono 400</span>
          </div>
          <div class="art-system-row">
            <span class="mock-btn mock-btn-brand">Save</span>
            <span class="mock-btn mock-btn-outline">Cancel</span>
            <span class="mock-btn mock-btn-focus">Focus</span>
          </div>
        </div>
      </div>`,
    dashboard: () => `
      <div class="art art-dashboard">
        <div class="art-panel art-panel-split">
          <div class="mock-sidebar"><i></i><i></i><i></i><i></i></div>
          <div class="mock-main">
            <div class="mock-line mock-line-title"></div>
            <div class="mock-kpis"><span></span><span></span><span></span></div>
            <div class="mock-bars">${[40, 62, 48, 75, 58, 88].map((h, i) => `<i style="height:${h}%"${i === 5 ? ' class="is-emphasis"' : ''}></i>`).join('')}</div>
          </div>
        </div>
      </div>`,
    assistant: () => `
      <div class="art art-assistant">
        <div class="art-panel">
          <div class="mock-bubble mock-bubble-user"></div>
          <div class="mock-bubble mock-bubble-ai"><i></i><i></i><i class="short"></i></div>
          <div class="mock-input"><span></span><b></b></div>
        </div>
      </div>`,

    // Showcase tiles
    ramp: () => `<div class="tile-art tile-ramp">${BRAND_RAMP.map((c) => `<i style="background:${c}"></i>`).join('')}</div>`,
    type: () => `<div class="tile-art tile-type"><span class="t1">Title 1</span><span class="t2">Heading 1</span><span class="t3">Body 1 · 16/24</span><code>Code 1</code></div>`,
    buttons: () => `<div class="tile-art tile-buttons"><span class="mock-btn mock-btn-brand">Brand</span><span class="mock-btn mock-btn-outline-brand">Outline</span><span class="mock-btn mock-btn-neutral">Neutral</span><span class="mock-btn mock-btn-outline">Outline</span><span class="mock-btn mock-btn-ghost">Ghost</span></div>`,
    focus: () => `<div class="tile-art tile-focus"><span class="mock-btn mock-btn-outline is-hover">Hover</span><span class="mock-btn mock-btn-outline mock-btn-focus">Focus</span></div>`,
    status: () => `<div class="tile-art tile-status"><span class="mock-status mock-status-success">${icon('check')}Saved</span><span class="mock-status mock-status-warning">${icon('warning')}Needs review</span></div>`,
    layers: () => `<div class="tile-art tile-layers"><span>Brand<small>243</small></span><span>Alias<small>118</small></span><span>Mapped<small>125</small></span><span>Component</span></div>`,
    contrast: () => `<div class="tile-art tile-contrast"><span class="before">Link<small>Brand/700 · 3.99:1</small></span><span class="after">Link<small>Brand/800 · 6.14:1</small></span></div>`,
    spacing: () => `<div class="tile-art tile-spacing">${[2, 4, 8, 12, 16, 24, 32, 48, 64].map((s) => `<i style="width:${s}px"></i>`).join('')}</div>`,
    ai: () => `<div class="tile-art tile-ai"><span class="mock-generate">Generate</span><span class="mock-ai-chip">Summarize</span></div>`,
  };

  function renderArt(kind, isPlaceholder) {
    const art = ART[kind] ? ART[kind]() : '';
    const flag = isPlaceholder ? '<span class="art-flag">Placeholder visual</span>' : '';
    return `<div class="art-frame" aria-hidden="true">${art}${flag}</div>`;
  }

  const placeholderTag = '<span class="tag tag-placeholder">Placeholder</span>';
  const caseStudyUrl = (slug) => `work.html?slug=${encodeURIComponent(slug)}`;

  /* ---------- Home sections ---------- */

  function renderProjects(target) {
    const { projects } = content;
    if (!projects.length) {
      target.closest('section').hidden = true;
      return;
    }
    target.innerHTML = projects.map((p, i) => `
      <article class="project-card${i === 0 ? ' project-card-featured' : ''}">
        <a class="project-link" href="${caseStudyUrl(p.slug)}">
          ${renderArt(p.art, p.placeholder)}
          <div class="project-body">
            <p class="project-type">${p.projectType}${p.placeholder ? ` ${placeholderTag}` : ''}</p>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-summary">${p.summary}</p>
            <dl class="project-meta"><dt>Role</dt><dd>${p.role}</dd></dl>
            <ul class="tag-list" aria-label="Tags">${p.tags.filter((t) => t !== 'Placeholder').map((t) => `<li class="tag">${t}</li>`).join('')}</ul>
            <span class="project-cta">Read case study ${icon('arrow-forward')}</span>
          </div>
        </a>
      </article>`).join('');
  }

  function renderProcess(target) {
    target.innerHTML = content.processSteps.map((step, i) => `
      <li class="process-step">
        <span class="process-num">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3 class="heading-3">${step.title}</h3>
          <p>${step.description}</p>
          ${step.detail ? `<details class="process-detail"><summary>More detail</summary><p>${step.detail}</p></details>` : ''}
        </div>
      </li>`).join('');
  }

  function renderCapabilities(target) {
    target.innerHTML = content.capabilities.map((c) => `
      <li class="capability-card">
        <p class="capability-group">${c.group}</p>
        <h3 class="heading-2">${c.title}</h3>
        <p>${c.description}</p>
      </li>`).join('');
  }

  function renderShowcase(target) {
    const items = content.showcaseItems;
    if (!items.length) {
      target.closest('section').hidden = true;
      return;
    }
    target.innerHTML = items.map((item) => {
      const figure = `
        <figure class="showcase-item">
          <div class="tile" aria-hidden="true">${ART[item.art] ? ART[item.art]() : ''}</div>
          <figcaption><span class="showcase-title">${item.title}</span><span class="showcase-caption">${item.caption}</span></figcaption>
        </figure>`;
      return `<li>${item.relatedProject ? `<a class="showcase-link" href="${caseStudyUrl(item.relatedProject)}">${figure}</a>` : figure}</li>`;
    }).join('');
  }

  function renderCodeProjects(target) {
    const { codingProjects } = content;
    if (!codingProjects.length) {
      target.hidden = true;
      return;
    }
    target.innerHTML = codingProjects.map((p) => {
      const links = [
        p.repositoryUrl && `<a class="text-link" href="${p.repositoryUrl}" ${externalAttrs}>Repository ${icon('outward')}<span class="visually-hidden">for ${p.title} (opens in a new tab)</span></a>`,
        p.liveDemoUrl && `<a class="text-link" href="${p.liveDemoUrl}" ${externalAttrs}>Live demo ${icon('outward')}<span class="visually-hidden">of ${p.title} (opens in a new tab)</span></a>`,
      ].filter(Boolean);
      return `
        <li class="code-card${p.placeholder ? ' is-placeholder' : ''}">
          <div class="code-labels">
            <span class="tag tag-strong">${p.contributionType}</span>
            <span class="tag">${p.status}</span>
          </div>
          <h3 class="heading-2">${p.title}</h3>
          <p>${p.summary}</p>
          ${p.designContribution ? `<p class="code-contribution"><span>My contribution</span>${p.designContribution}</p>` : ''}
          ${p.stack.length ? `<ul class="stack-list" aria-label="Technologies">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>` : ''}
          ${links.length ? `<div class="code-links">${links.join('')}</div>` : ''}
        </li>`;
    }).join('');
  }

  /* ---------- Case study page ---------- */

  function renderCaseStudy(target) {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const project = content.projects.find((p) => p.slug === slug);

    if (!project) {
      document.title = 'Project not found — Sameer Acharya';
      target.innerHTML = `
        <section class="container not-found">
          <p class="section-index">404</p>
          <h1 class="title-1">This case study doesn’t exist.</h1>
          <p class="section-intro">It may have been renamed or unpublished.</p>
          <a class="button button-brand" href="index.html#work">${icon('arrow-back')} Back to selected work</a>
        </section>`;
      return;
    }

    document.title = `${project.shortTitle} — Sameer Acharya`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', project.summary);

    const textSection = (title, body) => body ? `<section class="cs-section"><h2 class="heading-1">${title}</h2><p>${body}</p></section>` : '';
    const decisions = project.keyDecisions.length ? `
      <section class="cs-section">
        <h2 class="heading-1">Key decisions</h2>
        <ol class="decision-list">${project.keyDecisions.map((d) => `<li><h3 class="heading-3">${d.title}</h3><p>${d.body}</p></li>`).join('')}</ol>
      </section>` : '';
    const links = project.links.length ? `
      <section class="cs-section">
        <h2 class="heading-1">Links</h2>
        <div class="button-row">${project.links.map((l) => `<a class="button button-outline" href="${l.url}" ${externalAttrs}>${l.label} ${icon('outward')}<span class="visually-hidden">(opens in a new tab)</span></a>`).join('')}</div>
      </section>` : '';
    const related = content.projects.filter((p) => p.slug !== project.slug).slice(0, 2);

    target.innerHTML = `
      <article>
        <header class="container cs-header">
          <a class="back-link" href="index.html#work">${icon('arrow-back')} Selected work</a>
          ${project.placeholder ? `<p class="notice" role="note"><strong>Placeholder case study.</strong> This page shows the template. Its content is not real work yet.</p>` : ''}
          <p class="eyebrow">${project.projectType}</p>
          <h1 class="title-1">${project.title}</h1>
          <p class="hero-lede">${project.summary}</p>
          <dl class="cs-meta">
            <div><dt>Role</dt><dd>${project.role}</dd></div>
            <div><dt>Type</dt><dd>${project.projectType}</dd></div>
            ${project.year ? `<div><dt>Year</dt><dd>${project.year}</dd></div>` : ''}
            ${project.team ? `<div><dt>Collaborators</dt><dd>${project.team}</dd></div>` : ''}
          </dl>
        </header>
        <div class="container cs-cover">${renderArt(project.art, project.placeholder)}</div>
        <div class="container cs-body">
          ${textSection('Context', project.context)}
          ${textSection('Constraints and goals', project.constraints)}
          ${textSection('Approach', project.approach)}
          ${decisions}
          ${textSection('Solution', project.solution)}
          ${textSection('Outcome', project.outcome)}
          ${textSection('Learnings', project.learnings)}
          ${links}
        </div>
        ${related.length ? `
          <section class="section section-alt" aria-labelledby="related-title">
            <div class="container">
              <h2 id="related-title" class="title-2">More work</h2>
              <div class="work-grid work-grid-related">
                ${related.map((p) => `
                  <article class="project-card">
                    <a class="project-link" href="${caseStudyUrl(p.slug)}">
                      ${renderArt(p.art, p.placeholder)}
                      <div class="project-body">
                        <p class="project-type">${p.projectType}${p.placeholder ? ` ${placeholderTag}` : ''}</p>
                        <h3 class="project-title">${p.title}</h3>
                        <span class="project-cta">Read case study ${icon('arrow-forward')}</span>
                      </div>
                    </a>
                  </article>`).join('')}
              </div>
            </div>
          </section>` : ''}
        <section class="section contact">
          <div class="container contact-inner">
            <h2 class="title-2">Want to talk about this project?</h2>
            <a class="button button-brand" href="index.html#contact">Get in touch ${icon('arrow-forward')}</a>
          </div>
        </section>
      </article>`;
  }

  /* ---------- Navigation ---------- */

  function initMobileNav() {
    const button = document.querySelector('.menu-button');
    const nav = document.getElementById('site-nav');
    if (!button || !nav) return;
    const label = button.querySelector('.menu-button-label');
    const iconUse = button.querySelector('use');

    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      label.textContent = open ? 'Close' : 'Menu';
      iconUse.setAttribute('href', open ? '#i-close' : '#i-menu');
    }

    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        button.focus();
      }
    });
  }

  // Marks the nav link for the section currently in view (home page only).
  function initActiveSection() {
    const links = [...document.querySelectorAll('.nav-link[href^="#"]')];
    const sections = links.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => {
          if (l.getAttribute('href') === `#${entry.target.id}`) l.setAttribute('aria-current', 'location');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- Showcase ---------- */

  /*
   * Auto-advances the strip by moving scrollLeft (not a CSS transform), so touch
   * swipe, trackpad and keyboard scrolling keep working natively. The item list
   * is cloned once for a seamless loop; clones are inert and aria-hidden.
   */
  function initShowcase() {
    const viewport = document.querySelector('.showcase-viewport');
    const track = viewport && viewport.querySelector('.showcase-track');
    const toggle = document.querySelector('.showcase-toggle');
    if (!viewport || !track || !track.children.length) return;

    const SPEED_PX_PER_SECOND = 32;
    const RESUME_DELAY_MS = 2000;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const originals = [...track.children];
    originals.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      clone.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
      track.appendChild(clone);
    });

    let loopWidth = 0;
    let position = 0;
    let lastFrame = 0;
    let frameId = 0;
    let userPaused = false;
    let hovering = false;
    let focused = false;
    let touchHold = false;
    let inView = false;
    let resumeTimer = 0;

    function measure() {
      loopWidth = track.children[originals.length].offsetLeft - track.children[0].offsetLeft;
    }

    const shouldRun = () => !reducedMotion.matches && !userPaused && !hovering && !focused && !touchHold && inView;

    function step(time) {
      const elapsed = lastFrame ? Math.min(time - lastFrame, 64) : 0;
      lastFrame = time;
      // If the visitor scrolled the strip, continue from where they left it.
      if (Math.abs(viewport.scrollLeft - position) > 2) position = viewport.scrollLeft;
      position += (SPEED_PX_PER_SECOND * elapsed) / 1000;
      if (loopWidth && position >= loopWidth) position -= loopWidth;
      viewport.scrollLeft = position;
      frameId = requestAnimationFrame(step);
    }

    function update() {
      const run = shouldRun();
      if (run && !frameId) {
        position = viewport.scrollLeft;
        lastFrame = 0;
        frameId = requestAnimationFrame(step);
      } else if (!run && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
      if (toggle) {
        toggle.hidden = reducedMotion.matches;
        toggle.querySelector('span').textContent = userPaused ? 'Play motion' : 'Pause motion';
        toggle.querySelector('use').setAttribute('href', userPaused ? '#i-play' : '#i-pause');
      }
      viewport.classList.toggle('is-static', reducedMotion.matches);
    }

    // Manual scrolling past the originals wraps back so the loop never ends.
    viewport.addEventListener('scroll', () => {
      if (!frameId && loopWidth && viewport.scrollLeft >= loopWidth) viewport.scrollLeft -= loopWidth;
    }, { passive: true });

    viewport.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; update(); } });
    viewport.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovering = false; update(); } });
    viewport.addEventListener('focusin', () => { focused = true; update(); });
    viewport.addEventListener('focusout', (e) => { if (!viewport.contains(e.relatedTarget)) { focused = false; update(); } });
    viewport.addEventListener('touchstart', () => { clearTimeout(resumeTimer); touchHold = true; update(); }, { passive: true });
    viewport.addEventListener('touchend', () => {
      resumeTimer = setTimeout(() => { touchHold = false; update(); }, RESUME_DELAY_MS);
    }, { passive: true });

    if (toggle) toggle.addEventListener('click', () => { userPaused = !userPaused; update(); });
    reducedMotion.addEventListener('change', update);
    window.addEventListener('resize', measure);

    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }).observe(viewport);

    measure();
    update();
  }

  /* ---------- Boot ---------- */

  injectIconSprite();
  renderSiteLinks();

  const renderers = {
    projects: renderProjects,
    process: renderProcess,
    capabilities: renderCapabilities,
    showcase: renderShowcase,
    code: renderCodeProjects,
    'case-study': renderCaseStudy,
  };
  document.querySelectorAll('[data-render]').forEach((el) => {
    const render = renderers[el.dataset.render];
    if (render) render(el);
  });

  initMobileNav();
  initActiveSection();
  initShowcase();
})();
