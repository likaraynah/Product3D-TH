import { OrbitControls } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useImperativeHandle, useRef, type ComponentRef, type Ref } from 'react'
import * as THREE from 'three'
import type { ViewerApi } from '../types'

type OrbitControlsImpl = ComponentRef<typeof OrbitControls>

const DEFAULT_TARGET = new THREE.Vector3(0, 0.18, 0)
const DEFAULT_TARGET_TUPLE: [number, number, number] = [0, 0.18, 0]
const MIN_DISTANCE = 2.1
const MAX_DISTANCE = 7.6

function defaultPosition() {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  return mobile ? new THREE.Vector3(3.35, 1.05, 3.75) : new THREE.Vector3(2.85, 0.88, 3.15)
}

type CameraRigProps = {
  apiRef: Ref<ViewerApi>
  autoRotate: boolean
  autoRotateSpeed: number
  paused: boolean
  reducedMotion: boolean
  onInteractStart: () => void
  onInteractEnd: () => void
}

export function CameraRig({
  apiRef,
  autoRotate,
  autoRotateSpeed,
  paused,
  reducedMotion,
  onInteractStart,
  onInteractEnd,
}: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const targetDistance = useRef<number | null>(null)
  const resetting = useRef(false)
  const resumeTimer = useRef<number | null>(null)
  const homePosition = useRef(defaultPosition())

  useEffect(() => {
    homePosition.current = defaultPosition()
    camera.position.copy(homePosition.current)
    camera.lookAt(DEFAULT_TARGET)
  }, [camera])

  useImperativeHandle(apiRef, () => ({
    zoomIn() {
      const dist = camera.position.distanceTo(controls.current?.target ?? DEFAULT_TARGET)
      targetDistance.current = THREE.MathUtils.clamp(dist * 0.82, MIN_DISTANCE, MAX_DISTANCE)
      resetting.current = false
    },
    zoomOut() {
      const dist = camera.position.distanceTo(controls.current?.target ?? DEFAULT_TARGET)
      targetDistance.current = THREE.MathUtils.clamp(dist * 1.2, MIN_DISTANCE, MAX_DISTANCE)
      resetting.current = false
    },
    reset() {
      resetting.current = true
      targetDistance.current = null
    },
  }))

  useFrame((_, delta) => {
    const orbit = controls.current
    if (!orbit) return
    const t = reducedMotion ? 1 : 1 - Math.exp(-delta * 6)

    if (resetting.current) {
      camera.position.lerp(homePosition.current, t)
      orbit.target.lerp(DEFAULT_TARGET, t)
      orbit.update()
      if (camera.position.distanceTo(homePosition.current) < 0.01 && orbit.target.distanceTo(DEFAULT_TARGET) < 0.01) {
        camera.position.copy(homePosition.current)
        orbit.target.copy(DEFAULT_TARGET)
        resetting.current = false
        orbit.update()
      }
      return
    }

    if (targetDistance.current != null) {
      const offset = camera.position.clone().sub(orbit.target)
      const next = THREE.MathUtils.lerp(offset.length(), targetDistance.current, t)
      camera.position.copy(orbit.target).add(offset.setLength(next))
      orbit.update()
      if (Math.abs(next - targetDistance.current) < 0.01) {
        targetDistance.current = null
      }
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={reducedMotion ? 1 : 0.075}
      enablePan={false}
      minDistance={MIN_DISTANCE}
      maxDistance={MAX_DISTANCE}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 1.85}
      autoRotate={autoRotate && !paused}
      autoRotateSpeed={autoRotateSpeed}
      rotateSpeed={0.85}
      zoomSpeed={0.85}
      target={DEFAULT_TARGET_TUPLE}
      onStart={() => {
        if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
        resetting.current = false
        targetDistance.current = null
        onInteractStart()
      }}
      onEnd={() => {
        if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
        resumeTimer.current = window.setTimeout(() => onInteractEnd(), 900)
      }}
    />
  )
}
