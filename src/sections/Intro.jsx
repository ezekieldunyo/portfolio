import { site } from '../data/site'
import { findProject, findImage, hostOf, heroStack, heroStackSizes } from '../data/projects'
import BrowserFrame from '../components/BrowserFrame'
import Screenshot from '../components/Screenshot'
import TiltCard from '../components/TiltCard'

// The class names place and animate the three screenshots (back to front); see src/index.css.
const stackClasses = ['stack-back', 'stack-middle', 'stack-front']

const facts = [
  { label: 'Based in', value: site.location },
  { label: 'Builds with', value: 'PHP, Laravel, React' },
]

// First screen: who Ezekiel is, what he builds, that he's looking for a role,
// and real screenshots of his work beside it.
export default function Intro() {
  const front = findProject('securepush')

  return (
    <section aria-labelledby="intro-title" className="grid items-center gap-12 pt-10 pb-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-16 lg:pt-6">
      <div className="lg:col-span-5">
        {/* The name is already in the header, so the big text says what he builds instead.
            Both lines are inside the <h1>, so search engines and screen readers still get his name. */}
        <h1 id="intro-title">
          <span className="block text-lead font-semibold text-slate">{site.greeting}</span>
          <span className="mt-4 block font-display text-[clamp(2.3rem,4.2vw,3.7rem)] leading-[1.02] font-bold tracking-[-0.025em]">
            {site.headline}
          </span>
        </h1>
        <p className="mt-6 text-lead">{site.role}</p>

        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-line pt-5 sm:flex sm:flex-wrap">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-slate">{fact.label}</dt>
              <dd className="font-semibold">{fact.value}</dd>
            </div>
          ))}
          <div className="col-span-2">
            <dt className="text-sm text-slate">Status</dt>
            <dd className="flex items-center gap-2 font-semibold">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-cobalt" />
              {site.status}
            </dd>
          </div>
        </dl>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-full bg-cobalt px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink">
            See my projects
          </a>
          <a href={`mailto:${site.email}`} className="rounded-full border-[1.5px] border-ink px-6 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-white">
            Email me
          </a>
        </div>
        {/* "download" tells the browser to save the PDF instead of opening it in place. */}
        <a href={site.resume} download className="mt-5 inline-block font-semibold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt">
          Download my resume <span className="font-normal text-slate">(PDF)</span>
        </a>
      </div>

      <figure className="lg:col-span-7">
        {/* The whole stack leans toward the mouse, and the three screenshots spread apart in depth
            (see TiltCard.jsx and ".stack.tilt" in index.css). */}
        <TiltCard className="stack" glare={false} role="group" aria-label="Screenshots of three projects">
          {heroStack.map((shot, i) => {
            const project = findProject(shot.slug)
            return (
              <BrowserFrame key={shot.slug} address={hostOf(project.live)} className={`stack-shot ${stackClasses[i]}`}>
                {/* All three are on the first screen, so they load straight away (the build also
                    preloads them). The back one is the biggest on phones, the front one on desktops,
                    so both get high priority. */}
                <Screenshot
                  image={findImage(project, shot.src)}
                  crop="16 / 10"
                  sizes={heroStackSizes}
                  priority={i !== 1}
                  eager={i === 1}
                />
              </BrowserFrame>
            )
          })}
        </TiltCard>
        <figcaption className="mt-5 text-sm text-slate lg:text-right">
          <span className="font-semibold text-ink">{front.name}</span> checks a project for security problems before it goes to GitHub.
        </figcaption>
      </figure>
    </section>
  )
}
