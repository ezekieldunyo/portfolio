import { site, about, experience, education, skills } from '../data/site'
import ResponsiveImage from '../components/ResponsiveImage'
import { skillIcons, logoColour } from '../data/skillIcons'

// A small heading used for Experience, Education and Skills.
function SubHeading({ id, children }) {
  return (
    <h3 id={id} className="font-display text-xl font-bold tracking-tight">
      {children}
    </h3>
  )
}

// How far each skill card steps to the right (written out in full so Tailwind finds the classes).
const stepClasses = ['sm:ml-0', 'sm:ml-6', 'sm:ml-12']

// The logo (or outline icon) for one skill, on a soft square tile.
// The skill's name is always written under it, so the picture is decorative (aria-hidden).
function SkillIcon({ name }) {
  const icon = skillIcons[name]
  const Outline = icon?.outline
  return (
    <span aria-hidden="true" className="grid size-12 place-items-center rounded-lg bg-white/[0.06]">
      {icon?.brand && (
        <svg viewBox="0 0 24 24" className="size-7" fill={logoColour(icon.brand.hex)}>
          <path d={icon.brand.path} />
        </svg>
      )}
      {Outline && <Outline className="size-7 text-white/85" strokeWidth={1.75} />}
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
          <div className="max-w-[62ch] space-y-5 text-lead">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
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

          <section aria-labelledby="skills-title" className="mt-14">
            <SubHeading id="skills-title">Skills</SubHeading>
            {/* One dark card per group. From tablet width up, the cards step to the right
                (0, 1.5rem, 3rem, then again), like a loose stack of cards. */}
            <div className="mt-5 space-y-3">
              {skills.map((skill, i) => (
                <div
                  key={skill.group}
                  className={`w-fit rounded-xl bg-ink px-5 pt-4 pb-5 text-white ${stepClasses[i % stepClasses.length]}`}
                >
                  <h4 className="text-sm font-semibold text-white/80">{skill.group}</h4>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
                    {skill.items.map((item) => (
                      <li key={item} className="flex w-[5.5rem] flex-col items-center gap-2 text-center">
                        <SkillIcon name={item} />
                        <span className="text-xs leading-snug text-white/75">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
