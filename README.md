# Looped Creative Studio Website

A brand-new single-page static website for Looped Creative Studio, built with plain HTML, CSS, and JavaScript.

## What is included

- `index.html` — complete single-page site structure
- `styles.css` — responsive creative studio styling and brand palette variables
- `script.js` — mobile navigation and front-end-only form success message
- `README.md` — project notes and editing guidance

## Sections

1. Hero
2. Services
3. Brand Worlds
4. Featured Work / Portfolio
5. About
6. Contact / Start a Project
7. Footer

## How to preview locally

Open `index.html` directly in a browser, or run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing notes

- Update the main copy and section content in `index.html`.
- Change colors, typography, spacing, and layout values in the `:root` block at the top of `styles.css`.
- Connect the contact form to a backend, CRM, or email service by replacing the front-end-only submit handler in `script.js`.
- Replace placeholder portfolio and brand-world links as projects launch.

## Design direction

The site uses a premium but approachable creative studio style with black, ivory, soft gold, and muted neutral accents. It is responsive across desktop, tablet, and mobile without a framework.
