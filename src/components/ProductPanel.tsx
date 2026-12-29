import { COLORS, FINISHES, LIGHTING_PRESETS, PRODUCT, formatPrice } from '../data/product'
import type { FinishId, LightingPresetId, LightingState } from '../types'
import { IconBag, IconCheck } from './Icons'

type ProductPanelProps = {
  colorId: string
  finishId: FinishId
  cushionFinish: FinishId
  lighting: LightingState
  autoRotate: boolean
  autoRotateSpeed: number
  added: boolean
  onColor: (id: string) => void
  onFinish: (id: FinishId) => void
  onCushion: (id: FinishId) => void
  onPreset: (id: LightingPresetId) => void
  onLighting: (patch: Partial<LightingState>) => void
  onToggleRotate: () => void
  onSpeedChange: (value: number) => void
  onAdd: () => void
}

export function ProductPanel({
  colorId,
  finishId,
  cushionFinish,
  lighting,
  autoRotate,
  autoRotateSpeed,
  added,
  onColor,
  onFinish,
  onCushion,
  onPreset,
  onLighting,
  onToggleRotate,
  onSpeedChange,
  onAdd,
}: ProductPanelProps) {
  const color = COLORS.find((item) => item.id === colorId) ?? COLORS[0]

  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-line/80 px-5 py-4 md:px-7 md:py-6">
        <p className="text-[11px] font-medium tracking-[0.22em] text-muted uppercase">{PRODUCT.brand} Studio</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-[2rem] leading-none tracking-tight md:text-[2.45rem]">{PRODUCT.name}</h1>
            <p className="mt-1 text-sm text-muted">{PRODUCT.nameTh} · หูฟังไร้สาย</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-medium tabular-nums">{formatPrice(PRODUCT.price)}</p>
            <p className="text-xs text-muted line-through tabular-nums">{formatPrice(PRODUCT.compareAt)}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{PRODUCT.descriptionTh}</p>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 md:px-7">
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-sm font-medium">สี · Color</h2>
            <p className="text-xs text-muted">
              {color.nameTh} · {color.nameEn}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5" role="listbox" aria-label="เลือกสี">
            {COLORS.map((item) => {
              const selected = item.id === colorId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  aria-label={`${item.nameTh} ${item.nameEn}`}
                  onClick={() => onColor(item.id)}
                  className={`h-9 w-9 rounded-full border transition ${
                    selected ? 'border-ink ring-2 ring-ink/20 ring-offset-2 ring-offset-ivory' : 'border-black/10'
                  }`}
                  style={{ background: item.hex }}
                />
              )
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium">วัสดุตัวเครื่อง · Finish</h2>
          <div className="flex flex-wrap gap-2">
            {FINISHES.map((item) => {
              const selected = item.id === finishId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onFinish(item.id)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    selected ? 'border-ink bg-ink text-ivory' : 'border-line bg-white/60 text-ink hover:border-ink/40'
                  }`}
                >
                  {item.nameTh}
                  <span className="ml-1 text-[10px] opacity-70">{item.nameEn}</span>
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium">วัสดุเบาะ · Cushion</h2>
          <div className="flex flex-wrap gap-2">
            {FINISHES.filter((item) => item.id === 'leather' || item.id === 'fabric' || item.id === 'matte').map((item) => {
              const selected = item.id === cushionFinish
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onCushion(item.id)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    selected ? 'border-ink bg-ink text-ivory' : 'border-line bg-white/60 text-ink hover:border-ink/40'
                  }`}
                >
                  {item.nameTh}
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium">แสง · Lighting</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {(Object.keys(LIGHTING_PRESETS) as LightingPresetId[]).map((id) => {
              const preset = LIGHTING_PRESETS[id]
              const selected = lighting.preset === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onPreset(id)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    selected ? 'border-ink bg-ink text-ivory' : 'border-line bg-white/60 hover:border-ink/40'
                  }`}
                >
                  {preset.nameTh}
                </button>
              )
            })}
          </div>

          <div className="space-y-3.5">
            <Slider
              label="ความเข้มสภาพแวดล้อม"
              hint="Environment"
              min={0.2}
              max={1.8}
              step={0.05}
              value={lighting.envIntensity}
              onChange={(envIntensity) => onLighting({ envIntensity })}
            />
            <Slider
              label="ความเข้มแสงหลัก"
              hint="Key light"
              min={0.2}
              max={2.6}
              step={0.05}
              value={lighting.keyIntensity}
              onChange={(keyIntensity) => onLighting({ keyIntensity })}
            />
            <Slider
              label="มุมแสง"
              hint="Angle"
              min={0}
              max={360}
              step={1}
              value={lighting.keyAngle}
              onChange={(keyAngle) => onLighting({ keyAngle })}
            />
            <Slider
              label="ค่าแสง"
              hint="Exposure"
              min={0.6}
              max={1.6}
              step={0.02}
              value={lighting.exposure}
              onChange={(exposure) => onLighting({ exposure })}
            />
            <label className="flex items-center justify-between gap-3 text-sm">
              <span>
                เงาบนพื้น <span className="text-muted">Shadow</span>
              </span>
              <input
                type="checkbox"
                checked={lighting.shadows}
                onChange={(event) => onLighting({ shadows: event.target.checked })}
                className="h-4 w-4 accent-ink"
              />
            </label>
          </div>
        </section>

        <section className="md:hidden">
          <h2 className="mb-3 text-sm font-medium">การหมุน · Rotation</h2>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleRotate}
              aria-pressed={autoRotate}
              className={`rounded-full border px-3 py-1.5 text-xs ${
                autoRotate ? 'border-ink bg-ink text-ivory' : 'border-line'
              }`}
            >
              หมุนอัตโนมัติ
            </button>
            <input
              className="range max-w-[140px]"
              type="range"
              min={0.4}
              max={4}
              step={0.1}
              value={autoRotateSpeed}
              onChange={(event) => onSpeedChange(Number(event.target.value))}
              aria-label="ความเร็วการหมุน"
            />
          </div>
        </section>

        <ul className="grid grid-cols-1 gap-2 text-xs text-muted sm:grid-cols-3 md:grid-cols-1">
          {PRODUCT.highlights.map((item) => (
            <li key={item.en} className="rounded-2xl border border-line/80 bg-white/50 px-3 py-2">
              {item.th}
              <span className="mt-0.5 block text-[10px] tracking-wide uppercase opacity-70">{item.en}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line/80 bg-ivory/90 px-5 py-4 md:px-7">
        <button
          type="button"
          onClick={onAdd}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-ivory transition hover:bg-black active:scale-[0.99]"
        >
          {added ? <IconCheck className="h-4 w-4" /> : <IconBag className="h-4 w-4" />}
          {added ? 'เพิ่มแล้ว · Added' : 'ใส่ตะกร้า · Add to cart'}
        </button>
        <p className="mt-2 text-center text-[11px] text-muted">ตัวอย่างร้านค้า ไม่มีการชำระเงินจริง · Demo only</p>
      </div>
    </div>
  )
}

function Slider({
  label,
  hint,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string
  hint: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between text-xs">
        <span>
          {label} <span className="text-muted">{hint}</span>
        </span>
        <span className="tabular-nums text-muted">{Number.isInteger(step) ? value : value.toFixed(2)}</span>
      </span>
      <input
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}
