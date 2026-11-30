import { useState } from 'react'
import { hostOf } from '../data/projects'
import BrowserFrame from './BrowserFrame'
import PhoneFrame from './PhoneFrame'
import Screenshot from './Screenshot'
import ResponsiveImage from './ResponsiveImage'
import Lightbox from './Lightbox'

// All of a project's screenshots. Desktop ones sit in browser frames (the cover first, full width,
// the rest two to a row), phone ones in phone frames. Each is a button that opens it full size.
export default function Gallery({ project }) {
  const [openIndex, setOpenIndex] = useState(null) // null = viewer closed

  // One list in viewing order: cover, other desktop shots, then phone shots.
  const cover = project.images.find((image) => image.src === project.cover)
  const desktop = project.images.filter((image) => !image.phone && image !== cover)
  const phones = project.images.filter((image) => image.phone)
  const ordered = [cover, ...desktop, ...phones]

  // With an odd number of smaller desktop shots, the last row would have an empty half.
  // The phone shots fill that space instead of starting a new row.
  const phonesFillGap = desktop.length % 2 === 1

  const thumbButton = 'group block cursor-zoom-in rounded-xl text-left'
  const lift = 'transition-[translate] duration-300 group-hover:-translate-y-1'

  const phoneRow = (
    <div className="flex flex-wrap items-start gap-6 lg:gap-8">
      {phones.map((image, i) => (
        <button
          key={image.src}
          type="button"
          onClick={() => setOpenIndex(1 + desktop.length + i)}
          aria-label={`View full size: ${image.alt}`}
          className={`${thumbButton} w-[min(15rem,60vw)]`}
        >
          <PhoneFrame className={lift}>
            <ResponsiveImage src={image.src} alt={image.alt} sizes="240px" className="block h-auto w-full" />
          </PhoneFrame>
        </button>
      ))}
    </div>
  )

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
        {[cover, ...desktop].map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`View full size: ${image.alt}`}
            className={`${thumbButton} w-full ${i === 0 ? 'sm:col-span-2' : ''}`}
          >
            <BrowserFrame address={hostOf(project.live)} className={lift}>
              <Screenshot
                image={image}
                priority={i === 0}
                sizes={i === 0 ? '(min-width: 1320px) 1208px, 92vw' : '(min-width: 1320px) 590px, (min-width: 640px) 46vw, 92vw'}
              />
            </BrowserFrame>
          </button>
        ))}
        {phonesFillGap && phones.length > 0 && phoneRow}
      </div>

      {!phonesFillGap && phones.length > 0 && <div className="mt-8">{phoneRow}</div>}

      <Lightbox images={ordered} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
    </>
  )
}
