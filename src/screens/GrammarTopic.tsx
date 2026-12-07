import type { Nav, Route } from '../App'
import TapReveal from '../components/TapReveal'
import { findBasicCategory } from '../data/basics'
import { introGrammar, lessonOfGrammar, summaryGrammar } from '../data/curriculum'
import { findGrammar } from '../data/grammar'
import { RATES, speak } from '../lib/speech'
import type { AppStore } from '../lib/store'

export default function GrammarTopicScreen({
  store,
  nav,
  topicId,
  back,
}: {
  store: AppStore
  nav: Nav
  topicId: string
  back: Route
}) {
  const t = findGrammar(topicId)
  const { settings } = store.data
  const backLabel = back.name === 'grammar' ? '文法資料' : '戻る'

  if (!t) {
    return (
      <div className="stack">
        <button className="back" onClick={() => nav(back)}>
          ‹ {backLabel}
        </button>
        <p>この項目は見つかりませんでした。</p>
      </div>
    )
  }
  const lesson = lessonOfGrammar(t.id)
  const where = lesson
    ? `L${lesson.no} ${lesson.emoji} ${lesson.title} で習う文法`
    : introGrammar.some((e) => e.id === t.id)
      ? 'はじめに'
      : summaryGrammar.some((e) => e.id === t.id)
        ? 'まとめ'
        : ''
  const basics = t.basics ? findBasicCategory(t.basics) : undefined
  const self: Route = { name: 'grammarTopic', topicId, back }

  return (
    <div className="stack">
      <button className="back" onClick={() => nav(back)}>
        ‹ {backLabel}
      </button>
      {lesson?.sceneId ? (
        <button className="lesson-link" onClick={() => nav({ name: 'scene', sceneId: lesson.sceneId! })}>
          {where} ›
        </button>
      ) : (
        <div className="muted small">{where}</div>
      )}
      <h1>{t.title}</h1>
      <p className="lead">{t.summary}</p>

      {t.sections.map((sec, i) => (
        <section key={i} className="card grammar-section">
          <h2 className="grammar-heading">{sec.heading}</h2>
          {sec.body && <p className="grammar-text">{sec.body}</p>}
          {sec.table && (
            <div className="table-wrap">
              <table className="gtable">
                <thead>
                  <tr>
                    {sec.table[0].map((h, j) => (
                      <th key={j}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.slice(1).map((row, r) => (
                    <tr key={r}>
                      {row.map((c, j) => (
                        <td key={j}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {sec.examples && (
            <ul className="gexamples">
              {sec.examples.map((e, j) => (
                <li key={j}>
                  <button className="gex-ko" onClick={() => speak(e.ko, { rate: RATES[settings.speed] })}>
                    🗣️ {e.ko}
                  </button>
                  <TapReveal className="gex-kana" what="読み">
                    {e.kana}
                  </TapReveal>
                  <TapReveal className="gex-ja">{e.ja}</TapReveal>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {basics && basics.groups.length > 0 && (
        <button className="btn" onClick={() => nav({ name: 'basicsCategory', categoryId: basics.id, back: self })}>
          {basics.emoji} 基本単語「{basics.title}」で覚える
        </button>
      )}
      <button className="btn" onClick={() => nav({ name: 'grammar' })}>
        文法資料の一覧へ
      </button>
    </div>
  )
}
