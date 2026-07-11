const STORE_LINKS = {
  beaconsStorefront: "#replace-with-beacons-storefront-url",
  beaconsProduct: "#replace-with-beacons-product-url",
  shopifyCollection: "#replace-with-shopify-collection-url",
  shopifyProduct: "#replace-with-shopify-product-url",
};

document.documentElement.classList.add("js");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const loader = document.querySelector(".loader");
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const year = document.querySelector("#year");

window.addEventListener("load", () =>
  setTimeout(() => loader?.classList.add("is-hidden"), 450),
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

if (!prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.14 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  window.addEventListener(
    "scroll",
    () => {
      document.querySelectorAll(".parallax").forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.style.transform = `translateY(${rect.top * -0.025}px)`;
      });
    },
    { passive: true },
  );
} else {
  document
    .querySelectorAll(".reveal")
    .forEach((el) => el.classList.add("is-visible"));
}

document.querySelectorAll("[data-store-link]").forEach((link) => {
  const key = link.getAttribute("data-store-link");
  if (STORE_LINKS[key]) link.setAttribute("href", STORE_LINKS[key]);
});

document
  .querySelectorAll("a[href$='.html'], a[href='./'], a[href='index.html']")
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      if (
        prefersReducedMotion ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      event.preventDefault();
      document.querySelector(".page-transition")?.classList.add("is-active");
      setTimeout(() => {
        window.location.href = href;
      }, 260);
    });
  });
