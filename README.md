# Suhjee Park — Portfolio

A single-page, scroll-driven portfolio site: a split "Pen vs. Sword" cover,
then ten sections (About Me, Academics, Varsity, Activities, Projects,
Volunteers, Research & Publications, Certification, Honors, Contact).

Built with React + Vite + Tailwind CSS v4 + Framer Motion, per the design
spec in `../CLAUDE.md`.

## Run it locally

```bash
npm install   # first time only
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Where to edit content

Almost everything lives in **`src/data/content.js`** — one file with all the
real text (bio, academics, activities, projects, honors, etc.) as plain
JS objects/arrays. Edit text there; you shouldn't need to touch the
component files for routine updates.

Two things still need filling in (marked `EDIT:` in `content.js`):
- `contact.email` / `contact.linkedin`. Each link stays hidden while it is empty.

## Project structure

- `src/data/content.js` — all real content.
- `src/components/Section.jsx` — themed section wrapper: title on the left,
  content on the right.
- `src/components/ListSection.jsx` — reusable "dated entries + text + link"
  layout, used by Activities, Projects, Volunteers, Research, and Certification.
- `src/components/CoverDrawings.jsx` — the pen and épée on the cover.
- `src/components/GuardMark.jsx` — the yellow marker beside the active menu item.
- `src/components/Cover.jsx`, `AboutMe.jsx`, `Academics.jsx`, `Varsity.jsx`,
  `Honors.jsx`, `Contact.jsx` — one-off layouts for sections with a different shape.
- `src/components/Nav.jsx` — sticky nav; color and active link follow
  whichever section is centered in the viewport (via `IntersectionObserver`
  in `App.jsx`).
- `src/index.css` — color tokens (`mun`/`mu`/`guard`), fonts, and the
  cover's hover-widen split (`--split`, shared with the nav bar).

## Adding photos

Drop images in `public/` (e.g. `public/fencing.jpg`) and reference them as
`/fencing.jpg` in a component — Vite serves everything in `public/` as-is.

## Building for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Deploying for free

**Vercel** or **Netlify** are the easiest for a Vite app (both auto-detect
the build command `npm run build` and output dir `dist`) — connect your
GitHub repo and it deploys on every push, no config needed.

GitHub Pages works too but needs the `base` option set in `vite.config.js`
to your repo name, plus a GitHub Action to build and publish `dist/` — ask
if you want this wired up.
