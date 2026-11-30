import { useRef } from 'react'

// Tilts its contents toward the mouse pointer, like a photo you're holding, with a soft light
// that follows the pointer across it. Used on the first-screen screenshot stack (Intro.jsx).
//
// How it works: on every mouse move we work out where the pointer is inside the card
// (0 = left/top edge, 1 = right/bottom edge) and store that in four CSS variables.
// The CSS in index.css (.tilt and .tilt-glare) turns those numbers into a 3D rotation and the
// position of the light. We set the variables directly on the element instead of using React
// state, so React doesn't have to redraw the component dozens of times a second.
//
// Touch screens have no pointer to follow, so only mouse movement counts. With
// "reduce motion" switched on, the CSS ignores the variables, so nothing moves.
// glare={false} turns the light off (used on the first-screen stack, where the light would
// also show in the gaps between the screenshots).
export default function TiltCard({ children, className = '', glare = true, ...rest }) {
  const ref = useRef(null)

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse') return
    const card = ref.current
    const box = card.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height

    // Up to 4° up/down and 5° left/right. Small angles look solid; big ones look like a toy.
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`)
    card.style.setProperty('--glare-x', `${x * 100}%`)
    card.style.setProperty('--glare-y', `${y * 100}%`)
  }

  // When the pointer leaves, remove the values so the card settles back flat (the CSS animates it).
  function handlePointerLeave() {
    const card = ref.current
    for (const name of ['--tilt-x', '--tilt-y', '--glare-x', '--glare-y']) card.style.removeProperty(name)
  }

  return (
    <div ref={ref} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} className={`tilt ${className}`} {...rest}>
      {children}
      {glare && <span aria-hidden="true" className="tilt-glare" />}
    </div>
  )
}
