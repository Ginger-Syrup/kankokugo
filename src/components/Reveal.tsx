import { useState, type ReactNode } from 'react'

/** show=false のときはぼかして隠し、タップするとその場だけ表示する */
export default function Reveal({
  show,
  children,
  className = '',
}: {
  show: boolean
  children: ReactNode
  className?: string
}) {
  const [peek, setPeek] = useState(false)
  if (show || peek) return <div className={className}>{children}</div>
  return (
    <button type="button" className={`${className} reveal-hidden`} onClick={() => setPeek(true)} aria-label="タップで表示">
      <span className="reveal-blur" aria-hidden>
        {children}
      </span>
      <span className="reveal-label">タップで表示</span>
    </button>
  )
}
