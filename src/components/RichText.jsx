// Turns text with `backticks` into text with <code> parts, e.g. "uses `realpath()`".
// Splitting on the backtick gives alternating plain and code pieces: even positions are
// plain text, odd positions were between backticks.
export default function RichText({ text }) {
  return text.split('`').map((piece, i) =>
    i % 2 === 1 ? (
      <code key={i} className="rounded bg-white px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
        {piece}
      </code>
    ) : (
      piece
    ),
  )
}
