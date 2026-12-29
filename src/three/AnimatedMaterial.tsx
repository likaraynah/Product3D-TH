import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { FinishId } from '../types'
import { FINISH_PARAMS } from './materials'

type AnimatedMaterialProps = {
  color: string
  finish: FinishId
  map?: THREE.Texture | null
  roughnessMap?: THREE.Texture | null
  sheenColor?: string
  side?: THREE.Side
}

export function AnimatedMaterial({
  color,
  finish,
  map = null,
  roughnessMap = null,
  sheenColor,
  side,
}: AnimatedMaterialProps) {
  const material = useRef<THREE.MeshPhysicalMaterial>(null)
  const targetColor = useMemo(() => new THREE.Color(color), [color])
  const targetSheen = useMemo(() => new THREE.Color(sheenColor ?? color), [sheenColor, color])

  useFrame((_, delta) => {
    const mat = material.current
    if (!mat) return
    const t = 1 - Math.exp(-delta * 7.5)
    const params = FINISH_PARAMS[finish]
    mat.color.lerp(targetColor, t)
    mat.sheenColor.lerp(targetSheen, t)
    mat.roughness = THREE.MathUtils.lerp(mat.roughness, params.roughness, t)
    mat.metalness = THREE.MathUtils.lerp(mat.metalness, params.metalness, t)
    mat.clearcoat = THREE.MathUtils.lerp(mat.clearcoat, params.clearcoat, t)
    mat.clearcoatRoughness = THREE.MathUtils.lerp(mat.clearcoatRoughness, params.clearcoatRoughness, t)
    mat.sheen = THREE.MathUtils.lerp(mat.sheen, params.sheen, t)
    mat.sheenRoughness = THREE.MathUtils.lerp(mat.sheenRoughness, params.sheenRoughness, t)
    mat.envMapIntensity = THREE.MathUtils.lerp(mat.envMapIntensity, params.envMapIntensity, t)
  })

  const initial = FINISH_PARAMS[finish]

  return (
    <meshPhysicalMaterial
      ref={material}
      color={color}
      roughness={initial.roughness}
      metalness={initial.metalness}
      clearcoat={initial.clearcoat}
      clearcoatRoughness={initial.clearcoatRoughness}
      sheen={initial.sheen}
      sheenRoughness={initial.sheenRoughness}
      sheenColor={sheenColor ?? color}
      envMapIntensity={initial.envMapIntensity}
      map={map}
      roughnessMap={roughnessMap}
      side={side}
    />
  )
}
