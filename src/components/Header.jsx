import { Link } from 'react-router'
import { site } from '../data/site'

// Top bar on every page. It stays at the top while you scroll ("sticky"),
// so Contact is always one click away.
// The links use "/#projects" rather than "#projects" so they also work from a case study page.
export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 sm:px-8 lg:px-14">
        {/* Photo + name together link to the homepage.
            alt="" because the name is right beside it: a screen reader would otherwise say "Ezekiel Dunyo" twice.
            No loading="lazy": the header is the first thing on screen, so the photo should load straight away. */}
        <Link to="/" className="flex items-center gap-3 font-display text-[1.05rem] font-bold tracking-tight">
          <img
            src={site.avatar}
            alt=""
            width="36"
            height="36"
            className="size-9 rounded-full object-cover ring-2 ring-line"
          />
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li className="hidden sm:block">
              <Link to="/#projects" className="rounded-full px-3 py-2 font-medium text-slate transition-colors hover:text-ink">
                Projects
              </Link>
            </li>
            <li className="hidden sm:block">
              <Link to="/#about" className="rounded-full px-3 py-2 font-medium text-slate transition-colors hover:text-ink">
                About
              </Link>
            </li>
            <li>
              <Link to="/#contact" className="ml-1 inline-block rounded-full bg-ink px-4 py-2 font-medium text-white transition-colors hover:bg-cobalt">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
