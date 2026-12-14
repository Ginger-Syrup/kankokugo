import { useEffect, useState } from 'react'
import { RATES, canSpeak, speak } from '../lib/speech'
import type { Settings } from '../lib/store'
import PosBadge from './PosBadge'
import TapReveal from './TapReveal'
import type { PartOfSpeech } from '../data/scenes'

type WordLike = { id: string; pos?: PartOfSpeech; ko: string; kana: string; ja: string; note?: string; grammar?: { title: string; body: string } }

/** 単語（または例文）を大きく表示するカード。表示時に自動再生 */
export default function WordCard({
  word: w,
  settings,
  showJa = true,
  showNote = true,
  autoPlay = true,
  onPrev,
  onNext,
}: {
  word: WordLike
  settings: Settings
  showJa?: boolean
  showNote?: boolean
  autoPlay?: boolean
  /** 渡すと単語の左に「‹」（前の単語へ）を出す */
  onPrev?: () => void
  /** 渡すと単語の右に「›」（次の単語へ）を出す */
  onNext?: () => void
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
      {canSpeak && (
        <button className="icon-play corner" aria-label="再生" onClick={() => speak(w.ko, { rate })}>
          🗣️
        </button>
      )}
      <PosBadge pos={w.pos} />
      {onPrev || onNext ? (
        // 左右の矢印は片方しかなくても場所を確保して、単語を中央に保つ
        <div className="ko-nav">
          <button className="word-arrow" aria-label="前の単語" onClick={onPrev} style={onPrev ? undefined : { visibility: 'hidden' }}>
            ‹
          </button>
          <div className="ko-big">{w.ko}</div>
          <button className="word-arrow" aria-label="次の単語" onClick={onNext} style={onNext ? undefined : { visibility: 'hidden' }}>
            ›
          </button>
        </div>
      ) : (
        <div className="ko-big">{w.ko}</div>
      )}
      {(w.pos === 'verb' || w.pos === 'adj') && (
        <div className="stem-line">
          原形 ＝ 語幹 <b>{w.ko.slice(0, -1)}</b> ＋ 다
        </div>
      )}
      <TapReveal key={`k-${w.id}`} className="kana-big" what="読み">
        {w.kana}
      </TapReveal>
      {showJa && (
        <TapReveal key={`j-${w.id}`} className="ja-big">
          {w.ja}
        </TapReveal>
      )}
      {showNote && w.note && <div className="note">{w.note}</div>}
      {!canSpeak && <p className="muted small">このブラウザは音声再生に対応していません</p>}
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
