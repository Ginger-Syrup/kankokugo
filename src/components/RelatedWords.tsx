import type { RelatedWord } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { Settings } from '../lib/store'
import TapReveal from './TapReveal'

const LABEL = { syn: '類義語', ant: '対義語' } as const

/** 類義語・対義語の一覧（ある単語だけ表示） */
export default function RelatedWords({ items, settings }: { items?: RelatedWord[]; settings: Settings }) {
  if (!items || items.length === 0) return null
  return (
    <section className="card related">
      <div className="related-title">類義語・対義語</div>
      <ul>
        {items.map((r, i) => (
          <li key={i}>
            <span className={`related-tag ${r.type}`}>{LABEL[r.type]}</span>
            <span className="related-body">
              <span className="related-ko">{r.ko}</span>
              <TapReveal className="related-kana" what="読み" label="タップで読み">
                {r.kana}
              </TapReveal>
              <TapReveal className="related-ja" label="タップで訳">
                {r.ja}
              </TapReveal>
            </span>
            <button className="icon-play" aria-label="再生" onClick={() => speak(r.ko, { rate: RATES[settings.speed] })}>
              🗣️
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
