import { site, about, experience, education, skills } from '../data/site'
import ResponsiveImage from '../components/ResponsiveImage'
import { skillIcons, logoColour } from '../data/skillIcons'
import { aboutHighlights, aboutLinks } from '../data/aboutHighlights'
import ExternalLink from '../components/ExternalLink'

// The About text sits on the Paper page background, so logo colours are checked against Paper.
const PAPER = '#EDEFF2'

// One regular expression that finds any of the highlight words or linked names,
// e.g. /(IPMC|cyber security|...|Bro Code)/.
// The brackets "capture" the match, so text.split() keeps the matched words in its result.
const highlightPattern = new RegExp(`(${[...Object.keys(aboutHighlights), ...Object.keys(aboutLinks)].join('|')})`)

// A small icon shown right after a highlighted word, sized to the text (1em).
// The word itself is written next to it, so the icon is decorative (aria-hidden).
function InlineIcon({ icon }) {
  const Outline = icon.outline
  if (Outline) {
    return <Outline aria-hidden="true" className="ml-1 inline size-[1em] align-[-0.125em] text-ink" strokeWidth={2} />
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 inline size-[0.9em] align-[-0.1em]" fill={logoColour(icon.brand.hex, PAPER)}>
      <path d={icon.brand.path} />
    </svg>
  )
}

// Turns the About paragraphs into React elements. The first appearance of each highlight
// word becomes bold with its icon, and the first appearance of each linked name becomes a
// link to that person's YouTube channel. `seen` remembers words already handled in earlier
// paragraphs, so each one is only highlighted or linked once on the whole page.
function highlightAbout(paragraphs) {
  const seen = new Set()
  return paragraphs.map((text) =>
    text.split(highlightPattern).map((part, i) => {
      const icon = aboutHighlights[part]
      const link = aboutLinks[part]
      if ((!icon && !link) || seen.has(part)) return part
      seen.add(part)
      if (link) {
        return (
          <ExternalLink key={i} href={link} className="font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt">
            {part}
          </ExternalLink>
        )
      }
      return (
        <strong key={i} className="font-semibold whitespace-nowrap text-ink">
          {part}
          <InlineIcon icon={icon} />
        </strong>
      )
    }),
  )
}

const aboutParagraphs = highlightAbout(about)

// A small heading used for Experience, Education and Skills.
function SubHeading({ id, children }) {
  return (
    <h3 id={id} className="font-display text-xl font-bold tracking-tight">
      {children}
    </h3>
  )
}

// The logo (or outline icon) for one skill, drawn straight onto the card with no tile
// behind it, so it sits on the same background as the rest of the card.
// The skill's name is always written under it, so the picture is decorative (aria-hidden).
function SkillIcon({ name }) {
  const icon = skillIcons[name]
  const Outline = icon?.outline
  return (
    <span aria-hidden="true" className="grid size-12 place-items-center">
      {icon?.brand && (
        <svg viewBox="0 0 24 24" className="size-7" fill={logoColour(icon.brand.hex)}>
          <path d={icon.brand.path} />
        </svg>
      )}
      {Outline && <Outline className="size-7 text-ink" strokeWidth={1.75} />}
    </span>
  )
}

// Photo, the approved About text, then experience, education and skills.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="render-when-near border-t border-line pt-20 pb-10">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 id="about-title" className="font-display text-section font-bold">About</h2>
          <ResponsiveImage
            src={site.photo}
            alt="Ezekiel Dunyo in a beige shirt, outdoors"
            sizes="(min-width: 1024px) 360px, 70vw"
            className="mt-8 aspect-[27/31] w-full max-w-[360px] rounded-xl border border-line object-cover"
          />
        </div>

        <div className="lg:col-span-8 lg:pt-3">
          {/* The story is in Slate so the bold Ink highlight words stand out against it. */}
          <div className="max-w-[62ch] space-y-5 text-lead text-slate">
            {aboutParagraphs.map((paragraph, i) => (
              <p key={about[i]}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-2">
            <section aria-labelledby="experience-title">
              <SubHeading id="experience-title">Experience</SubHeading>
              <ul className="mt-4 space-y-5">
                {experience.map((job) => (
                  <li key={job.role}>
                    <p className="font-semibold">{job.role}, {job.organisation}</p>
                    <p className="text-sm text-slate">{job.dates}</p>
                    <p className="mt-1">{job.detail}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="education-title">
              <SubHeading id="education-title">Education</SubHeading>
              <ul className="mt-4 space-y-5">
                {education.map((course) => (
                  <li key={course.title}>
                    <p className="font-semibold">{course.title}</p>
                    <p className="text-sm text-slate">{[course.place, course.dates].filter(Boolean).join(', ')}</p>
                    {course.detail && <p className="mt-1">{course.detail}</p>}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* Skills sit under the photo and the text, across the whole width of the page.
          One white card per group: one column on phones, two on tablets, three on desktops.
          On desktops the middle column sits a little lower, so the cards look loosely stacked. */}
      <section aria-labelledby="skills-title" className="mt-16">
        <SubHeading id="skills-title">Skills</SubHeading>
        <div className="mt-5 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <div
              key={skill.group}
              className={`rounded-xl border border-line bg-white px-5 pt-4 pb-5 ${i % 3 === 1 ? 'lg:mt-8' : ''}`}
            >
              <h4 className="text-sm font-semibold text-slate">{skill.group}</h4>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
                {skill.items.map((item) => (
                  <li key={item} className="flex w-[5.5rem] flex-col items-center gap-2 text-center">
                    <SkillIcon name={item} />
                    <span className="text-xs leading-snug text-ink">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </section>
  )
}
