import { useState } from 'react'
import type { GrammarPoint, Sentence } from '../data/scenes'
import { RATES, speak } from '../lib/speech'
import type { Settings } from '../lib/store'
import GrammarSheet from './GrammarSheet'
import Reveal from './Reveal'

type Segment = { text: string; point?: GrammarPoint }

/** points を文中で前から順に探して、ハングルを区切る */
export function splitByPoints(ko: string, points: GrammarPoint[] = []): Segment[] {
  const out: Segment[] = []
  let cursor = 0
  for (const p of points) {
    const at = ko.indexOf(p.match, cursor)
    if (at < 0) continue
    if (at > cursor) out.push({ text: ko.slice(cursor, at) })
    out.push({ text: p.match, point: p })
    cursor = at + p.match.length
  }
  if (cursor < ko.length) out.push({ text: ko.slice(cursor) })
  return out
}

/** 区切りをスペース単位（文節）にまとめ直す。文節の途中で改行されないようにするため */
function toEojeol(segments: Segment[]): Segment[][] {
  const words: Segment[][] = [[]]
  for (const seg of segments) {
    const pieces = seg.text.split(' ')
    pieces.forEach((piece, k) => {
      if (k > 0) words.push([])
      if (piece) words[words.length - 1].push({ text: piece, point: seg.point })
    })
  }
  return words.filter((w) => w.length > 0)
}

/** 例文1つ：ハングル（文法ポイントはタップで解説）、読み、訳、再生 */
export default function SentenceCard({
  sentence: s,
  settings,
  big = false,
  showJa = true,
  label,
  onOpenTopic,
}: {
  sentence: Sentence
  settings: Settings
  big?: boolean
  /** false のときは訳の行そのものを出さない（テストの答え表示用） */
  showJa?: boolean
  label?: string
  onOpenTopic?: (id: string) => void
}) {
  const [open, setOpen] = useState<GrammarPoint | null>(null)
  const segments = splitByPoints(s.ko, s.points)

  return (
    <div className={`card sentence-card ${big ? 'big' : ''}`}>
      <div className="sentence-head">
        {label && <span className="sentence-label">{label}</span>}
        <button className="icon-play" aria-label="再生" onClick={() => speak(s.ko, { rate: RATES[settings.speed] })}>
          🔊
        </button>
      </div>
      <div className="sentence-ko">
        {toEojeol(segments).map((parts, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span className="eojeol">
              {parts.map((seg, j) =>
                seg.point ? (
                  <button key={j} className="point" onClick={() => setOpen(seg.point!)}>
                    {seg.text}
                  </button>
                ) : (
                  <span key={j}>{seg.text}</span>
                ),
              )}
            </span>
          </span>
        ))}
      </div>
      <Reveal key={`k-${s.id}-${settings.showKana}`} show={settings.showKana} className="sentence-kana">
        {s.kana}
      </Reveal>
      {showJa && (
        <Reveal key={`j-${s.id}-${settings.showJa}`} show={settings.showJa} className="sentence-ja">
          {s.ja}
        </Reveal>
      )}
      {open && <GrammarSheet point={open} onClose={() => setOpen(null)} onOpenTopic={onOpenTopic} />}
    </div>
  )
}
