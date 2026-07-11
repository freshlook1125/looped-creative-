// Looped Creative Studio interactions
// This file intentionally stays small so the static site is easy to edit later.

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const navDropdowns = document.querySelectorAll('.nav-dropdown');
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
const projectForm = document.querySelector('#project-form');
const formStatus = document.querySelector('#form-status');

const closeDropdown = (dropdown) => {
  dropdown.classList.remove('is-open');
  dropdown.querySelector('.dropdown-toggle')?.setAttribute('aria-expanded', 'false');
};

const closeAllDropdowns = () => {
  navDropdowns.forEach(closeDropdown);
};

const openDropdown = (dropdown) => {
  closeAllDropdowns();
  dropdown.classList.add('is-open');
  dropdown.querySelector('.dropdown-toggle')?.setAttribute('aria-expanded', 'true');
};

// Mobile menu toggle for small screens.
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    document.body.classList.toggle('nav-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');

    if (!isOpen) {
      closeAllDropdowns();
    }
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation');
      closeAllDropdowns();
    });
  });
}

// Brand Worlds dropdown works on desktop hover, desktop click, and mobile tap.
navDropdowns.forEach((dropdown) => {
  dropdown.addEventListener('mouseenter', () => {
    openDropdown(dropdown);
  });

  dropdown.addEventListener('mouseleave', () => {
    closeDropdown(dropdown);
  });
});

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const dropdown = toggle.closest('.nav-dropdown');

    if (!dropdown) {
      return;
    }

    if (dropdown.classList.contains('is-open')) {
      closeDropdown(dropdown);
    } else {
      openDropdown(dropdown);
    }
  });
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.nav-dropdown')) {
    return;
  }

  closeAllDropdowns();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAllDropdowns();
  }
});

// Front-end-only form success state. Replace this with real form handling later.
if (projectForm && formStatus) {
  projectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Thank you — your project note is ready to connect to a real inbox next.';
    projectForm.reset();
  });
}

// Subtle homepage reveal animation. Respects reduced motion and does not affect navigation behavior.
const revealItems = document.querySelectorAll('.reveal-on-scroll');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (revealItems.length && prefersReducedMotion) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else if (revealItems.length && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
