// Looped Creative Studio interactions
// This file intentionally stays small so the static site is easy to edit later.

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
const projectForm = document.querySelector('#project-form');
const formStatus = document.querySelector('#form-status');

// Mobile menu toggle for small screens.
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    document.body.classList.toggle('nav-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
      document.querySelectorAll('.nav-dropdown.is-open').forEach((dropdown) => {
        dropdown.classList.remove('is-open');
        dropdown.querySelector('.dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      });
    });
  });
}

// Brand Worlds dropdown works with click/tap while CSS preserves desktop hover behavior.
dropdownToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const dropdown = toggle.closest('.nav-dropdown');
    const isOpen = dropdown?.classList.toggle('is-open') ?? false;
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.nav-dropdown')) {
    return;
  }

  document.querySelectorAll('.nav-dropdown.is-open').forEach((dropdown) => {
    dropdown.classList.remove('is-open');
    dropdown.querySelector('.dropdown-toggle')?.setAttribute('aria-expanded', 'false');
  });
});

// Front-end-only form success state. Replace this with real form handling later.
if (projectForm && formStatus) {
  projectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Thank you — your project note is ready to connect to a real inbox next.';
    projectForm.reset();
  });
}
