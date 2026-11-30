// Makes the picture shown when someone shares a link to the site (on LinkedIn, WhatsApp,
// Slack and so on): one 1200×630 PNG per page, saved in public/og/. Also makes the
// apple-touch-icon (the icon a phone uses when the site is saved to the home screen).
//
// Run it with `npm run share-images` after changing a project's name, one line or cover
// screenshot, then commit the new PNGs. It isn't part of the build, because drawing text
// depends on the fonts installed on the computer, and this keeps the result the same everywhere.
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { site } from '../src/data/site.js'
import { projects, findImage, hostOf } from '../src/data/projects.js'

const ROOT = path.resolve(import.meta.dirname, '..')
const PUBLIC = path.join(ROOT, 'public')
const OUT = path.join(PUBLIC, 'og')
const W = 1200
const H = 630
const C = { paper: '#EDEFF2', white: '#FFFFFF', ink: '#16181D', slate: '#5B6270', line: '#D3D7DE', cobalt: '#2F4DE0' }
const FONT = "'Segoe UI', Arial, Helvetica, sans-serif"

// Characters like & and < must be escaped inside SVG text.
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Splits a sentence into lines of at most `max` characters, breaking between words.
function wrap(text, max) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  return [...lines, line]
}

// A screenshot inside a white browser frame showing the site's address.
async function framedScreenshot(file, crop, address, width) {
  const [cw, ch] = crop.split('/').map(Number)
  const shotHeight = Math.round((width * ch) / cw)
  const bar = 34
  const radius = 14

  // Round the bottom corners of the screenshot so it sits neatly inside the frame.
  const mask = Buffer.from(
    `<svg width="${width}" height="${shotHeight}"><path d="M0 0H${width}V${shotHeight - radius}Q${width} ${shotHeight} ${width - radius} ${shotHeight}H${radius}Q0 ${shotHeight} 0 ${shotHeight - radius}Z"/></svg>`,
  )
  const shot = await sharp(file)
    .resize(width, shotHeight, { fit: 'cover', position: 'top' })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer()

  const frame = Buffer.from(`
    <svg width="${width + 2}" height="${shotHeight + bar + 2}">
      <rect x="1" y="1" width="${width}" height="${shotHeight + bar}" rx="${radius}" fill="${C.white}" stroke="${C.line}" stroke-width="2"/>
      <line x1="1" y1="${bar}" x2="${width + 1}" y2="${bar}" stroke="${C.line}" stroke-width="2"/>
      <circle cx="20" cy="${bar / 2 + 1}" r="5" fill="${C.line}"/>
      <circle cx="37" cy="${bar / 2 + 1}" r="5" fill="${C.line}"/>
      <circle cx="54" cy="${bar / 2 + 1}" r="5" fill="${C.line}"/>
      <text x="74" y="${bar / 2 + 6}" font-family="${FONT}" font-size="15" fill="${C.slate}">${escape(address)}</text>
    </svg>`)

  return sharp(frame)
    .composite([{ input: shot, left: 1, top: bar + 1 }])
    .png()
    .toBuffer()
}

// One share image: text on the left, a framed screenshot on the right.
async function makeImage({ file, heading, sentence, footer, shot }) {
  // Long sentences get smaller text so they always fit in full, never cut off.
  let lines = wrap(sentence, 28)
  let textSize = 31
  if (lines.length > 4) {
    lines = wrap(sentence, 35)
    textSize = 25
  }
  const lineGap = Math.round(textSize * 1.35)

  const frameWidth = 520
  const framed = await framedScreenshot(shot.file, shot.crop, shot.address, frameWidth)
  const { height: framedHeight } = await sharp(framed).metadata()

  const headingSize = heading.length > 12 ? 64 : 76
  const text = Buffer.from(`
    <svg width="${W}" height="${H}">
      <text x="72" y="190" font-family="${FONT}" font-weight="700" font-size="${headingSize}" letter-spacing="-1.5" fill="${C.ink}">${escape(heading)}</text>
      ${lines
        .map((line, i) => `<text x="72" y="${262 + i * lineGap}" font-family="${FONT}" font-size="${textSize}" fill="${C.ink}">${escape(line)}</text>`)
        .join('')}
      <circle cx="80" cy="${H - 86}" r="7" fill="${C.cobalt}"/>
      <text x="98" y="${H - 76}" font-family="${FONT}" font-weight="600" font-size="25" fill="${C.slate}">${escape(footer)}</text>
    </svg>`)

  await sharp({ create: { width: W, height: H, channels: 4, background: C.paper } })
    .composite([
      { input: framed, left: W - frameWidth - 72, top: Math.round((H - framedHeight) / 2) },
      { input: text, left: 0, top: 0 },
    ])
    .png()
    .toFile(path.join(OUT, file))
  console.log(`Made public/og/${file}`)
}

await mkdir(OUT, { recursive: true })

const securePush = projects.find((p) => p.slug === 'securepush')
await makeImage({
  file: 'home.png',
  heading: site.name,
  sentence: site.intro,
  footer: site.status,
  shot: { file: path.join(PUBLIC, securePush.cover), crop: '16 / 10', address: hostOf(securePush.live) },
})

for (const project of projects) {
  const cover = findImage(project, project.cover)
  await makeImage({
    file: `${project.slug}.png`,
    heading: project.name,
    sentence: project.oneLine,
    footer: `Case study by ${site.name}`,
    shot: { file: path.join(PUBLIC, cover.src), crop: cover.crop ?? '16 / 10', address: hostOf(project.live) },
  })
}

// Home-screen icon for phones, drawn from the SVG favicon.
await sharp(path.join(PUBLIC, 'favicon.svg'), { density: 400 }).resize(180, 180).png().toFile(path.join(PUBLIC, 'apple-touch-icon.png'))
console.log('Made public/apple-touch-icon.png')
