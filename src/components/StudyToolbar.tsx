import { SPEED_LABELS, type Speed } from '../lib/speech'
import type { AppStore } from '../lib/store'

const SPEEDS: Speed[] = ['slow', 'normal', 'fast']

/** 読みの表示切替と音声の速さ切替（訳は各所でタップ切替） */
export default function StudyToolbar({ store }: { store: AppStore }) {
  const { showKana, speed } = store.data.settings
  return (
    <div className="toolbar">
      <div className="chip-group" role="group" aria-label="表示">
        <button
          className={`chip ${showKana ? 'on' : ''}`}
          aria-pressed={showKana}
          onClick={() => store.setSettings({ showKana: !showKana })}
        >
          読み
        </button>
      </div>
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
