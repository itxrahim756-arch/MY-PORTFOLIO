import { profile } from './data/profile.js';
import { initChatbot } from './components/chatbot.js';

const ICONS = {
  code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  terminal: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`
};

function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  const saved = localStorage.getItem('portfolio-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (systemDark ? 'dark' : 'light'));

  toggleBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  function setOpen(open) {
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }

  btn.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  grid.innerHTML = profile.skillGroups
    .map(
      (group) => `
      <article class="card skill-card">
        <div class="skill-icon">${ICONS[group.icon] || ICONS.code}</div>
        <h3>${group.title}</h3>
        <p>${group.description}</p>
        <div class="tag-list">
          ${group.items.map((item) => `<span class="tag">${item}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
}

function renderCertificates() {
  const grid = document.getElementById('certificates-grid');
  if (!grid || !profile.certificates?.length) return;

  grid.innerHTML = profile.certificates
    .map(
      (cert) => `
      <article class="card skill-card">
        <div class="project-top">
          <span class="project-badge">Verified Certificate</span>
          <span class="placeholder-note">${cert.duration}</span>
        </div>
        <h3>${cert.title}</h3>
        <p>${cert.issuer}</p>
        <div class="tag-list">
          <span class="tag">ID: ${cert.credentialId}</span>
          <span class="tag">Saylani Welfare</span>
          <span class="tag">NUTECH</span>
        </div>
      </article>
    `
    )
    .join('');
}

function renderProjects(filter = 'All') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const items =
    filter === 'All'
      ? profile.projects
      : profile.projects.filter((project) => project.category === filter);

  grid.innerHTML = items
    .map(
      (project) => `
      <article class="card project-card">
        <div class="project-top">
          <span class="project-badge">${project.category}</span>
          ${project.placeholder ? '<span class="placeholder-note">Editable starter</span>' : ''}
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tag-list">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
        ${
          project.demoUrl || project.repoUrl
            ? `<div class="project-footer">
                ${project.demoUrl ? `<a href="${project.demoUrl}">Live Preview →</a>` : ''}
                ${
                  project.repoUrl
                    ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Source Code</a>`
                    : ''
                }
              </div>`
            : ''
        }
      </article>
    `
    )
    .join('');
}

function initProjectFilters() {
  const bar = document.getElementById('project-filters');
  if (!bar) return;

  const categories = ['All', ...new Set(profile.projects.map((p) => p.category))];
  bar.innerHTML = categories
    .map(
      (cat, idx) =>
        `<button type="button" class="filter-btn ${idx === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>`
    )
    .join('');

  bar.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter') || 'All');
    });
  });
}

function renderAskAiPrompts() {
  const wrap = document.getElementById('inline-ai-prompts');
  if (!wrap) return;

  wrap.innerHTML = profile.quickPrompts
    .map(
      (prompt) =>
        `<button type="button" class="chip" data-ask="${prompt.replace(/"/g, '&quot;')}">${prompt}</button>`
    )
    .join('');

  wrap.querySelectorAll('[data-ask]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.openPortfolioChat?.(btn.getAttribute('data-ask'));
    });
  });

  document.getElementById('hero-ask-ai')?.addEventListener('click', () => {
    window.openPortfolioChat?.();
  });
  document.getElementById('banner-ask-ai')?.addEventListener('click', () => {
    window.openPortfolioChat?.();
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.className = 'form-status error';
      status.textContent = 'Please fill in your name, email, and message.';
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      status.className = 'form-status error';
      status.textContent = 'Please enter a valid email address.';
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    status.className = 'form-status success';
    status.textContent = 'Opening your email app with your message ready to send.';
    form.reset();
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-drawer a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  renderSkills();
  renderCertificates();
  renderProjects('All');
  initProjectFilters();
  renderAskAiPrompts();
  initContactForm();
  initScrollSpy();
  initFooterYear();
  initChatbot();
});
