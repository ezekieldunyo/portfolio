import { Link, useParams } from 'react-router'
import { projects, findProject } from '../data/projects'
import { caseStudies } from '../data/caseStudies'
import { projectMeta, notFoundMeta } from '../data/pageMeta'
import usePageMeta from '../hooks/usePageMeta'
import Gallery from '../components/Gallery'
import RichText from '../components/RichText'
import ExternalLink from '../components/ExternalLink'
import NotFound from './NotFound'

// One section of the write-up: a heading, then paragraphs and lists (see src/data/caseStudies.js).
function StorySection({ section }) {
  return (
    <section className="border-t border-line py-10 lg:grid lg:grid-cols-12 lg:gap-12">
      <h2 className="font-display text-2xl font-bold tracking-tight lg:col-span-4">{section.title}</h2>
      <div className="mt-4 max-w-[64ch] space-y-4 text-[1.075rem] leading-relaxed lg:col-span-8 lg:mt-0">
        {section.blocks.map((block, i) => {
          if (typeof block === 'string') return <p key={i}><RichText text={block} /></p>
          const List = block.ordered ? 'ol' : 'ul'
          return (
            <List key={i} className={`space-y-2 pl-6 marker:text-slate ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
              {block.list.map((item) => (
                <li key={item} className="pl-1"><RichText text={item} /></li>
              ))}
            </List>
          )
        })}
      </div>
    </section>
  )
}

// Live site and Code buttons, used at the top and bottom of the page.
function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3">
      <ExternalLink href={project.live} className="rounded-full bg-cobalt px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink">
        Visit the live site
      </ExternalLink>
      <ExternalLink href={project.code} className="rounded-full border-[1.5px] border-ink px-6 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-white">
        Read the code on GitHub
      </ExternalLink>
    </div>
  )
}

// The one layout every project page uses, filled with that project's data.
export default function CaseStudy() {
  const { slug } = useParams() // the part of the address after /projects/
  const project = findProject(slug)
  usePageMeta(project ? projectMeta(project) : notFoundMeta)
  if (!project) return <NotFound />

  const story = caseStudies[project.slug]

  // Previous and next project, wrapping around at the ends.
  const position = projects.indexOf(project)
  const previous = projects[(position - 1 + projects.length) % projects.length]
  const next = projects[(position + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
      <header className="grid gap-8 pt-10 pb-12 lg:grid-cols-12 lg:gap-12 lg:pt-16">
        <div className="lg:col-span-8">
          <Link to="/#projects" className="font-medium text-slate underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-cobalt">
            All projects
          </Link>
          <h1 className="mt-6 font-display text-hero font-bold">{project.name}</h1>
          <p className="mt-5 max-w-[46ch] text-lead">{project.oneLine}</p>
          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
        </div>

        <dl className="space-y-4 self-end border-t border-line pt-5 lg:col-span-4">
          <div>
            <dt className="text-sm text-slate">Built with</dt>
            <dd className="font-semibold">{project.stack.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate">Hosted on</dt>
            <dd className="font-semibold">{project.hosting}</dd>
          </div>
          {project.internship && (
            <div>
              <dt className="text-sm text-slate">Built during</dt>
              <dd className="font-semibold">My CodeAlpha internship</dd>
            </div>
          )}
        </dl>
      </header>

      <section aria-label="Screenshots">
        <Gallery project={project} />
        <p className="mt-5 text-sm text-slate">
          Select a screenshot to see it full size.{project.privacyNote && ` ${project.privacyNote}`}
        </p>
      </section>

      <div className="mt-20">
        <section className="border-t border-line py-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <h2 className="font-display text-2xl font-bold tracking-tight lg:col-span-4">What it does</h2>
          <ul className="mt-4 max-w-[64ch] list-disc space-y-2 pl-6 text-[1.075rem] leading-relaxed marker:text-slate lg:col-span-8 lg:mt-0">
            {story.features.map((feature) => (
              <li key={feature} className="pl-1"><RichText text={feature} /></li>
            ))}
          </ul>
        </section>

        {story.sections.map((section) => (
          <StorySection key={section.title} section={section} />
        ))}

        <section className="border-t border-line py-10 lg:grid lg:grid-cols-12 lg:gap-12">
          <h2 className="font-display text-2xl font-bold tracking-tight lg:col-span-4">See it for yourself</h2>
          <div className="mt-4 lg:col-span-8 lg:mt-0">
            <ProjectLinks project={project} />
          </div>
        </section>
      </div>

      <nav aria-label="More projects" className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          { label: 'Previous project', project: previous },
          { label: 'Next project', project: next },
        ].map((link, i) => (
          <Link
            key={link.label}
            to={`/projects/${link.project.slug}`}
            className={`group rounded-xl border border-line bg-white px-6 py-6 transition-colors hover:border-ink ${i === 1 ? 'sm:text-right' : ''}`}
          >
            <span className="block text-sm text-slate">{link.label}</span>
            <span className="mt-1 block font-display text-2xl font-bold tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-cobalt">
              {link.project.name}
            </span>
          </Link>
        ))}
      </nav>
    </article>
  )
}
