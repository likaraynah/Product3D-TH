import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo, type Ref } from 'react'
import * as THREE from 'three'
import type { FinishId, LightingState, ViewerApi } from '../types'
import { CameraRig } from './CameraRig'
import { Headphones } from './Headphones'
import { StudioEnvironment } from './StudioEnvironment'

type SceneProps = {
  color: string
  finish: FinishId
  cushionFinish: FinishId
  lighting: LightingState
  autoRotate: boolean
  autoRotateSpeed: number
  paused: boolean
  reducedMotion: boolean
  apiRef: Ref<ViewerApi>
  onInteractStart: () => void
  onInteractEnd: () => void
  onReady: () => void
}

export function Scene({
  color,
  finish,
  cushionFinish,
  lighting,
  autoRotate,
  autoRotateSpeed,
  paused,
  reducedMotion,
  apiRef,
  onInteractStart,
  onInteractEnd,
  onReady,
}: SceneProps) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  const dpr = useMemo<[number, number]>(() => (mobile ? [1, 1.25] : [1, 1.75]), [mobile])
  const cameraPosition: [number, number, number] = mobile ? [3.35, 1.05, 3.75] : [2.85, 0.88, 3.15]

  return (
    <Canvas
      className="viewer-canvas"
      shadows={lighting.shadows}
      dpr={dpr}
      camera={{ position: cameraPosition, fov: mobile ? 34 : 30, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = lighting.exposure
        onReady()
      }}
    >
      <Suspense fallback={null}>
        <StudioEnvironment lighting={lighting} reducedMotion={reducedMotion} />
        <Headphones color={color} finish={finish} cushionFinish={cushionFinish} />
        <CameraRig
          apiRef={apiRef}
          autoRotate={autoRotate}
          autoRotateSpeed={autoRotateSpeed}
          paused={paused}
          reducedMotion={reducedMotion}
          onInteractStart={onInteractStart}
          onInteractEnd={onInteractEnd}
        />
      </Suspense>
    </Canvas>
  )
}
