// A simple browser window drawn around a screenshot, showing the project's real address.
// The bar is decoration (aria-hidden): screen readers get the image's alt text and the links instead.
export default function BrowserFrame({ address, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-white shadow-shot ${className}`}>
      <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-line px-3 text-xs text-slate">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="ml-2.5 truncate">{address}</span>
      </div>
      {children}
    </div>
  )
}
