// Runs after `vite build`. Gives every page its own HTML file with the right <title>,
// description and share tags (Open Graph), because LinkedIn, WhatsApp, Slack and most
// search engine previews read the HTML without running our JavaScript.
//
//   dist/index.html                 → the homepage
//   dist/projects/securepush.html   → /projects/securepush (vercel.json "cleanUrls" serves it without ".html")
//
// Share images need a full address (https://...). On Vercel, the site's address is read from
// VERCEL_PROJECT_PRODUCTION_URL, which Vercel provides during the build. You can also set
// SITE_URL yourself, e.g. when you add a custom domain.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { allPageMeta } from '../src/data/pageMeta.js'
import { heroStack, heroStackSizes } from '../src/data/projects.js'

// The homepage's first-screen screenshots. A <link rel="preload"> in the HTML lets the
// browser start downloading them straight away, instead of waiting for React to draw the page.
const manifest = JSON.parse(await readFile(path.resolve(import.meta.dirname, '..', 'src', 'data', 'image-manifest.json'), 'utf8'))
const heroPreloads = heroStack.map(({ src }) => {
  const srcset = manifest[src].versions.map((v) => `${v.src} ${v.width}w`).join(', ')
  return `<link rel="preload" as="image" href="${src}" imagesrcset="${srcset}" imagesizes="${heroStackSizes}" fetchpriority="high" />`
})

const DIST = path.resolve(import.meta.dirname, '..', 'dist')
const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/$/, '')

// Characters like " and & must be escaped inside HTML attributes.
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const template = await readFile(path.join(DIST, 'index.html'), 'utf8')
if (!template.includes('<!-- page-meta')) throw new Error('index.html is missing the <!-- page-meta --> marker')

for (const page of allPageMeta) {
  const url = siteUrl + page.path
  const image = siteUrl + page.image
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Ezekiel Dunyo" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(siteUrl ? [`<meta property="og:url" content="${url}" />`, `<link rel="canonical" href="${url}" />`] : []),
  ].join('\n    ')

  // Image preloads go at the end of <head>, after the script and stylesheet,
  // so the JavaScript that draws the page starts downloading first.
  const preloads = page.path === '/' ? `  ${heroPreloads.join('\n    ')}\n  </head>` : '</head>'

  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escape(page.description)}"`)
    .replace(/<!-- page-meta[^>]*-->/, tags)
    .replace('</head>', preloads)

  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  await mkdir(path.dirname(path.join(DIST, file)), { recursive: true })
  await writeFile(path.join(DIST, file), html)
  console.log(`Page HTML: dist/${file}`)
}

// 404.html: Vercel shows this file, with a "404 Not Found" status, for any address that has
// no file. It loads the same React app, and React Router's "*" route draws our NotFound page.
// "noindex" asks search engines not to list it.
const notFoundHtml = template
  .replace(/<title>.*?<\/title>/, '<title>Page not found – Ezekiel Dunyo</title>')
  .replace(/<!-- page-meta[^>]*-->/, '<meta name="robots" content="noindex" />')
await writeFile(path.join(DIST, '404.html'), notFoundHtml)
console.log('Page HTML: dist/404.html')

// robots.txt tells search engines they may read every page; the sitemap lists the pages.
const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? [`Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n') + '\n'
await writeFile(path.join(DIST, 'robots.txt'), robots)
if (siteUrl) {
  const urls = allPageMeta.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`).join('\n')
  await writeFile(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
}
console.log(siteUrl ? `Share links use ${siteUrl}` : 'No SITE_URL yet: share images use relative paths (fine locally; Vercel fills it in).')
