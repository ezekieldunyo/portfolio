# Build plan

Work through these in order. Tick each box when it's done and Ezekiel has seen it. Don't start a step until the one before it is ticked.

## 1. Agree the design
- [x] Ezekiel's Awwwards references recorded in `DESIGN.md`
- [x] 2–3 directions proposed with first-screen mockups (desktop and mobile)
- [x] Ezekiel's choice recorded under "Chosen direction" in `DESIGN.md`
- [x] Open questions at the bottom of `CONTENT.md` answered

## 2. Set up the project
- [x] React + Vite + Tailwind CSS + React Router, with `npm run dev` and `npm run build` working
- [x] Design tokens (colours, fonts, spacing) set in the Tailwind config from the chosen direction
- [x] Image pipeline: smaller `srcset` sizes generated from `public/projects/` at build time or with a script
- [x] Shared layout: header with name and navigation (Projects, About, Contact), footer with contact links

## 3. Homepage
- [x] Intro: name, the short intro line, "looking for a junior role", buttons to the projects and to contact
- [x] Projects: every project from `CONTENT.md` with a large screenshot, one line, stack, and links (case study, live site, code); QuickFit as "coming soon" with no image
- [x] About: photo, the About text, education, skills
- [x] Contact: email, GitHub, LinkedIn
- [x] The one motion moment from the chosen direction, with a reduced-motion version

## 4. Case study pages (one per project)
- [x] One reusable page layout that takes a project's data, so all five look consistent
- [x] Each page: title, one line, live and code buttons, facts (stack, hosting), all screenshots in a gallery with a keyboard-friendly lightbox, the case study sections from `CONTENT.md`, previous and next project links
- [x] Wavelink caption saying member details are blurred for privacy

## 5. Finish
- [x] Every page checked at 360, 768, 1280 and 1920 px
- [x] Keyboard-only walkthrough: every link, button and the lightbox
- [ ] Lighthouse scores meet `CLAUDE.md` — on this computer: Accessibility, Best Practices and SEO 100 on every page; Performance 88–93 (Lighthouse warns this CPU is slower than it expects). Re-check with PageSpeed Insights once it is live on Vercel.
- [x] Titles, meta descriptions, Open Graph images, favicon
- [x] All external links checked — all 11 project and GitHub links work; Ezekiel confirmed the LinkedIn link opens his profile when signed in (30 Nov 2026).
- [ ] Ezekiel reads every sentence and confirms he can explain it

## 6. Launch (Ezekiel does this, with help if he asks)
- [x] Push to a new GitHub repository — https://github.com/ezekieldunyo/portfolio (30 Nov 2026)
- [x] Deploy on Vercel — https://portfolio-ten-blond-mo200fviih.vercel.app (30 Nov 2026); all pages, share images and photo checked live
- [ ] Add the portfolio link to his CV, GitHub profile and LinkedIn

## After 18 December 2026
- [ ] Add QuickFit Studio: screenshots, case study, repository (once public); move it to the top as the flagship
