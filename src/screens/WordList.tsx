import { useState } from 'react'
import type { Nav } from '../App'
import PosBadge from '../components/PosBadge'
import TapReveal from '../components/TapReveal'
import { scenes } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

/** 単語一覧。読み・訳は最初は隠れていて、タップで出し入れ。単語を押すと例文つきの画面へ */
export default function WordList({ store, nav, sceneId }: { store: AppStore; nav: Nav; sceneId: string }) {
  const scene = scenes.find((s) => s.id === sceneId)!
  const { cards, settings } = store.data
  // 並び順（元の番号の配列）。null は元の順。保存しないので、開き直すと元の順に戻る
  const [order, setOrder] = useState<number[] | null>(null)
  const [round, setRound] = useState(0)
  const indices = order ?? scene.words.map((_, i) => i)

  const shuffle = () => {
    const a = scene.words.map((_, i) => i)
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    setOrder(a)
    setRound((r) => r + 1) // 読み・訳を隠し直すため、行を作り直す
  }
  const reset = () => {
    setOrder(null)
    setRound((r) => r + 1)
  }

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'scene', sceneId })}>
        ‹ {scene.title}
      </button>
      <h1>単語・表現</h1>
      <p className="muted small">読みと訳はタップで表示。単語を押すと例文と一緒に覚えられます。</p>

      <div className="row">
        <button className="btn" onClick={shuffle}>
          🔀 シャッフル
        </button>
        {order && (
          <button className="btn" onClick={reset}>
            元の順
          </button>
        )}
      </div>

      <ol className="word-list">
        {indices.map((i) => {
          const w = scene.words[i]
          const open = () => nav({ name: 'learnWords', sceneId, index: i })
          return (
            <li key={`${w.id}-${round}`}>
              <button className="wl-no" onClick={open} aria-label={`${w.ko} を開く`}>
                {String(i + 1).padStart(3, '0')}
                <span className={`dot lv${Math.min(cards[w.id]?.level ?? -1, 3)}`} />
              </button>
              <div className="wl-head">
                <button className="wl-ko" onClick={open}>
                  {w.ko} <span className="wl-chev">›</span>
                </button>
                <PosBadge pos={w.pos} />
                <TapReveal className="wl-kana" what="読み" label="タップで読み">
                  {w.kana}
                </TapReveal>
              </div>
              <TapReveal className="wl-ja" label="タップで訳">
                {w.ja}
              </TapReveal>
              <button className="wl-play" aria-label="再生" onClick={() => speak(w.ko, { rate: RATES[settings.speed] })}>
                🗣️
              </button>
            </li>
          )
        })}
      </ol>

      <button className="btn primary big" onClick={() => nav({ name: 'learnWords', sceneId, index: 0 })}>
        最初から順に覚える
      </button>
    </div>
  )
}
