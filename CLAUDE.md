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

CI only runs the build: there are no tests, and lint is not checked. `npm run lint` currently reports two known errors in `Hero.tsx`.

## Architecture

**Stack:** Vite 8 + React 19 + TypeScript + Tailwind CSS v4 (via `@tailwindcss/vite` plugin, no `tailwind.config.js`) + React Router v7.

**Routing:** `HashRouter` is used (not `BrowserRouter`) so client-side routes work on GitHub Pages without server config. Routes: `/` (Home), `/blog` (BlogList), `/blog/:slug` (BlogPost).

**Base path:** `vite.config.ts` sets `base: '/'` because the site is served from the custom domain root. Reference static assets in `public/` as `/filename` (e.g. `/photo.jpg`), without a `/ramu-portfolio/` prefix.

**Styling:** Tailwind v4 imported via `@import "tailwindcss"` in `src/index.css`. Custom animations (`fadeInUp`, `wordIn`, `orbFloat1/2/3`, `marquee`) and utility classes (`.noise`, `.glass`, `.btn-glow`, `.gradient-text`, `.animate-marquee`, `.word-animate`) are defined in `src/index.css`.

**Typography:** Fraunces (Google Fonts serif) for `h1–h5`, Inter for body — loaded via `index.html`.

**Brand colour:** `#d97757` (rust/orange) is the accent throughout. Darker variant `#c2622a` used for hover/gradient ends.

**Home page sections (in order):** Hero → TechStack (inside Hero bottom) → Companies (marquee) → Testimonials → Experience → BlogSection (latest 3 posts).

**Unused components:** `About`, `Skills`, `Certifications`, `Contact`, `TechStack` and `TechBadge` are not rendered on any page, so changing them (or `src/data/skills.ts` and `src/data/certifications.ts`) has no visible effect. The `#about` nav link scrolls to the Hero section.

**Key components:**
- `Hero.tsx` — split-screen layout; left content + right photo; tech pills and Download CV/Contact buttons pinned to the bottom inside the section.
- `TechIcon.tsx` — inline SVG icon map for tech pills (Databricks, Azure, AWS, Terraform, Kubernetes, Airflow, Unity Catalog, Python). The SVG paths are copied into the file; the `simple-icons` package is not imported.
- `Experience.tsx` — beige cards (`#eae5dc`), collapsible bullet points toggled by a dark button.
- `Testimonials.tsx` — collapses long quotes (>300 chars) with Read more/Show less toggle.
- `Companies.tsx` — CSS marquee scrolling left; logos duplicated for seamless loop.

**Static assets** live in `public/`: `photo.jpg`, `maarten.png`, `diena.png`, `shanker.png`, `abnamro.png`, `fedex.png`, `nnip.png`, `cv-photo.png` (used only in the CV PDF), `RamuKamath-CV.pdf` (generated), `favicon.svg`, `CNAME`.

**Blog:** Each post is a TypeScript file in `src/data/posts/` that exports a `BlogPost` object with a markdown `content` string. `BlogPost.tsx` renders it with `react-markdown`, GitHub-flavoured markdown and syntax-highlighted code blocks. To add a post:
1. Create `src/data/posts/<name>.ts`, escaping backticks and `${` inside the content template literal.
2. Import it in `src/data/blog.ts` and add it to `blogPosts`.
3. Add a matching `blogs/<name>.md`, the copy used for publishing on Medium.

## Keeping content in sync

Some content is stored twice and nothing syncs it automatically:

| Content | Website | Other copy |
|---|---|---|
| Work experience | `src/data/experience.ts` | `resume.json` (CV PDF) |
| Skills | `src/data/skills.ts` (not rendered) | `resume.json` (CV PDF) |
| Certifications | `src/data/certifications.ts` (not rendered) | `resume.json` (CV PDF) |
| Blog posts | `src/data/posts/*.ts` | `blogs/*.md` (Medium) |
