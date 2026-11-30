import { useEffect, useRef } from 'react'
import ResponsiveImage from './ResponsiveImage'

// Full-size screenshot viewer.
//
// It's built on the HTML <dialog> element. Opened with showModal(), the browser itself:
//   - keeps keyboard focus inside the dialog while it's open,
//   - closes it when Escape is pressed (that fires the dialog's `close` event),
//   - hides the rest of the page from screen readers.
// We add: arrow keys for previous / next, swiping on touch screens, and putting focus back
// on the screenshot that opened it.
//
// index: which image to show, or null when closed.
export default function Lightbox({ images, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const openerRef = useRef(null) // the button that opened the viewer, to return focus to
  const swipeStartX = useRef(null)
  const isOpen = index !== null

  // Open or close the real <dialog> when `index` changes.
  // While it's open, the page behind it is stopped from scrolling (overflow: hidden).
  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) {
      openerRef.current = document.activeElement
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
    document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  }, [isOpen])

  // Wraps around: "next" on the last image goes back to the first.
  const show = (i) => onChange((i + images.length) % images.length)

  function handleClose() {
    onClose()
    openerRef.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') show(index + 1)
    if (event.key === 'ArrowLeft') show(index - 1)
  }

  // Swipe: remember where the finger went down; if it moved more than 50px sideways, change image.
  function handlePointerDown(event) {
    swipeStartX.current = event.clientX
  }
  function handlePointerUp(event) {
    if (swipeStartX.current === null) return
    const distance = event.clientX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(distance) > 50) show(distance < 0 ? index + 1 : index - 1)
  }

  const image = isOpen ? images[index] : null
  const buttonClass =
    'rounded-full border border-white/25 px-4 py-2 font-semibold text-white transition-colors hover:bg-white hover:text-ink focus-visible:outline-white'

  return (
    <dialog
      ref={dialogRef}
      aria-label="Screenshot viewer"
      onClose={handleClose}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-transparent"
    >
      {image && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8">
            <p className="text-sm text-white/70" aria-live="polite">
              {index + 1} of {images.length}
            </p>
            <button type="button" onClick={() => dialogRef.current.close()} className={buttonClass} autoFocus>
              Close
            </button>
          </div>

          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-4 sm:px-8">
            <ResponsiveImage
              key={image.src}
              src={image.src}
              alt={image.alt}
              sizes="100vw"
              eager
              className="min-h-0 max-w-full flex-1 rounded-lg object-contain select-none"
            />
            <figcaption className="max-w-[70ch] text-center text-sm text-white/80">{image.alt}</figcaption>
          </figure>

          <div className="flex items-center justify-center gap-3 px-4 py-4">
            <button type="button" onClick={() => show(index - 1)} className={buttonClass}>
              Previous
            </button>
            <a href={image.src} target="_blank" rel="noreferrer" className={`${buttonClass} hidden sm:inline-block`}>
              Open original<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button type="button" onClick={() => show(index + 1)} className={buttonClass}>
              Next
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
