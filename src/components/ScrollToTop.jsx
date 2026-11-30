import { useEffect } from 'react'
import { useLocation } from 'react-router'

// When the address changes inside the site, scroll like a normal website would:
//   - "/#about" → scroll to the element with id="about"
//   - any other new page → start at the top
// (A single-page app doesn't do this on its own, because the browser never loads a new page.)
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    // Sections far down the homepage aren't drawn until they're near the screen
    // (content-visibility in src/index.css), so their height is only a guess at first.
    // So: scroll to the target, let the browser draw a frame (requestAnimationFrame runs
    // just before the next frame), check whether the target moved, and if so scroll again.
    // It settles within a few frames; we stop after 20 frames at most.
    let frame
    let framesLeft = 20
    let lastTop = null

    function settle() {
      const target = document.getElementById(hash.slice(1))
      if (!target) return
      const top = Math.round(target.getBoundingClientRect().top + window.scrollY)
      if (top !== lastTop) {
        target.scrollIntoView()
        lastTop = top
        framesLeft = Math.min(framesLeft, 20)
      }
      if (framesLeft-- > 0) frame = requestAnimationFrame(settle)
    }
    settle()

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
