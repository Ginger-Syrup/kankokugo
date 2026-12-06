import type { Nav } from '../App'
import {
  aspiratedConsonants,
  basicConsonants,
  basicVowels,
  compoundVowels,
  tenseConsonants,
  type Jamo,
} from '../data/hangul'
import { RATES, speak } from '../lib/speech'

function Grid({ title, items }: { title: string; items: Jamo[] }) {
  return (
    <section>
      <h2 className="section-title">{title}</h2>
      <div className="jamo-grid">
        {items.map((j) => (
          <button key={j.jamo} className="jamo" onClick={() => speak(j.sample, { rate: RATES.slow })}>
            <span className="jamo-char">{j.jamo}</span>
            <span className="jamo-sample">{j.sample}</span>
            <span className="jamo-kana">{j.kana}</span>
            {j.hint && <span className="jamo-hint">{j.hint}</span>}
          </button>
        ))}
      </div>
    </section>
  )
}

export default function HangulChart({ nav }: { nav: Nav }) {
  return (
    <div className="stack">
      <button className="back" onClick={() => nav({ name: 'home' })}>
        ‹ ホーム
      </button>
      <h1>ハングル文字表</h1>
      <div className="card small">
        ハングルは「子音＋母音」を組み合わせて1文字になります。例：ㅎ(h)＋ㅏ(a)＝하(ハ)。
        下に付く子音は「パッチム」と呼び、한＝ㅎ＋ㅏ＋ㄴ(ハン)。タップすると発音を聞けます。
      </div>
      <Grid title="基本の子音" items={basicConsonants} />
      <Grid title="激音（息を強く）" items={aspiratedConsonants} />
      <Grid title="濃音（詰まる音）" items={tenseConsonants} />
      <Grid title="基本の母音" items={basicVowels} />
      <Grid title="組み合わせの母音" items={compoundVowels} />
    </div>
  )
}
