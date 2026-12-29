import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ProductPanel } from './components/ProductPanel'
import { ViewerDock } from './components/ViewerDock'
import { COLORS, DEFAULT_LIGHTING, LIGHTING_PRESETS } from './data/product'
import { Scene } from './three/Scene'
import type { FinishId, LightingPresetId, LightingState, ViewerApi } from './types'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const apiRef = useRef<ViewerApi>(null)
  const [colorId, setColorId] = useState(COLORS[0].id)
  const [finishId, setFinishId] = useState<FinishId>('matte')
  const [cushionFinish, setCushionFinish] = useState<FinishId>('leather')
  const [lighting, setLighting] = useState<LightingState>(DEFAULT_LIGHTING)
  const [autoRotate, setAutoRotate] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [autoRotateSpeed, setAutoRotateSpeed] = useState(1.15)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const [added, setAdded] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  const color = useMemo(() => COLORS.find((item) => item.id === colorId)?.hex ?? COLORS[0].hex, [colorId])

  const onPreset = useCallback((id: LightingPresetId) => {
    setLighting({ preset: id, ...LIGHTING_PRESETS[id].values })
  }, [])

  const onLighting = useCallback((patch: Partial<LightingState>) => {
    setLighting((current) => ({ ...current, ...patch }))
  }, [])

  const onAdd = useCallback(() => {
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        apiRef.current?.zoomIn()
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault()
        apiRef.current?.zoomOut()
      } else if (event.key === 'r' || event.key === 'R' || event.key === 'Home') {
        event.preventDefault()
        apiRef.current?.reset()
      } else if (event.key === ' ') {
        event.preventDefault()
        setAutoRotate((value) => !value)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex h-dvh flex-col bg-sand text-ink md:flex-row">
      <section className="relative min-h-[48vh] flex-1 overflow-hidden bg-stage md:min-h-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,#efeae2_0%,#d8d2c8_62%,#cfc8bc_100%)]" />
        <Scene
          color={color}
          finish={finishId}
          cushionFinish={cushionFinish}
          lighting={lighting}
          autoRotate={autoRotate && !reducedMotion}
          autoRotateSpeed={autoRotateSpeed}
          paused={paused}
          reducedMotion={reducedMotion}
          apiRef={apiRef}
          onInteractStart={() => setPaused(true)}
          onInteractEnd={() => setPaused(false)}
          onReady={() => setReady(true)}
        />

        <div className="pointer-events-none absolute top-4 left-4 z-10 md:top-6 md:left-6">
          <p className="text-[11px] tracking-[0.24em] text-ink/55 uppercase">3D Viewer</p>
          <p className="mt-1 max-w-[16rem] text-xs leading-5 text-ink/70">
            ลากเพื่อหมุน · หยิกหรือเลื่อนเพื่อซูม
            <span className="hidden md:inline"> · กด R เพื่อรีเซ็ต</span>
          </p>
        </div>

        <ViewerDock
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          onToggleRotate={() => setAutoRotate((value) => !value)}
          onSpeedChange={setAutoRotateSpeed}
          onZoomIn={() => apiRef.current?.zoomIn()}
          onZoomOut={() => apiRef.current?.zoomOut()}
          onReset={() => apiRef.current?.reset()}
        />

        {!ready ? (
          <div className="absolute inset-0 z-20 grid place-items-center bg-stage/90 backdrop-blur-sm">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-ink/15 border-t-ink" />
              <p className="mt-4 font-serif text-2xl">AURA One</p>
              <p className="mt-1 text-xs tracking-[0.18em] text-muted uppercase">กำลังโหลดโมเดล</p>
            </div>
          </div>
        ) : null}
      </section>

      <aside
        className={`relative z-20 flex flex-col border-line bg-ivory shadow-[0_-12px_40px_rgb(28_25_23_/_0.08)] md:h-full md:w-[400px] md:border-l md:shadow-none lg:w-[440px] ${
          sheetOpen ? 'max-h-[72vh]' : 'max-h-[46vh]'
        } md:max-h-none`}
      >
        <button
          type="button"
          className="flex items-center justify-center py-2 md:hidden"
          onClick={() => setSheetOpen((value) => !value)}
          aria-expanded={sheetOpen}
          aria-label={sheetOpen ? 'ย่อแผงสินค้า' : 'ขยายแผงสินค้า'}
        >
          <span className="h-1.5 w-12 rounded-full bg-line" />
        </button>
        <ProductPanel
          colorId={colorId}
          finishId={finishId}
          cushionFinish={cushionFinish}
          lighting={lighting}
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          added={added}
          onColor={setColorId}
          onFinish={setFinishId}
          onCushion={setCushionFinish}
          onPreset={onPreset}
          onLighting={onLighting}
          onToggleRotate={() => setAutoRotate((value) => !value)}
          onSpeedChange={setAutoRotateSpeed}
          onAdd={onAdd}
        />
      </aside>
    </div>
  )
}
