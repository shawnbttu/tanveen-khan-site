import './styles/main.css';
import './styles/animations.css';

import { initParticles } from './js/particles.js';
import { initRevealAnimations } from './js/animations.js';

const THEME_KEY = 'tanveen-theme';

const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function updateThemeToggleIcon(themeToggle, isLight) {
  if (!themeToggle) {
    return;
  }

  themeToggle.dataset.theme = isLight ? 'light' : 'dark';
}

function initPageLoadPosition() {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
}

function initTheme() {
  const themeToggle = qs('[data-theme-toggle]');
  const savedTheme = window.localStorage.getItem(THEME_KEY);
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (systemPrefersLight ? 'light' : 'dark');

  if (initialTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }

  updateThemeToggleIcon(themeToggle, initialTheme === 'light');

  themeToggle?.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      window.localStorage.setItem(THEME_KEY, 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      window.localStorage.setItem(THEME_KEY, 'light');
    }

    updateThemeToggleIcon(themeToggle, !isLight);
  });
}

function initScrollProgress() {
  const progressBar = qs('#scroll-progress');

  const onScroll = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    const clamped = Math.max(0, Math.min(100, percent));

    progressBar.style.width = `${clamped}%`;
    progressBar.setAttribute('aria-valuenow', `${Math.round(clamped)}`);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function initCursor() {
  const dot = qs('.cursor-dot');
  const ring = qs('.cursor-ring');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (!finePointer || !dot || !ring) {
    dot?.remove();
    ring?.remove();
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const moveCursor = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  };

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    window.requestAnimationFrame(animateRing);
  };

  document.addEventListener('mousemove', moveCursor);
  animateRing();

  qsa('a, button, input, textarea').forEach((element) => {
    element.addEventListener('mouseenter', () => document.body.classList.add('cursor-hovering'));
    element.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hovering'));
  });
}

function setMenuState(isOpen) {
  document.body.classList.toggle('nav-open', isOpen);
  qs('[data-menu-toggle]')?.setAttribute('aria-expanded', String(isOpen));
}

function initMenu() {
  const menuToggle = qs('[data-menu-toggle]');
  const navLinks = qsa('[data-nav-link]');

  menuToggle?.addEventListener('click', () => {
    const isOpen = document.body.classList.contains('nav-open');
    setMenuState(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });
}

function activateNavLink(id) {
  qsa('[data-nav-link]').forEach((link) => {
    const target = link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('is-active', target === id);
  });
}

function initScrollSpy() {
  const sectionIds = ['about', 'projects', 'experience', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      const activeEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (activeEntry?.target?.id) {
        activateNavLink(activeEntry.target.id);
      }
    },
    {
      rootMargin: '-40% 0px -45% 0px',
      threshold: [0.2, 0.4, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));

  qsa('[data-nav-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href')?.replace('#', '');
      if (id) {
        activateNavLink(id);
      }
    });
  });
}

function initProjectFilters() {
  const buttons = qsa('[data-filter]');
  const cards = qsa('.project-feature');

  if (!buttons.length || !cards.length) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      buttons.forEach((item) => item.classList.toggle('is-active', item === button));

      cards.forEach((card) => {
        if (card.dataset.tags === 'all') {
          card.hidden = false;
          return;
        }

        const tags = (card.dataset.tags || '').split(/\s+/);
        card.hidden = filter !== 'all' && !tags.includes(filter);
      });
    });
  });
}

function initLogoFallbacks() {
  qsa('.company-logo').forEach((logo) => {
    const fallback = logo.nextElementSibling;
    const showFallback = () => {
      logo.hidden = true;
      if (fallback) {
        fallback.hidden = false;
      }
    };

    logo.addEventListener('error', showFallback);

    if (logo.complete && logo.naturalWidth === 0) {
      showFallback();
    }
  });
}

function validateEmailField(input) {
  const value = input.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  input.classList.remove('is-valid', 'is-invalid');

  if (!value) {
    return false;
  }

  input.classList.add(isValid ? 'is-valid' : 'is-invalid');
  return isValid;
}

function buildMailtoUrl(formData) {
  const subject = encodeURIComponent(formData.get('subject') || 'Website inquiry');
  const bodyLines = [
    `Name: ${formData.get('name') || ''}`,
    `Email: ${formData.get('email') || ''}`,
    '',
    `${formData.get('message') || ''}`,
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));

  return `mailto:tanveen.newaz@gmail.com?subject=${subject}&body=${body}`;
}

function initContactForm() {
  const form = qs('[data-contact-form]');
  const status = qs('[data-form-status]');
  const success = qs('[data-form-success]');
  const submitButton = qs('.submit-button', form);
  const emailInput = qs('input[name="email"]', form);
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;

  emailInput?.addEventListener('blur', () => validateEmailField(emailInput));

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const emailIsValid = emailInput ? validateEmailField(emailInput) : true;

    if (!form.reportValidity() || !emailIsValid) {
      status.textContent = 'Please check the form fields and try again.';
      status.dataset.state = 'error';
      return;
    }

    status.textContent = '';
    status.dataset.state = '';

    if (!formspreeId) {
      window.location.href = buildMailtoUrl(formData);
      status.textContent = 'Opening your email client...';
      status.dataset.state = 'info';
      return;
    }

    submitButton.disabled = true;
    form.dataset.loading = 'true';

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Formspree request failed');
      }

      form.hidden = true;
      success.hidden = false;
    } catch (error) {
      status.textContent =
        'Something went wrong. Try emailing me directly at tanveen.newaz@gmail.com.';
      status.dataset.state = 'error';
    } finally {
      submitButton.disabled = false;
      delete form.dataset.loading;
    }
  });
}

function initApp() {
  initPageLoadPosition();
  initTheme();
  initScrollProgress();
  initCursor();
  initMenu();
  initScrollSpy();
  initProjectFilters();
  initLogoFallbacks();
  initContactForm();
  initRevealAnimations();
  initParticles();
}

initApp();
