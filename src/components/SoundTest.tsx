import { useState } from 'react'
import { canSpeak, speak, voiceInfo } from '../lib/speech'

/** スマホで音が鳴らないときの切り分け用 */
export default function SoundTest() {
  const [log, setLog] = useState<string[]>([])
  const add = (s: string) => setLog((l) => [...l, s])

  const run = () => {
    setLog([])
    if (!canSpeak) {
      add('× このブラウザは音声合成に非対応')
      return
    }
    const info = voiceInfo()
    add(`声の数: ${info.total}`)
    add(info.ko.length ? `韓国語の声: ${info.ko.join(', ')}` : '× 韓国語の声が見つからない')
    add('再生を開始…')
    const timer = setTimeout(() => add('× 3秒たっても再生が始まらない'), 3000)
    speak('안녕하세요', false, {
      onStart: () => {
        clearTimeout(timer)
        add('○ 再生が始まった（聞こえなければ消音スイッチや音量を確認）')
      },
      onEnd: () => add('○ 再生が終わった'),
      onError: (m) => {
        clearTimeout(timer)
        add(`× エラー: ${m}`)
      },
    })
  }

  return (
    <div className="sound-test">
      <button className="btn" onClick={run}>
        🔈 音声テスト
      </button>
      {log.length > 0 && (
        <ul className="sound-log">
          {log.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
