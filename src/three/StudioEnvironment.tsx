import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { LightingPresetId, LightingState } from '../types'

const PRESET_TINT: Record<LightingPresetId, { key: string; fill: string; rim: string; hemiSky: string; hemiGround: string }> = {
  studio: { key: '#fff7ee', fill: '#d9e4f2', rim: '#f3efe6', hemiSky: '#f4efe6', hemiGround: '#b7b0a6' },
  daylight: { key: '#fffaf2', fill: '#cfe0f5', rim: '#ffffff', hemiSky: '#eaf2fb', hemiGround: '#c2b8aa' },
  dramatic: { key: '#ffe6c8', fill: '#6d7c96', rim: '#9eb6d8', hemiSky: '#8d97a8', hemiGround: '#3f3a36' },
  warm: { key: '#ffd7a8', fill: '#f0c9a0', rim: '#ffe8cc', hemiSky: '#f6e2c8', hemiGround: '#a88868' },
  gallery: { key: '#f4f7fb', fill: '#d5dde8', rim: '#eef3f8', hemiSky: '#e7edf4', hemiGround: '#9aa3ad' },
}

type StudioEnvironmentProps = {
  lighting: LightingState
  reducedMotion: boolean
}

export function StudioEnvironment({ lighting, reducedMotion }: StudioEnvironmentProps) {
  const key = useRef<THREE.DirectionalLight>(null)
  const fill = useRef<THREE.DirectionalLight>(null)
  const rim = useRef<THREE.DirectionalLight>(null)
  const hemi = useRef<THREE.HemisphereLight>(null)
  const renderer = useThree((state) => state.gl)
  const tint = PRESET_TINT[lighting.preset]
  const targetExposure = lighting.exposure

  const keyPosition = useMemo(() => {
    const rad = THREE.MathUtils.degToRad(lighting.keyAngle)
    return new THREE.Vector3(Math.cos(rad) * 4.2, 3.4, Math.sin(rad) * 4.2)
  }, [lighting.keyAngle])

  useFrame((_, delta) => {
    const t = reducedMotion ? 1 : 1 - Math.exp(-delta * 5)
    if (key.current) {
      key.current.intensity = THREE.MathUtils.lerp(key.current.intensity, lighting.keyIntensity, t)
      key.current.position.lerp(keyPosition, t)
      key.current.color.lerp(new THREE.Color(tint.key), t)
    }
    if (fill.current) {
      fill.current.intensity = THREE.MathUtils.lerp(fill.current.intensity, lighting.keyIntensity * 0.35, t)
      fill.current.color.lerp(new THREE.Color(tint.fill), t)
    }
    if (rim.current) {
      rim.current.intensity = THREE.MathUtils.lerp(
        rim.current.intensity,
        lighting.preset === 'dramatic' ? 1.4 : 0.7,
        t,
      )
      rim.current.color.lerp(new THREE.Color(tint.rim), t)
    }
    if (hemi.current) {
      hemi.current.intensity = THREE.MathUtils.lerp(hemi.current.intensity, 0.35 + lighting.envIntensity * 0.25, t)
      hemi.current.color.lerp(new THREE.Color(tint.hemiSky), t)
      hemi.current.groundColor.lerp(new THREE.Color(tint.hemiGround), t)
    }
    // Tone mapping lives on the WebGL renderer and is meant to be updated per frame.
    // oxlint-disable-next-line react/immutability
    renderer.toneMappingExposure = THREE.MathUtils.lerp(renderer.toneMappingExposure, targetExposure, t)
  })

  return (
    <>
      <color attach="background" args={['#ddd7cd']} />
      <hemisphereLight ref={hemi} args={[tint.hemiSky, tint.hemiGround, 0.55]} />
      <directionalLight
        ref={key}
        position={keyPosition.toArray()}
        intensity={lighting.keyIntensity}
        color={tint.key}
        castShadow={lighting.shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <directionalLight ref={fill} position={[-3.2, 1.6, -2.4]} intensity={0.45} color={tint.fill} />
      <directionalLight ref={rim} position={[0.4, 2.2, -3.6]} intensity={0.7} color={tint.rim} />

      <Environment resolution={256} environmentIntensity={lighting.envIntensity}>
        <Lightformer intensity={2.4} rotation-x={Math.PI / 2} position={[0, 4, 0]} scale={[8, 8, 1]} />
        <Lightformer intensity={1.1} position={[4, 1.2, 2]} scale={[3, 2, 1]} color={tint.key} />
        <Lightformer intensity={0.7} position={[-4, 1, -1]} scale={[3, 2, 1]} color={tint.fill} />
        <Lightformer intensity={0.9} position={[0, 1.4, -4]} scale={[6, 1.4, 1]} color={tint.rim} />
      </Environment>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.78, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#d5cfc5" roughness={0.94} metalness={0.02} />
      </mesh>
      <fog attach="fog" args={['#ddd7cd', 8, 18]} />

      {lighting.shadows ? (
        <ContactShadows
          position={[0, -0.775, 0]}
          opacity={lighting.preset === 'dramatic' ? 0.55 : 0.4}
          scale={7}
          blur={2.6}
          far={3.4}
          resolution={typeof window !== 'undefined' && window.innerWidth < 768 ? 256 : 512}
          frames={reducedMotion ? 1 : 60}
        />
      ) : null}
    </>
  )
}
