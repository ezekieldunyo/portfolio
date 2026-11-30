import { useEffect } from 'react'

// Sets the browser tab title and the meta description for the page being shown.
// (The built HTML files also get these for each page, so search engines and link
// previews see them without running JavaScript; see scripts/make-page-html.mjs.)
export default function usePageMeta({ title, description }) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
