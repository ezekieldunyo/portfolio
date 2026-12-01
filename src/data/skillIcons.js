// Which picture goes with each skill in src/data/site.js (the skill names must match exactly).
//
// Brand logos come from the "simple-icons" package: each one is an object with an SVG `path`
// and the brand's own colour (`hex`). They ship inside our bundle, so nothing is loaded from
// another site. Skills that aren't a product (CSRF protection, prepared statements...) have no
// logo, so they get a plain outline icon from "lucide-react" instead.
// Importing icons by name means the build only includes the ones listed here.
import {
  siPhp, siJavascript, siHtml5, siCss, siLaravel, siReact, siVite, siReactrouter,
  siTailwindcss, siMysql, siGit, siGithub, siGithubactions, siDocker, siVercel,
  siRender, siInfinityfree, siGooglegemini, siJsonwebtokens,
} from 'simple-icons'
import {
  Database, Cable, Network, Server, ShieldCheck, Lock, FileUp, FlaskConical, CreditCard,
} from 'lucide-react'

export const skillIcons = {
  // Languages
  PHP: { brand: siPhp },
  JavaScript: { brand: siJavascript },
  SQL: { outline: Database },
  HTML: { brand: siHtml5 },
  CSS: { brand: siCss },
  // Frameworks and libraries
  Laravel: { brand: siLaravel },
  React: { brand: siReact },
  Vite: { brand: siVite },
  'React Router': { brand: siReactrouter },
  'Tailwind CSS': { brand: siTailwindcss },
  // Data
  MySQL: { brand: siMysql },
  PDO: { outline: Cable },
  'Relational database design': { outline: Network },
  // Practices
  'REST APIs': { outline: Server },
  'Authentication (sessions and JSON Web Tokens)': { brand: siJsonwebtokens },
  'CSRF protection': { outline: ShieldCheck },
  'Prepared statements': { outline: Lock },
  'Secure file uploads': { outline: FileUp },
  'Automated tests': { outline: FlaskConical },
  // Tools
  Git: { brand: siGit },
  GitHub: { brand: siGithub },
  'GitHub Actions': { brand: siGithubactions },
  Docker: { brand: siDocker },
  Vercel: { brand: siVercel },
  Render: { brand: siRender },
  InfinityFree: { brand: siInfinityfree },
  // Integrations
  'Google Gemini API': { brand: siGooglegemini },
  'GitHub REST API': { brand: siGithub },
  Paystack: { outline: CreditCard }, // no Paystack logo in simple-icons
}

// Logos are drawn straight onto a background: the white skill cards, or the Paper page behind
// the About text. Some brand colours (JavaScript yellow, React and Tailwind light blue) would be
// too faint there, so those logos are drawn in Ink instead.
// "Contrast ratio" is the WCAG formula: 3 is the minimum for icons and other graphics.
const WHITE = '#FFFFFF'

function luminance(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.replace('#', '').slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// `background` is the colour the logo sits on (white unless you say otherwise).
export function logoColour(hex, background = WHITE) {
  const a = luminance(`#${hex}`)
  const b = luminance(background)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  return ratio >= 3 ? `#${hex}` : '#16181D'
}
