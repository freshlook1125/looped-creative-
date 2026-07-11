const loader = document.querySelector(".loader");
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const glow = document.querySelector(".cursor-glow");
const year = document.querySelector("#year");
window.addEventListener("load", () =>
  setTimeout(() => loader?.classList.add("is-hidden"), 700),
);
if (year) year.textContent = new Date().getFullYear();
window.addEventListener(
  "scroll",
  () => header?.classList.toggle("is-scrolled", window.scrollY > 24),
  { passive: true },
);
navToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", Boolean(open));
  navToggle.setAttribute("aria-expanded", String(Boolean(open)));
});
nav?.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }),
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
window.addEventListener(
  "pointermove",
  (event) => {
    if (glow) {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }
    document.querySelectorAll(".magnetic:hover").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(event.clientX - r.left - r.width / 2) * 0.12}px,${(event.clientY - r.top - r.height / 2) * 0.18}px)`;
    });
  },
  { passive: true },
);
document.querySelectorAll(".magnetic").forEach((el) =>
  el.addEventListener("pointerleave", () => {
    el.style.transform = "translate(0,0)";
  }),
);
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateY(-4px)`;
  });
  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});
