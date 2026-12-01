import { Link } from 'react-router'
import { projects, quickFit, findImage, hostOf } from '../data/projects'
import BrowserFrame from '../components/BrowserFrame'
import Screenshot from '../components/Screenshot'
import ExternalLink from '../components/ExternalLink'
// Shared look for the small text links under each project.
const textLink = 'font-semibold underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt'

// One project: a big screenshot on the left, the facts and links on the right.
function ProjectRow({ project }) {
  const caseStudy = `/projects/${project.slug}`
  const cover = findImage(project, project.cover)

  return (
    <article aria-labelledby={`${project.slug}-title`} className="render-when-near grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
      <figure className="lg:col-span-8">
        {/* The screenshot also opens the case study. It's hidden from keyboard and screen readers
            (tabIndex -1, aria-hidden) because the "Read the case study" link already does the same job,
            so keyboard users don't have to pass the same link twice. */}
        <Link to={caseStudy} tabIndex={-1} aria-hidden="true" className="group block">
          <BrowserFrame address={hostOf(project.live)} className="grow-into-view transition-[translate,box-shadow] duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-30px_rgb(22_24_29/0.5)]">
            <Screenshot image={cover} sizes="(min-width: 1320px) 800px, (min-width: 1024px) 62vw, 92vw" />
          </BrowserFrame>
        </Link>
        {project.privacyNote && <figcaption className="mt-3 text-sm text-slate">{project.privacyNote}</figcaption>}
      </figure>

      <div className="lg:col-span-4 lg:pt-2">
        <h3 id={`${project.slug}-title`} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {project.name}
        </h3>
        <p className="mt-3 max-w-[42ch] text-lead">{project.oneLine}</p>
        {project.internship && <p className="mt-3 text-slate">Built during my CodeAlpha internship.</p>}

        <dl className="mt-6 space-y-3 border-t border-line pt-5">
          <div>
            <dt className="text-sm text-slate">Built with</dt>
            <dd className="font-medium">{project.stack.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate">Hosted on</dt>
            <dd className="font-medium">{project.hosting}</dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to={caseStudy} className="rounded-full bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-cobalt">
            Read the case study<span className="sr-only">: {project.name}</span>
          </Link>
          <ExternalLink href={project.live} className={textLink}>
            Live site<span className="sr-only">: {project.name}</span>
          </ExternalLink>
          <ExternalLink href={project.code} className={textLink}>
            Code<span className="sr-only">: {project.name}</span>
          </ExternalLink>
        </div>
      </div>
    </article>
  )
}

// QuickFit Studio is still in development until after 18 December 2026: one screenshot with a
// "Coming soon" badge, but no case study, live link or code yet (only what CONTENT.md allows).
function ComingSoon() {
  return (
    <article aria-labelledby="quickfit-title" className="render-when-near grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
      {/* "relative" lets the badge sit on top of the screenshot: "absolute" places it
          against this box, in the top-left corner (left-4 top-12 clears the browser bar). */}
      <figure className="relative lg:col-span-8">
        <BrowserFrame address="QuickFit Studio – in development">
          <Screenshot image={quickFit.cover} sizes="(min-width: 1320px) 800px, (min-width: 1024px) 62vw, 92vw" />
        </BrowserFrame>
        <p className="absolute top-12 left-4 inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-sm font-semibold text-white shadow-lg">
          <span aria-hidden="true" className="size-2 rounded-full bg-cobalt" />
          Coming soon
        </p>
        <figcaption className="mt-3 text-sm text-slate">Still in development. Names and numbers are demo data.</figcaption>
      </figure>

      <div className="lg:col-span-4 lg:pt-2">
        <h3 id="quickfit-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {quickFit.name}
        </h3>
        <p className="mt-3 max-w-[42ch] text-lead">{quickFit.oneLine}</p>
        <dl className="mt-6 space-y-3 border-t border-line pt-5">
          <div>
            <dt className="text-sm text-slate">Built with</dt>
            <dd className="font-medium">{quickFit.stack.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate">Four roles</dt>
            <dd className="font-medium first-letter:uppercase">{quickFit.roles.slice(0, -1).join(', ')} and {quickFit.roles.at(-1)}</dd>
          </div>
        </dl>
        <p className="mt-6 border-t border-line pt-5">{quickFit.highlight}</p>
        <p className="mt-4 text-slate">{quickFit.note}</p>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
        <h2 id="projects-title" className="font-display text-section font-bold">Projects</h2>
        <p className="max-w-[40ch] text-slate">Each one is live, with its code on GitHub. Open a case study to see how it works.</p>
      </div>
      {projects.map((project) => (
        <ProjectRow key={project.slug} project={project} />
      ))}
      <ComingSoon />
    </section>
  )
}
