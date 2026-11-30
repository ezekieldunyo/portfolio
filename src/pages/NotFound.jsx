import { Link } from 'react-router'
import { notFoundMeta } from '../data/pageMeta'
import usePageMeta from '../hooks/usePageMeta'

// Shown for any address that doesn't exist, including a mistyped project name.
export default function NotFound() {
  usePageMeta(notFoundMeta)
  return (
    <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 lg:px-14">
      <h1 className="font-display text-section font-bold">This page doesn't exist</h1>
      <p className="mt-4 text-lead text-slate">The address may be mistyped, or the page has moved.</p>
      <Link to="/" className="mt-8 inline-block rounded-full bg-cobalt px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink">
        Go to the homepage
      </Link>
    </div>
  )
}
