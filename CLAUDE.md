# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install --legacy-peer-deps   # Install dependencies (--legacy-peer-deps required because the locked @tailwindcss/vite only declares support up to vite@7)
npm run dev                      # Start dev server at http://localhost:5173
npm run build                    # Type-check + build to dist/
npm run lint                     # ESLint
npm run preview                  # Preview production build locally
```

After any change, run `npm run build` to verify TypeScript and Vite build both pass before committing.

## Deployment

Pushes to `main` auto-deploy via `.github/workflows/deploy.yml` to GitHub Pages.
Live site: **https://www.ramukamath.com** (custom domain via Namecheap DNS → GitHub Pages).
The `public/CNAME` file must contain `www.ramukamath.com` for the custom domain to work.

**CV PDF:** never edit `public/RamuKamath-CV.pdf` by hand. When a push to `main` changes `resume.json`, `.github/workflows/generate-cv.yml` rebuilds the PDF with `scripts/generate-pdf.mjs`, commits it to `main`, and triggers a redeploy. Pull `main` afterwards to pick up that commit.

CI only runs the build: there are no tests, and lint is not checked.

## Architecture

**Stack:** Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (via `@tailwindcss/vite` plugin, no `tailwind.config.js`) + React Router v7.

**Routing:** `HashRouter` is used (not `BrowserRouter`) so client-side routes work on GitHub Pages without server config. Routes: `/` (Home), `/blog` (BlogList), `/blog/:slug` (BlogPost), `/talks/loadx` (Talk, without header and footer).

**Base path:** `vite.config.ts` sets `base: '/'` because the site is served from the custom domain root. Reference static assets in `public/` as `/filename` (e.g. `/ramu.webp`), without a `/ramu-portfolio/` prefix.

**Scrolling to sections:** the router owns the URL hash, so `href="#work"` would be read as a route. Use `SectionLink` (`section="work"`) instead; `ScrollManager` does the scrolling and resets each newly opened page to the top.

**Styling:** plain CSS classes in `src/index.css`, on top of Tailwind v4's reset. Element defaults are in `@layer base` and classes in `@layer components`, so Tailwind utilities still override them. One breakpoint, 820px. Code block rules are unlayered because the syntax highlighter sets inline styles.

**Design language:** plain white page, solid shapes, crisp edges, big rounded corners. No shadows, gradients or glass. Colours are the variables at the top of `index.css`: `--ink` (text, rules, buttons), `--sun` (the one accent, yellow), `--mist` (light grey blocks), `--grey` (secondary text). Copy is short, plain sentences.

**Typography:** SN Pro, a rounded sans, for everything. Self-hosted through `@fontsource-variable/sn-pro`, imported in `src/main.tsx`.

**Home page sections (in order):** Hero → Services → Experience (`#work`) → Testimonials (`#colleagues`) → StartTalk (`#talk`) → BlogSection (`#writing`, latest 3 posts) → Certifications → Contact (`#contact`). The footer continues Contact's yellow block on the home page and stands alone elsewhere.

**Unused components:** `About`, `Skills`, `Companies`, `TechStack`, `TechBadge` and `TechIcon` are left over from the previous design and not rendered on any page, so changing them (or `src/data/skills.ts`) has no visible effect.

**Static assets** live in `public/`: `ramu.webp` (hero portrait, background removed), `maarten.png`, `diena.png`, `shanker.png`, `cv-photo.png` (used only in the CV PDF), `RamuKamath-CV.pdf` (generated), `favicon.svg`, `CNAME`. No longer shown on the site: `photo.jpg`, `abnamro.png`, `fedex.png`, `nnip.png`.

**Blog:** Each post is a TypeScript file in `src/data/posts/` that exports a `BlogPost` object with a markdown `content` string. `BlogPost.tsx` renders it with `react-markdown`, GitHub-flavoured markdown and syntax-highlighted code blocks. To add a post:
1. Create `src/data/posts/<name>.ts`, escaping backticks and `${` inside the content template literal.
   Set `shortTitle` if the title is too long for the home page list.
2. Import it in `src/data/blog.ts` and add it to `blogPosts`.
3. Add a matching `blogs/<name>.md`, the copy used for publishing on Medium.

**Presentation:** `StartTalk` asks for full screen and opens `/talks/loadx`, where `Talk` shows `public/talks/loadx.html` in a frame. The button must not load the slides as a new document, because that ends full screen. Don't edit `loadx.html` by hand: it is generated from the loadx slideshow with `node scripts/import-slideshow.mjs <loadx-click-through.html>`, which also leaves out the speaker's script. `loadx.webp` is a picture of slide 2.

## Keeping content in sync

Some content is stored twice and nothing syncs it automatically:

| Content | Website | Other copy |
|---|---|---|
| Work experience | `src/data/experience.ts` | `resume.json` (CV PDF) |
| Skills | `src/data/skills.ts` (not rendered) | `resume.json` (CV PDF) |
| Certifications | `src/data/certifications.ts` | `resume.json` (CV PDF) |
| Blog posts | `src/data/posts/*.ts` | `blogs/*.md` (Medium) |
