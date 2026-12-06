import type { Nav, Route } from '../App'
import Reveal from '../components/Reveal'
import { findGrammar, grammarCategories } from '../data/grammar'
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
  const cat = grammarCategories.find((c) => c.id === t.category)

  return (
    <div className="stack">
      <button className="back" onClick={() => nav(back)}>
        ‹ {backLabel}
      </button>
      <div className="muted small">{cat?.title}</div>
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
                    🔊 {e.ko}
                  </button>
                  <Reveal key={`k-${j}-${settings.showKana}`} show={settings.showKana} className="gex-kana">
                    {e.kana}
                  </Reveal>
                  <div className="gex-ja">{e.ja}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <button className="btn" onClick={() => nav({ name: 'grammar' })}>
        文法資料の一覧へ
      </button>
    </div>
  )
}
