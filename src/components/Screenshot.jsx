import ResponsiveImage from './ResponsiveImage'

// A desktop screenshot cut to a fixed shape (16:10 unless the image has its own `crop`),
// showing the top of the page. object-cover fills the shape without stretching the image.
export default function Screenshot({ image, crop, sizes, priority, eager }) {
  return (
    <ResponsiveImage
      src={image.src}
      alt={image.alt}
      sizes={sizes}
      priority={priority}
      eager={eager}
      className="block h-auto w-full object-cover object-top"
      style={{ aspectRatio: crop ?? image.crop ?? '16 / 10' }}
    />
  )
}
