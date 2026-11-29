import { useEffect } from 'react'
import type { Nav } from '../App'
import PhraseDetail from '../components/PhraseDetail'
import { units } from '../data/units'
import type { AppStore } from '../lib/store'

export default function Learn({
  store,
  nav,
  unitId,
  index,
}: {
  store: AppStore
  nav: Nav
  unitId: string
  index: number
}) {
  const unit = units.find((u) => u.id === unitId)!
  const p = unit.phrases[index]
  const last = index === unit.phrases.length - 1
  const { markSeen } = store

  useEffect(() => {
    markSeen(p.id)
  }, [p.id, markSeen])

  return (
    <div className="stack">
      <div className="row between">
        <button className="back" onClick={() => nav({ name: 'unit', unitId })}>
          ‹ {unit.title}
        </button>
        <span className="muted">
          {index + 1} / {unit.phrases.length}
        </span>
      </div>
      <div className="bar">
        <div style={{ width: `${((index + 1) / unit.phrases.length) * 100}%` }} />
      </div>

      <PhraseDetail key={p.id} phrase={p} settings={store.data.settings} />

      <p className="muted small center">
        {store.data.settings.quiet ? '音声を聞いて、心の中でまねしてみよう' : '音声のあとに声に出してまねしてみよう'}
      </p>

      <div className="row">
        <button
          className="btn"
          disabled={index === 0}
          onClick={() => nav({ name: 'learn', unitId, index: index - 1 })}
        >
          ‹ 前へ
        </button>
        {last ? (
          <button
            className="btn primary"
            onClick={() =>
              nav({
                name: 'practice',
                title: `${unit.title}：言ってみる`,
                ids: unit.phrases.map((x) => x.id),
                back: { name: 'unit', unitId },
              })
            }
          >
            言ってみる ›
          </button>
        ) : (
          <button className="btn primary" onClick={() => nav({ name: 'learn', unitId, index: index + 1 })}>
            次へ ›
          </button>
        )}
      </div>
    </div>
  )
}
