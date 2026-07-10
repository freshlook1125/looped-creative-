# Looped Creative Studio Website

A static website for Looped Creative Studio, built with plain HTML, CSS, and JavaScript.

## What is included

- `index.html` — main single-page site structure with the home sections and Brand Worlds cards
- `black-ink.html` — first dedicated Brand World page for Black Ink Publishing
- `styles.css` — responsive creative studio styling, Brand Worlds dropdown styles, and Black Ink page styling
- `script.js` — mobile navigation, Brand Worlds dropdown behavior, and front-end-only form success message
- `README.md` — project notes and editing guidance

## Sections

1. Hero
2. Services
3. Brand Worlds
4. Featured Work / Portfolio
5. About
6. Contact / Start a Project
7. Footer

## Brand Worlds navigation

The primary navigation now includes a Brand Worlds dropdown with these entries:

- Black Ink — links to `black-ink.html`
- Velvet Wreckage — currently returns visitors to the Brand Worlds section on the homepage
- Broken Memoirs — currently returns visitors to the Brand Worlds section on the homepage
- Looped Boutique — currently returns visitors to the Brand Worlds section on the homepage
- Jasmine Whispers — currently returns visitors to the Brand Worlds section on the homepage

Only the Black Ink page has been created so far. Do not add the remaining Brand World pages until they are ready to launch.

## How to preview locally

Open `index.html` directly in a browser, or run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing notes

- Update the main copy and section content in `index.html`.
- Update Black Ink page copy and publishing details in `black-ink.html`.
- Change colors, typography, spacing, and layout values in the `:root` block at the top of `styles.css`.
- Connect the contact form to a backend, CRM, or email service by replacing the front-end-only submit handler in `script.js`.
- Keep future Brand World links pointed to the homepage section until each dedicated page exists.

## Design direction

The main site uses a premium but approachable creative studio style with black, ivory, soft gold, and muted neutral accents. The Black Ink page uses a warmer cream / ivory backdrop, black ink-inspired editorial typography, subtle gold vein accents, and a publishing-house / book-collection layout.
