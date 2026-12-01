# Ezekiel Dunyo – Developer Portfolio

A personal portfolio website for **Ezekiel Dunyo**, a full-stack developer in Accra, Ghana, looking for a **junior software developer / full-stack role**. Its readers are recruiters and engineering managers who decide in under 60 seconds whether to look closer.

Read these before doing anything:

| File | What it holds |
|---|---|
| `docs/CONTENT.md` | Every fact, link and piece of copy the site may use. **The only source of truth for content.** |
| `docs/DESIGN.md` | Design goals, rules, things to avoid, and the direction once Ezekiel has chosen it. |
| `docs/ASSETS.md` | Every screenshot and image in `public/`, what it shows, and known problems. |
| `docs/PLAN.md` | The build order, with a checklist. Tick items off as you finish them. |

## Rules that always apply

1. **Never invent anything about Ezekiel or his projects.** No made-up numbers (users, visitors, performance gains, percentages), testimonials, clients, awards, job titles or skills. If something isn't in `docs/CONTENT.md`, ask Ezekiel instead of writing it. Follow the "Do not claim" list in `docs/CONTENT.md`.
2. **Ezekiel must be able to explain every line of code and every sentence of copy in an interview.** Prefer plain, readable code over clever code. When you use a technique he may not know (an animation library, a React pattern), add a short comment saying what it does and why, and mention it in your reply.
3. **Ask before choosing a design direction.** Follow the process in `docs/DESIGN.md`: propose 2–3 distinct directions with a quick visual for each, let Ezekiel pick, record his choice in `docs/DESIGN.md`, then build. Do not reuse the "metro map" idea from the first draft; Ezekiel rejected it.
4. **Images first.** Ezekiel wants the projects shown with large, high-quality screenshots. Use the files in `public/projects/`. Never hot-link images from the live project sites.
5. **QuickFit Studio stays mostly private until after 18 December 2026** (Ezekiel's final-year project defence). Show only what `docs/CONTENT.md` allows: one screenshot with a "Coming soon" badge (Ezekiel's decision, 1 December 2026), but no other screenshots, no repository link, no code.
6. **Use the frontend design skill or plugin** when designing or styling pages.

## Tech stack

Use tools Ezekiel already knows, so he can maintain and explain the site:

- **React + Vite** (JavaScript, not TypeScript, unless Ezekiel asks)
- **React Router** for the homepage and one page per project case study
- **Tailwind CSS** for styling
- Animation: CSS first. Add **Motion** (formerly Framer Motion) only if a chosen design needs it, and explain each animation in a comment.
- No backend and no database. The contact section uses `mailto:` and links.
- Deploy target: **Vercel** (free), from Ezekiel's GitHub.

## Quality bar (check before saying a task is done)

- Works and looks intentional at **360px, 768px, 1280px and 1920px** wide, with no sideways scrolling.
- Lighthouse on the production build: **Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+**.
- Images use `loading="lazy"` (except the first visible one), explicit `width` and `height`, and descriptive `alt` text.
- Visible keyboard focus on every link and button. Respect `prefers-reduced-motion`.
- Each page has its own `<title>`, meta description and Open Graph image.
- Every external link works (check them) and opens the right live site or repository.
- `npm run build` succeeds with no warnings.

## Working with Ezekiel

- He reviews and commits the work himself. Don't push to GitHub or deploy unless he asks.
- Small commits with clear messages, one feature at a time.
- When you finish a step, say what changed and what he should look at, in plain words.
- Uncertain about content? Ask. Uncertain about code style? Keep it simple.
