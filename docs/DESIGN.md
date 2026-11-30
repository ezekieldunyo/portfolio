# Design

## What the site has to do

1. In **5 seconds**, a recruiter knows who Ezekiel is, what he builds and that he's looking for a junior role.
2. In **60 seconds**, they've seen his strongest projects **as large screenshots**, and can open a live site, the code or a case study in one click.
3. Ezekiel wants it to feel like an **Awwwards-level** site: a confident, distinctive look with real craft, not a template.

## Hard requirements

- **Image-led.** Projects are shown mainly through the screenshots in `public/projects/`, large and sharp. Every project gets at least one big desktop image on the homepage, and its case study page shows all its screenshots (desktop and mobile).
- Show screenshots with care: consistent framing (for example a simple browser or phone frame, or clean rounded crops), never stretched, never blurry. Use the `@2x` sizes for sharp screens and `srcset` for smaller ones.
- A **gallery or lightbox** on case study pages so screenshots can be viewed full size. It must work with the keyboard (arrow keys, Escape) and on touch.
- Homepage sections, in this order unless the chosen design argues otherwise: intro, projects, about, contact. Contact is always reachable from the header.
- One page per project case study, using the material in `CONTENT.md`: what it does, how it works, the hardest problem and how he solved it, the security work, then links.
- Dark mode is optional. If included, it must be designed for, not just inverted.

## Avoid

- The **metro map / subway line** concept from the first draft. Ezekiel rejected it.
- The look of a generic AI-generated page:
  - a cream background with a serif and a rust or orange accent
  - a near-black background with a single neon green accent
  - rows of identical rounded cards with soft grey shadows
  - ALL-CAPS tracked-out labels above every heading
  - numbered markers (01 / 02 / 03) on things that aren't steps
  - one coloured or italic word in the headline
  - fade-and-slide-up on every section
  - purple gradients
  - emoji icons
- Text over busy screenshots.
- Slogans and buzzwords ("passionate", "crafting digital experiences", "pixel-perfect").
- Fake browser chrome with made-up URLs. If you frame a screenshot in a browser, use the project's real address.

## Motion

- **One memorable moment** is better than effects everywhere. Good candidates: an intro reveal on the homepage, or screenshots that move or scale smoothly as you scroll past them.
- Hover and focus states on project links should show clearly what will happen.
- Everything must still work, and look finished, with `prefers-reduced-motion: reduce`.
- Keep the site fast: no animation library heavier than it needs to be, and no motion that blocks reading.

## Process for choosing the direction (do this first)

1. Look at portfolio winners on Awwwards (https://www.awwwards.com/websites/portfolio/) and ask Ezekiel which 2–3 sites he likes, and what exactly he likes about each one (type, layout, motion, colour). Record them under **References** below.
2. Propose **2 or 3 clearly different directions**. For each one, give:
   - a name and a one-sentence idea
   - colours (4–6 hex values) and typefaces (Google Fonts)
   - a quick mockup of the homepage's first screen, desktop and mobile, using a real screenshot from `public/projects/`
3. Ezekiel picks one, or mixes them. Record the choice under **Chosen direction** below.
4. Only then start building (see `PLAN.md`).

## References

Ezekiel's instruction (29 November 2026): take inspiration from **all** the shortlisted portfolios on the Awwwards portfolio list, but **keep the site clean, not messy**. The goal is to impress recruiters. Claude looked at each site's first screen; this is what we're taking from each, and what we're leaving behind.

| Site | Take | Leave |
|---|---|---|
| [Patrick Tischendorf](https://www.patricktischendorf.de) | Real project screenshots stacked and scaling into view as the first thing you see. The work *is* the hero. | Dark grey everywhere, slow intro before the content |
| [Andrei Zagainov](https://andreizagainov.com) | A row of plain facts under the intro (where he is, what he does, "open to full-time roles"). Exactly what a recruiter scans for. | Busy AI-generated background image |
| [Amos Cimpean](https://amoscimpean.com) | One calm, large sentence; a thin footer strip with "Open for new enquiries" and local time | Decorative 3D logo |
| [Tuba Ozkan](https://tubaozkan.com/) | Who she is, top left; where she works, top right; a contact button always visible | Rotating 3D grid you have to figure out |
| [Vandana Rajesh](https://vandanar.design/) | Huge, confident type that fills the width; a visible motion on/off switch | Ink effect that hides the words |
| [Diego Gomes](https://diegogomes.nl/) | Name as giant display type | HUD details, floating icons, too much at once |
| [RMOON](https://rmoon.me) | "Available" status near the name; clear two-button choice | Centred-everything layout |
| [Two26 Studio](https://two26.studio/) | One strong colour used with conviction | Illustrations and playful tone (wrong for a job search) |
| [Maya Khalil](https://mayakhalil.com), [Piven Ilya](https://pivenilya.com/), [Richárd Puszta](https://prichard.hu/) | (Nothing; these show what to avoid) | Full-screen effects, preloaders and logo intros that make a recruiter wait |

**Rules this gives us:** no preloader; the name, the role and "looking for a junior role" are readable in the first second; a real screenshot is on the first screen; one motion moment only; one bold element per screen and everything else quiet.

## Chosen direction

**A. The Stack**, chosen by Ezekiel on 29 November 2026. Mockup: `mockups/a-the-stack.html` (first screen, desktop and mobile).

**Idea:** the projects are the hero. Real screenshots sit in a stack beside Ezekiel's name, with a row of plain facts a recruiter scans for.

**Colours**

| Name | Hex | Use |
|---|---|---|
| Paper | `#EDEFF2` | Page background (cool light grey) |
| White | `#FFFFFF` | Screenshot frames |
| Ink | `#16181D` | Text, dark buttons |
| Slate | `#5B6270` | Secondary text |
| Line | `#D3D7DE` | Hairlines, frame borders |
| Cobalt | `#2F4DE0` | The only accent: main button, status dot, focus outline, links |

**Type** (Google Fonts)
- **Bricolage Grotesque** 500/700: name, headings. Tight letter-spacing (−0.03em) on the big name.
- **Hanken Grotesk** 400/500/600: body text, navigation, buttons.

**Homepage**
- Header: "Ezekiel Dunyo" on the left; Projects, About and a dark **Contact** pill on the right. On phones only the Contact pill stays.
- First screen, two columns (5/12 text, 7/12 screenshots): the name in large type, the short intro line, a fact row (Based in: Accra, Ghana / Builds with: PHP, Laravel, React / Status: Looking for a junior developer role), then the buttons "See my projects" (cobalt) and "Email me" (outlined). On the right, three screenshots (Lace & Line, AI Tutor, SecurePush report) slightly rotated in a stack, in simple browser frames showing each site's real address, with a one-line caption for the front one. On phones: text first, then the stack.
- Then Projects, About and Contact, in that order, in the same quiet style: white screenshot frames on the grey paper, one cobalt accent.

**Case study pages:** same header. Title, one line, Live site and Code buttons, a facts row (stack, hosting) like the homepage's, then all screenshots in browser or phone frames with a keyboard-friendly lightbox, then the case study sections, then previous and next project.

**The one motion moment:** as you scroll down from the first screen, the stacked screenshots spread out and become the large images of the project list. With `prefers-reduced-motion: reduce` the stack and the list simply appear in place, with no movement.
