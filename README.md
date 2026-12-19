# JSite 2.0.0 — jyrai.com

Interactive portfolio. Vue 3 + JavaScript, pre-rendered to static HTML with vite-ssg. No backend.

*Disclaimer:* To anyone concerned of my use of Claude Code, yes there is the use of AI tooling in here. Although I have
written many lines of code by hand throughout my education and professional career, I find myself now generally starting code templates now, fixing produced AI code, and ensuring that performance in order to keep up with the speed of programming today. I still continue to study programming and function within machine learning, as well as building and finetuning models.
## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # static output in dist/ (one HTML file per route, plus 404.html)
npm run preview   # serve dist/ locally
```

Requires Node 20.19+ (Vite 8).

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/` | All site text and data (`site.js`, `projects.js`, `experience.js`). Edit content here, not in components. |
| `src/pages/` | `HomePage` (one scrolling experience), `CaseStudy` (`/work/:slug`), `NotFound` |
| `src/components/` | `OrbitCanvas` (hero animation), `OrbitDock` (floating nav), `CommandPalette` (Ctrl/Cmd+K), `ProjectCard` |
| `src/directives/reveal.js` | `v-reveal` scroll-in animation |
| `src/styles/` | Design tokens (colors, type, spacing) and base styles |
| `public/_headers` | Security headers (CSP, HSTS, etc.) for Cloudflare Pages / Netlify |
| `public/_redirects` | 301s from the old WordPress URLs |
