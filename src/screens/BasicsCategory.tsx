import type { Nav, Route } from '../App'
import StudyToolbar from '../components/StudyToolbar'
import TapReveal from '../components/TapReveal'
import { basicWords, findBasicCategory } from '../data/basics'
import { lessons } from '../data/curriculum'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

/** 基本単語のカテゴリ。単語一覧と同じ見た目（読み・訳はタップで出し入れ） */
export default function BasicsCategory({
  store,
  nav,
  categoryId,
  back,
}: {
  store: AppStore
  nav: Nav
  categoryId: string
  back: Route
}) {
  const c = findBasicCategory(categoryId)!
  const { cards, settings } = store.data
  const words = basicWords(c)
  const self: Route = { name: 'basicsCategory', categoryId, back }
  const usedIn = lessons.filter((l) => c.lessons.includes(l.no))
  let n = 0

  return (
    <div className="stack">
      <button className="back" onClick={() => nav(back)}>
        ‹ {back.name === 'basics' ? '基本単語' : '戻る'}
      </button>
      <h1>
        {c.emoji} {c.title}
      </h1>
      <p className="muted small">
        よく使うレッスン：{usedIn.map((l) => `L${l.no} ${l.title}`).join('、')}
      </p>
      <StudyToolbar store={store} />

      {c.groups.map((g) => (
        <section key={g.heading} className="stack">
          <h2 className="section-title">{g.heading}</h2>
          {g.note && <p className="muted small basics-note">{g.note}</p>}
          <ol className="word-list">
            {g.words.map((w) => {
              n++
              return (
                <li key={w.id}>
                  <span className="wl-no">
                    {String(n).padStart(3, '0')}
                    <span className={`dot lv${Math.min(cards[w.id]?.level ?? -1, 3)}`} />
                  </span>
                  <div className="wl-head">
                    <span className="wl-ko">{w.ko}</span>
                    <TapReveal className="wl-kana" what="読み" label="タップで読み">
                      {w.kana}
                    </TapReveal>
                  </div>
                  <TapReveal className="wl-ja" label="タップで訳">
                    <span>
                      {w.ja}
                      {w.note && <span className="wl-note">{w.note}</span>}
                    </span>
                  </TapReveal>
                  <button className="wl-play" aria-label="再生" onClick={() => speak(w.ko, { rate: RATES[settings.speed] })}>
                    🗣️
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}

      <button
        className="btn primary big"
        onClick={() => {
          words.forEach((w) => store.markSeen(w.id))
          nav({ name: 'practice', title: `基本単語：${c.title}`, ids: words.map((w) => w.id), back: self })
        }}
      >
        テストする（{words.length}語）
      </button>
    </div>
  )
}
