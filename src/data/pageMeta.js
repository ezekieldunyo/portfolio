// Title and description for every page, in one place.
// Used by the pages themselves (usePageMeta) and by scripts/make-page-html.mjs,
// which writes them into the built HTML for search engines and link previews.
import { site } from './site.js'
import { projects } from './projects.js'

export const homeMeta = {
  path: '/',
  title: `${site.name} – Full-stack developer in Accra`,
  description: `${site.intro} Looking for a junior software developer or full-stack role.`,
  image: '/og/home.png',
}

export const notFoundMeta = {
  title: `Page not found – ${site.name}`,
  description: "This page doesn't exist.",
}

export function projectMeta(project) {
  return {
    path: `/projects/${project.slug}`,
    title: `${project.name} – case study – ${site.name}`,
    description: project.oneLine,
    image: `/og/${project.slug}.png`,
  }
}

export const allPageMeta = [homeMeta, ...projects.map(projectMeta)]
