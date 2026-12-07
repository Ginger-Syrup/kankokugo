import { SPEED_LABELS, type Speed } from '../lib/speech'
import type { AppStore } from '../lib/store'

const SPEEDS: Speed[] = ['slow', 'normal', 'fast']

/** 音声の速さ切替（読み・訳は各所でタップして出し入れ） */
export default function StudyToolbar({ store }: { store: AppStore }) {
  const { speed } = store.data.settings
  return (
    <div className="toolbar">
      <span className="muted small">音声の速さ</span>
      <div className="segmented" role="group" aria-label="音声の速さ">
        {SPEEDS.map((s) => (
          <button key={s} className={speed === s ? 'on' : ''} aria-pressed={speed === s} onClick={() => store.setSettings({ speed: s })}>
            {SPEED_LABELS[s]}
          </button>
        ))}
      </div>
    </div>
  )
}
