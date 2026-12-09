import type { PartOfSpeech } from '../data/scenes'

const LABEL: Record<PartOfSpeech, string> = { noun: '名詞', verb: '動詞', adj: '形容詞', expr: '表現' }

export default function PosBadge({ pos }: { pos?: PartOfSpeech }) {
  if (!pos || pos === 'expr') return null
  return <span className={`pos-badge ${pos}`}>{LABEL[pos]}</span>
}
