(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const NOTES = {
    interface: ['Field note 06', 'The interface is part of the model', ['An AI system is experienced through timing, labels, corrections and exits. The model may generate the answer, but the interface decides whether that answer feels inspectable or absolute.', 'Good product work makes uncertainty legible. It offers a next move when the system is wrong, and it never makes a person negotiate with a machine for permission to leave.']],
    handoff: ['Field note 05', 'Build the handoff before the happy path', ['The most important voice-agent interaction may be the moment it stops talking. A strong handoff preserves context, explains what happens next and does not punish the caller for needing a person.', 'Designing that moment first changes the rest of the system. Confidence thresholds become concrete, edge cases become visible, and success stops meaning “the bot completed the call.”']],
    'small-data': ['Field note 04', 'Small data can still make a good product', ['A narrow question with honest feedback can be more useful than a broad model trained on everything available. Small data forces the team to name the decision, the cost of error and the people affected.', 'The goal is not to make the dataset sound large. It is to make the loop between evidence and action short enough to learn from.']],
    social: ['Field note 03', 'Software has a social surface', ['Every workflow redistributes attention, authority and responsibility. A dashboard does more than display a number: it decides who has to explain it and who is allowed to act.', 'That is why implementation details and team behavior cannot be designed separately. The product enters an existing conversation, whether the roadmap acknowledges it or not.']]
  };

  const routeMap = {
    '/': 'home',
    '/work': 'work',
    '/portfolio': 'work',
    '/apps': 'apps',
    '/app': 'apps',
    '/practice': 'practice',
    '/architecture': 'architecture',
    '/stack': 'architecture',
    '/about': 'about',
    '/contact': 'contact',
    '/contacts': 'contact',
    '/build': 'build',
    '/faq': 'faq'
  };
  let currentPage = 'home';

  function pageFromLocation() {
    const match = location.pathname.match(/^\/case\/([^/]+)\/?$/);
    if (match) return { page: 'case', project: match[1] };
    return { page: routeMap[location.pathname.replace(/\/+$/, '') || '/'] || 'home' };
  }

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: .08, rootMargin: '0px 0px -4% 0px' });

  function revealVisible(root = document) {
    $$('.reveal', root).forEach(el => revealObserver.observe(el));
  }

  function closeMenu() {
    document.body.classList.remove('is-menu-open');
    $('.site-nav')?.classList.remove('is-open');
    $('.menu-toggle')?.setAttribute('aria-expanded', 'false');
  }

  function showPage(page, options = {}) {
    if (!$(`[data-page="${page}"]`)) page = 'home';
    currentPage = page;
    $$('.page').forEach(section => {
      const active = section.dataset.page === page;
      section.hidden = !active;
      section.classList.toggle('is-active', active);
    });
    $$('.site-nav [data-route]').forEach(link => {
      if (link.dataset.route === page) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    closeMenu();
    if (page === 'case') {
      const target = $('#case-study');
      if (target) target.innerHTML = caseMarkup(options.project);
    }
    const active = $(`[data-page="${page}"]`);
    if (active) revealVisible(active);
    if (!options.keepScroll) scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
  }

  $('.menu-toggle')?.addEventListener('click', () => {
    const nav = $('.site-nav');
    if (!nav) return;
    const open = !nav.classList.contains('is-open');
    if (open && $('#site-header')) $('#site-header').style.transform = '';
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('is-menu-open', open);
    $('.menu-toggle')?.setAttribute('aria-expanded', String(open));
  });

  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('is-menu-open')) {
      closeMenu();
      $('.menu-toggle')?.focus();
    }
  });

  $('#case-back')?.addEventListener('click', () => location.assign('/work'));
  addEventListener('popstate', () => {
    const route = pageFromLocation();
    showPage(route.page, { project: route.project, fromPop: true, instant: true });
  });

  $$('[data-note]').forEach(button => button.addEventListener('click', () => {
    const item = Object.hasOwn(NOTES, button.dataset.note) ? NOTES[button.dataset.note] : null;
    if (!item || !$('#note-dialog')) return;
    const [label, title, paragraphs] = item;
    const body = $('#note-body');
    if (body) {
      body.replaceChildren();
      const eyebrow = Object.assign(document.createElement('p'), { className: 'eyebrow', textContent: label });
      const heading = Object.assign(document.createElement('h2'), { textContent: title });
      body.append(eyebrow, heading, ...paragraphs.map(p => Object.assign(document.createElement('p'), { textContent: p })));
    }
    $('#note-dialog').showModal();
  }));
  $('#note-close')?.addEventListener('click', () => $('#note-dialog')?.close());
  $('#note-dialog')?.addEventListener('click', event => {
    if (event.target === $('#note-dialog')) $('#note-dialog').close();
  });

  $('#contact-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"], button');
    const status = $('#form-status');
    if (button) button.disabled = true;
    if (status) status.textContent = 'Sending…';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.id) {
        throw new Error(payload.error || 'Could not save your message. Please try again.');
      }
      form.reset();
      if (status) status.textContent = 'Your message was received.';
    } catch (error) {
      if (status) status.textContent = error.message || 'Could not save your message. Please try again.';
    } finally {
      if (button) button.disabled = false;
    }
  });

  let lastY = 0;
  addEventListener('scroll', () => {
    if (document.body.classList.contains('is-menu-open')) return;
    const y = scrollY;
    const header = $('#site-header');
    if (header) header.style.transform = y > lastY && y > 130 ? 'translateY(-100%)' : '';
    lastY = y;
  }, { passive: true });

  configureStudio(PROJECTS);
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  const initial = pageFromLocation();
  showPage(initial.page, { project: initial.project, instant: true });
  if (document.documentElement.classList.contains('is-booting')) startConstruction(PROJECTS, showPage, initial);
  else $('#builder')?.remove();
  revealVisible();
})();
