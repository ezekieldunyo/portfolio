import manifest from '../data/image-manifest.json'

// Shows an image at the right size for the screen.
// `srcSet` lists every size made by scripts/make-image-sizes.mjs, and `sizes` tells the
// browser how wide the image will be on the page, so it downloads the smallest file that
// still looks sharp. Width and height stop the page jumping while the image loads.
//
// Loading:
//   priority – the main image someone sees first: loads straight away, ahead of others.
//   eager    – also visible on the first screen: loads straight away, at normal priority.
//   (neither) – waits until it's about to scroll into view (loading="lazy").
export default function ResponsiveImage({ src, alt, sizes = '100vw', priority = false, eager = false, className = '', style }) {
  const info = manifest[src]
  if (!info) throw new Error(`No image sizes for ${src}. Run "npm run images".`)

  const srcSet = info.versions.map((v) => `${v.src} ${v.width}w`).join(', ')

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={info.width}
      height={info.height}
      alt={alt}
      loading={priority || eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      style={style}
    />
  )
}
