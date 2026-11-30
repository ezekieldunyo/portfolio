// A simple phone outline around a mobile screenshot: a dark rounded border, no fake details.
export default function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink shadow-shot ${className}`}>
      <div className="overflow-hidden rounded-[1.6rem]">{children}</div>
    </div>
  )
}
