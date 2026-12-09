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

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'scene', sceneId })}>
        ‹ {scene.title}
      </button>
      <h1>単語・表現</h1>
      <p className="muted small">読みと訳はタップで表示。単語を押すと例文と一緒に覚えられます。</p>

      <ol className="word-list">
        {scene.words.map((w, i) => {
          const open = () => nav({ name: 'learnWords', sceneId, index: i })
          return (
            <li key={w.id}>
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
