import type { Nav } from '../App'
import { introGrammar, lessons, summaryGrammar, type GrammarEntry } from '../data/curriculum'
import { findGrammar } from '../data/grammar'

function EntryList({ entries, nav, pendingLabel }: { entries: GrammarEntry[]; nav: Nav; pendingLabel: string }) {
  return (
    <ul className="grammar-list">
      {entries.map((e) => {
        const ready = !!findGrammar(e.id)
        return (
          <li key={e.id}>
            <button
              className={`grammar-row ${ready ? '' : 'pending'}`}
              disabled={!ready}
              onClick={() => nav({ name: 'grammarTopic', topicId: e.id, back: { name: 'grammar' } })}
            >
              <span>{e.title}</span>
              <span className="grammar-row-right">{ready ? '›' : pendingLabel}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default function GrammarIndex({ nav }: { nav: Nav }) {
  const total = [...introGrammar, ...lessons.flatMap((l) => l.grammar), ...summaryGrammar]
  const readyCount = total.filter((e) => findGrammar(e.id)).length

  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      <h1>文法資料</h1>
      <p className="muted small">
        レッスンで習う順に並んでいます（解説あり {readyCount} / {total.length}）。例文はタップで音声再生。
      </p>

      <section className="card grammar-group">
        <h2 className="grammar-group-title">はじめに</h2>
        <EntryList entries={introGrammar} nav={nav} pendingLabel="追加予定" />
      </section>

      {lessons
        .filter((l) => l.grammar.length > 0)
        .map((l) => (
          <section key={l.no} className={`card grammar-group ${l.sceneId ? '' : 'later'}`}>
            <h2 className="grammar-group-title">
              <span className="lesson-no">L{l.no}</span> {l.emoji} {l.title}
              {!l.sceneId && <span className="muted small">（準備中）</span>}
            </h2>
            <EntryList entries={l.grammar} nav={nav} pendingLabel={`L${l.no}で追加`} />
          </section>
        ))}

      <section className="card grammar-group">
        <h2 className="grammar-group-title">まとめ</h2>
        <EntryList entries={summaryGrammar} nav={nav} pendingLabel="追加予定" />
      </section>
    </div>
  )
}
