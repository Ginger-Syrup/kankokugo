import { useEffect, useState } from 'react'
import { RATES, canSpeak, speak } from '../lib/speech'
import type { Settings } from '../lib/store'
import Reveal from './Reveal'
import TapReveal from './TapReveal'

type WordLike = { id: string; ko: string; kana: string; ja: string; note?: string; grammar?: { title: string; body: string } }

/** 単語（または例文）を大きく表示するカード。表示時に自動再生 */
export default function WordCard({
  word: w,
  settings,
  showJa = true,
  showNote = true,
  autoPlay = true,
}: {
  word: WordLike
  settings: Settings
  showJa?: boolean
  showNote?: boolean
  autoPlay?: boolean
}) {
  const [open, setOpen] = useState(false)
  const rate = RATES[settings.speed]

  useEffect(() => {
    if (autoPlay && settings.autoPlay) {
      const t = setTimeout(() => speak(w.ko, { rate }), 250)
      return () => clearTimeout(t)
    }
    // 速さを変えただけでは再生し直さない
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w.ko, autoPlay, settings.autoPlay])

  return (
    <div className="card word-card">
      <div className="ko-big">{w.ko}</div>
      <Reveal key={`k-${w.id}-${settings.showKana}`} show={settings.showKana} className="kana-big">
        {w.kana}
      </Reveal>
      {showJa && (
        <TapReveal key={`j-${w.id}`} className="ja-big">
          {w.ja}
        </TapReveal>
      )}
      {showNote && w.note && <div className="note">{w.note}</div>}
      {canSpeak ? (
        <button className="icon-play big" aria-label="再生" onClick={() => speak(w.ko, { rate })}>
          🔊
        </button>
      ) : (
        <p className="muted small">このブラウザは音声再生に対応していません</p>
      )}
      {w.grammar && (
        <>
          <button className="toggle-detail" onClick={() => setOpen(!open)}>
            {open ? '▲ 解説を閉じる' : '▼ 解説を見る'}
          </button>
          {open && (
            <div className="grammar">
              <div className="grammar-title">📘 {w.grammar.title}</div>
              <p>{w.grammar.body}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
