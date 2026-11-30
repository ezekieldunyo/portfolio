import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

// The frame shared by every page: skip link, header, the page itself, footer.
export default function Layout() {
  return (
    <>
      <ScrollToTop />
      {/* Hidden until a keyboard user presses Tab: lets them jump past the menu to the content. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* React Router puts the current page here (home, a case study, or "not found"). */}
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
