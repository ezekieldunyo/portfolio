# Ezekiel Dunyo – portfolio

React + Vite + Tailwind CSS + React Router. No backend. Deploys to Vercel.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs everything (first time only) |
| `npm run dev` | Runs the site at http://localhost:5173 while you work |
| `npm run build` | Makes the finished site in `dist/` (what Vercel publishes) |
| `npm run preview` | Serves `dist/` locally, to check the finished build |
| `npm run share-images` | Remakes the link-preview pictures in `public/og/` and the phone icon. Run it after changing a project's name, one line or cover screenshot, then commit the PNGs |

`dev` and `build` first run `scripts/make-image-sizes.mjs`, which makes smaller copies of the screenshots in `public/sizes/` (not committed). After `build`, `scripts/make-page-html.mjs` writes one HTML file per page with its own title, description and share tags.

## Where things are

| To change… | Edit |
|---|---|
| Name, email, links, About, experience, education, skills | `src/data/site.js` |
| Projects: one line, links, stack, screenshots | `src/data/projects.js` |
| Case study text | `src/data/caseStudies.js` |
| Colours, fonts, the scroll motion | `src/index.css` |
| Homepage sections | `src/sections/` |
| Case study page layout | `src/pages/CaseStudy.jsx` |

All facts must match `docs/CONTENT.md`.

## Deploying on Vercel

Import the GitHub repository in Vercel. It detects Vite: build command `npm run build`, output folder `dist`. Nothing else to set. `vercel.json` makes project addresses like `/projects/securepush` work.
