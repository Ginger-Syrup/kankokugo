import { useState, type ReactNode } from 'react'

/** 最初は隠しておき、タップするたびに表示／非表示を切り替える（訳用） */
export default function TapReveal({
  children,
  className = '',
  label = 'タップで訳を表示',
}: {
  children: ReactNode
  className?: string
  label?: string
}) {
  const [shown, setShown] = useState(false)
  return (
    <button
      type="button"
      className={`${className} tap-reveal ${shown ? 'shown' : 'reveal-hidden'}`}
      onClick={() => setShown(!shown)}
      aria-label={shown ? '訳を隠す' : label}
      aria-expanded={shown}
    >
      {shown ? (
        children
      ) : (
        <>
          <span className="reveal-blur" aria-hidden>
            {children}
          </span>
          <span className="reveal-label">{label}</span>
        </>
      )}
    </button>
  )
}
