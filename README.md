# Mursaleen Khan — Portfolio

A React 18 + Vite + Tailwind CSS v4 portfolio site, built from `src/data/*.json` so it stays easy to
update without touching component code.

## Stack

- React 18 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first tokens in `src/index.css`)
- react-router-dom v7-style client routing
- framer-motion for animation
- react-icons (Tabler set)
- react-type-animation for the rotating hero role
- react-helmet-async for per-page meta tags

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build to dist/
npm run preview    # preview the production build locally
```

## Editing content

All personal content lives in `src/data/`:

- `profile.json` — name, roles, tagline, stats, education, focus areas, languages
- `projects.json` — every project, including the full write-up shown on `/projects/:slug`
- `skills.json` — skill categories and proficiency levels
- `certifications.json` — certification groups shown in the hover-expand gallery
- `experience.json` — timeline entries on `/experience`
- `socials.json` — social/contact icon links in the hero and footer

Swap `src/assets/avatar.jpg` for a new headshot (square, tightly cropped) and `public/resume.pdf`
for an updated resume — no code changes needed for either.

## Routes

| Route | Contents |
|---|---|
| `/` | Hero, stats, about, skills, certifications, featured projects, closing CTA |
| `/experience` | Career/internship timeline |
| `/projects` | Full filterable project grid |
| `/projects/:slug` | Project deep-dive |
| `/resume` | Embedded + downloadable resume |
| `/contact` | Contact form + info |
| `*` | 404 |

## Deploying

`npm run build` outputs a static site to `dist/` — deploy it to Vercel, Netlify, GitHub Pages, or
any static host.
