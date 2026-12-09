import { useEffect } from 'react'
import type { GrammarPoint } from '../data/scenes'

/** 文法ポイントの解説を画面下から出すシート */
export default function GrammarSheet({
  point,
  onClose,
  onOpenTopic,
}: {
  point: GrammarPoint
  onClose: () => void
  onOpenTopic?: (id: string) => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label={point.title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-match">{point.match}</div>
        <div className="sheet-title">{point.title}</div>
        {point.base && (
          <div className="sheet-conj">
            <span className="sheet-conj-label">原形</span> <b>{point.base}</b> <span className="sheet-conj-arrow">→</span> <b>{point.match}</b>
          </div>
        )}
        <p className="sheet-body">{point.body}</p>
        <div className="row">
          {point.ref && onOpenTopic && (
            <button className="btn primary" onClick={() => onOpenTopic(point.ref!)}>
              📘 文法資料へ
            </button>
          )}
          <button className="btn" onClick={onClose}>
            閉じる
          </button>
        </div>
      </div>
    </div>
  )
}
