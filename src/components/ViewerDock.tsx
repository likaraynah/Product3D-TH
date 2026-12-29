import { IconMinus, IconPlus, IconReset, IconRotate } from './Icons'

type ViewerDockProps = {
  autoRotate: boolean
  autoRotateSpeed: number
  onToggleRotate: () => void
  onSpeedChange: (value: number) => void
  onZoomIn: () => void
  onZoomOut: () => void
  onReset: () => void
}

export function ViewerDock({
  autoRotate,
  autoRotateSpeed,
  onToggleRotate,
  onSpeedChange,
  onZoomIn,
  onZoomOut,
  onReset,
}: ViewerDockProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center px-3 md:bottom-5">
      <div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-white/50 bg-[#f6f3ee]/90 px-1.5 py-1.5 shadow-[0_10px_30px_rgb(28_25_23_/_0.12)] backdrop-blur-md">
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-white"
          onClick={onZoomOut}
          aria-label="ซูมออก Zoom out"
        >
          <IconMinus className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-white"
          onClick={onZoomIn}
          aria-label="ซูมเข้า Zoom in"
        >
          <IconPlus className="h-4 w-4" />
        </button>
        <span className="mx-0.5 h-6 w-px bg-line" aria-hidden="true" />
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-white"
          onClick={onReset}
          aria-label="รีเซ็ตกล้อง Reset camera"
        >
          <IconReset className="h-4 w-4" />
        </button>
        <button
          type="button"
          className={`grid h-10 w-10 place-items-center rounded-full transition ${
            autoRotate ? 'bg-ink text-ivory' : 'text-ink hover:bg-white'
          }`}
          onClick={onToggleRotate}
          aria-pressed={autoRotate}
          aria-label="หมุนอัตโนมัติ Auto-rotate"
        >
          <IconRotate className="h-4 w-4" />
        </button>
        <label className="hidden items-center gap-2 px-2 sm:flex">
          <span className="sr-only">ความเร็วการหมุน Rotation speed</span>
          <input
            className="range w-20"
            type="range"
            min={0.4}
            max={4}
            step={0.1}
            value={autoRotateSpeed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
            aria-label="ความเร็วการหมุน Rotation speed"
          />
        </label>
      </div>
    </div>
  )
}
