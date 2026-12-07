import { useState, type ReactNode } from 'react'

/** タップするたびに表示／非表示を切り替える（訳・読み用） */
export default function TapReveal({
  children,
  className = '',
  what = '訳',
  initialShown = false,
}: {
  children: ReactNode
  className?: string
  /** 何を隠すか（ラベル用）：'訳' | '読み' */
  what?: string
  /** 最初から見せておくか */
  initialShown?: boolean
}) {
  const [shown, setShown] = useState(initialShown)
  return (
    <button
      type="button"
      className={`${className} tap-reveal ${shown ? 'shown' : 'reveal-hidden'}`}
      onClick={() => setShown(!shown)}
      aria-label={shown ? `${what}を隠す` : `${what}を表示`}
      aria-expanded={shown}
    >
      {shown ? (
        children
      ) : (
        <>
          <span className="reveal-blur" aria-hidden>
            {children}
          </span>
          <span className="reveal-label">タップで{what}を表示</span>
        </>
      )}
    </button>
  )
}
