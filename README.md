# Divya Baskaran — Portfolio

A premium, animated personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, GSAP, and Three.js.

## Stack

- **React 18 + Vite** — component architecture, fast dev server
- **Tailwind CSS** — design tokens for color, type, spacing (see `tailwind.config.js`)
- **Framer Motion** — scroll reveals, hero entrance choreography, page transitions
- **GSAP + ScrollTrigger** — scroll-linked parallax on the hero background
- **Three.js** — ambient particle field in the hero section
- **Lucide Icons** — iconography throughout

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is output to `dist/`. Deploy that folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

## Project structure

```
src/
  components/     UI sections (Hero, About, Skills, Projects, Contact, ...)
  data/content.js Single source of truth for all copy and resume-derived data
  hooks/useTheme.js  Dark/light theme context (persisted to localStorage)
  index.css       Design tokens, glassmorphism utilities, base styles
  App.jsx         Assembles the page from section components
public/
  Divya_Baskaran_Resume.pdf   Linked from the Resume download buttons
  favicon.svg
  robots.txt
```

## Editing content

All resume-derived text (bio, skills, experience, projects, testimonials, blog
teasers) lives in `src/data/content.js`. Update that file to change copy
without touching component markup.

## Customizing the theme

Color palette, typography, and animation tokens are defined in
`tailwind.config.js` under `theme.extend`. The palette follows the brief:
primary `#2563EB`, secondary `#7C3AED`, accent `#06B6D4`, dark `#0F172A`,
light `#F8FAFC`.

## Notes

- The contact form is a static front-end demo (no backend wired up) — it
  shows a confirmation state on submit and points visitors to email for a
  real response. Wire it to a service like Formspree, EmailJS, or a small
  serverless function to make it live.
- `prefers-reduced-motion` is respected — animations are disabled or
  simplified for users who request it.
- Replace the Open Graph/Twitter image path (`/og-image.png`) and canonical
  URLs in `index.html` once the site has a real domain.
