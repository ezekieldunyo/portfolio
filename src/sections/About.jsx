import { site, about, experience, education, skills } from '../data/site'
import ResponsiveImage from '../components/ResponsiveImage'

// A small heading used for Experience, Education and Skills.
function SubHeading({ id, children }) {
  return (
    <h3 id={id} className="font-display text-xl font-bold tracking-tight">
      {children}
    </h3>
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
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {skills.map((skill) => (
                <div key={skill.group} className="grid gap-1 py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="text-slate">{skill.group}</dt>
                  <dd className="font-medium">{skill.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  )
}
