import { useEffect, useState } from 'react'
import type { Phrase } from '../data/units'
import { canSpeak, speak } from '../lib/speech'
import type { Settings } from '../lib/store'

/** フレーズ本体＋音声ボタン＋単語・文法の解説 */
export default function PhraseDetail({
  phrase: p,
  settings,
  showJa = true,
  showNote = true,
  defaultOpen = true,
}: {
  phrase: Phrase
  settings: Settings
  showJa?: boolean
  showNote?: boolean
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)

  useEffect(() => {
    if (settings.autoPlay) {
      const t = setTimeout(() => speak(p.ko), 250)
      return () => clearTimeout(t)
    }
  }, [p.ko, settings.autoPlay])

  return (
    <div className="card phrase-card">
      <div className="ko-big">{p.ko}</div>
      {settings.showKana && <div className="kana-big">{p.kana}</div>}
      {showJa && <div className="ja-big">{p.ja}</div>}
      {showNote && p.note && <div className="note">{p.note}</div>}

      {canSpeak ? (
        <div className="row play-row">
          <button className="btn play" onClick={() => speak(p.ko)}>
            🔊 再生
          </button>
          <button className="btn play" onClick={() => speak(p.ko, true)}>
            🐢 ゆっくり
          </button>
        </div>
      ) : (
        <p className="muted small">このブラウザは音声再生に対応していません</p>
      )}

      <button className="toggle-detail" onClick={() => setOpen(!open)}>
        {open ? '▲ 解説を閉じる' : '▼ 単語・文法を見る'}
      </button>
      {open && (
        <div className="detail">
          <ul className="words">
            {p.words.map((w) => (
              <li key={w.ko}>
                <button className="word-ko" onClick={() => speak(w.ko.replace(/^-/, ''))}>
                  {w.ko}
                </button>
                <span>{w.ja}</span>
              </li>
            ))}
          </ul>
          {p.grammar && (
            <div className="grammar">
              <div className="grammar-title">📘 {p.grammar.title}</div>
              <p>{p.grammar.body}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
