import type { Nav } from '../App'
import { units } from '../data/units'
import { speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

export default function UnitScreen({ store, nav, unitId }: { store: AppStore; nav: Nav; unitId: string }) {
  const unit = units.find((u) => u.id === unitId)!
  const { cards, settings } = store.data
  const seenIds = unit.phrases.filter((p) => cards[p.id]).map((p) => p.id)

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      <h1>{unit.title}</h1>
      <p className="muted">{unit.description}</p>

      <div className="row">
        <button className="btn primary" onClick={() => nav({ name: 'learn', unitId, index: 0 })}>
          ① 覚える
        </button>
        <button
          className="btn"
          disabled={seenIds.length === 0}
          onClick={() =>
            nav({
              name: 'practice',
              title: `${unit.title}：言ってみる`,
              ids: seenIds,
              back: { name: 'unit', unitId },
            })
          }
        >
          ② 言ってみる
        </button>
      </div>
      {seenIds.length === 0 && <p className="muted small">まず「覚える」でフレーズを聞いてみよう。</p>}

      <ul className="phrase-list">
        {unit.phrases.map((p, i) => (
          <li key={p.id}>
            <button className="phrase-row" onClick={() => nav({ name: 'learn', unitId, index: i })}>
              <span className={`dot lv${Math.min(cards[p.id]?.level ?? -1, 3)}`} />
              <span className="pr-text">
                <span className="ko">{p.ko}</span>
                {settings.showKana && <span className="kana">{p.kana}</span>}
                <span className="ja">{p.ja}</span>
              </span>
            </button>
            <button
              className="icon-btn"
              aria-label="再生"
              onClick={() => speak(p.ko)}
            >
              🔊
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
