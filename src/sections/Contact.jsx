import { site } from '../data/site'
import ExternalLink from '../components/ExternalLink'

// The end of the homepage: one big email link, plus GitHub and LinkedIn.
// No form and no backend: the email link opens the visitor's own mail app (mailto:).
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-20 rounded-2xl bg-ink px-6 py-14 text-white sm:px-12 sm:py-20">
      <h2 id="contact-title" className="font-display text-section font-bold">Contact</h2>
      <p className="mt-4 max-w-[46ch] text-lead text-white/75">
        I'm looking for a junior software developer or full-stack role. Email me, or find me on GitHub and LinkedIn.
      </p>

      <a
        href={`mailto:${site.email}`}
        className="mt-10 inline-block font-display text-[clamp(1.1rem,5vw,3.25rem)] leading-tight font-bold tracking-tight underline decoration-white/30 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-white focus-visible:outline-white"
      >
        {/* <wbr> marks a safe place to wrap (before the @) if a very narrow screen can't fit the address on one line. */}
        {site.email.split('@')[0]}<wbr />@{site.email.split('@')[1]}
      </a>

      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6">
        <li>
          <ExternalLink href={site.github} className="font-semibold underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-white">
            GitHub
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={site.linkedin} className="font-semibold underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-white">
            LinkedIn
          </ExternalLink>
        </li>
        <li>
          <a href={site.resume} download className="font-semibold underline decoration-white/30 decoration-2 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-white">
            Download resume (PDF)
          </a>
        </li>
      </ul>
    </section>
  )
}
