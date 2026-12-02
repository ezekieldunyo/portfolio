import { site } from '../data/site'

// Slim bottom line on every page. The homepage's Contact section is the main way to get in touch;
// this keeps the same links one scroll away on case study pages too.
const links = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'GitHub', href: site.github },
  { label: 'LinkedIn', href: site.linkedin },
  { label: 'Resume', href: site.resume, download: true },
]

export default function Footer() {
  return (
    <footer className="mx-auto mt-16 flex max-w-[1320px] flex-col gap-4 px-5 pb-10 text-sm text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14">
      <p>© {new Date().getFullYear()} {site.name}. Built with React and Tailwind CSS.</p>
      <ul className="flex gap-6">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              // Links to other sites open in a new tab; "noreferrer" keeps that tab from controlling this one.
              {...(link.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
              // The Resume link saves the PDF instead of opening it.
              download={link.download}
              className="font-medium text-ink underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt"
            >
              {link.label}
              {link.href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
