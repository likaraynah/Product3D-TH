import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import type { FinishId } from '../types'
import { AnimatedMaterial } from './AnimatedMaterial'
import { shadeHex } from './materials'
import { createGrillTexture, createLeatherTexture, createLogoTexture } from './textures'

type HeadphonesProps = {
  color: string
  finish: FinishId
  cushionFinish: FinishId
}

function makeBandCurve() {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.8, 0.08, 0),
      new THREE.Vector3(-0.72, 0.58, 0.01),
      new THREE.Vector3(-0.38, 1.02, 0.015),
      new THREE.Vector3(0, 1.16, 0.01),
      new THREE.Vector3(0.38, 1.02, 0.015),
      new THREE.Vector3(0.72, 0.58, 0.01),
      new THREE.Vector3(0.8, 0.08, 0),
    ],
    false,
    'catmullrom',
    0.28,
  )
}

function makePadCurve() {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-0.58, 0.58, -0.012),
      new THREE.Vector3(-0.3, 0.92, -0.02),
      new THREE.Vector3(0, 1.04, -0.024),
      new THREE.Vector3(0.3, 0.92, -0.02),
      new THREE.Vector3(0.58, 0.58, -0.012),
    ],
    false,
    'catmullrom',
    0.3,
  )
}

function sweepEllipse(
  curve: THREE.Curve<THREE.Vector3>,
  radiusX: number,
  radiusY: number,
  tubular = 96,
  radial = 20,
) {
  const frames = curve.computeFrenetFrames(tubular, false)
  const positions: number[] = []
  const normals: number[] = []
  const uvs: number[] = []
  const indices: number[] = []

  for (let i = 0; i <= tubular; i += 1) {
    const point = curve.getPointAt(i / tubular)
    const normal = frames.normals[i]
    const binormal = frames.binormals[i]
    for (let j = 0; j <= radial; j += 1) {
      const v = (j / radial) * Math.PI * 2
      const cx = Math.cos(v)
      const cy = Math.sin(v)
      const nx = normal.x * cx * radiusY + binormal.x * cy * radiusX
      const ny = normal.y * cx * radiusY + binormal.y * cy * radiusX
      const nz = normal.z * cx * radiusY + binormal.z * cy * radiusX
      const nLen = Math.hypot(nx, ny, nz) || 1
      positions.push(
        point.x + normal.x * cx * radiusY + binormal.x * cy * radiusX,
        point.y + normal.y * cx * radiusY + binormal.y * cy * radiusX,
        point.z + normal.z * cx * radiusY + binormal.z * cy * radiusX,
      )
      normals.push(nx / nLen, ny / nLen, nz / nLen)
      uvs.push(i / tubular, j / radial)
    }
  }

  const stride = radial + 1
  for (let i = 0; i < tubular; i += 1) {
    for (let j = 0; j < radial; j += 1) {
      const a = i * stride + j
      const b = (i + 1) * stride + j
      const c = (i + 1) * stride + j + 1
      const d = i * stride + j + 1
      indices.push(a, b, d, b, c, d)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function EarCup({
  side,
  color,
  finish,
  cushionFinish,
  grill,
  logo,
  leather,
}: {
  side: -1 | 1
  color: string
  finish: FinishId
  cushionFinish: FinishId
  grill: THREE.Texture
  logo: THREE.Texture
  leather: THREE.Texture
}) {
  const shell = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.001, -0.02),
      new THREE.Vector2(0.3, -0.02),
      new THREE.Vector2(0.345, 0.01),
      new THREE.Vector2(0.358, 0.07),
      new THREE.Vector2(0.352, 0.15),
      new THREE.Vector2(0.318, 0.215),
      new THREE.Vector2(0.24, 0.255),
      new THREE.Vector2(0.1, 0.272),
      new THREE.Vector2(0.001, 0.276),
    ]
    return new THREE.LatheGeometry(pts, 72)
  }, [])

  const cushionColor = shadeHex(color, color === '#e6ddd0' || color === '#c4b49a' ? -32 : -8)
  const ringColor = finish === 'metal' ? shadeHex(color, 18) : '#d5cdc1'

  return (
    <group
      position={[side * 0.8, -0.08, 0]}
      rotation={[0, 0, side === 1 ? -Math.PI / 2 : Math.PI / 2]}
      scale={[1, 1, 1.16]}
    >
      <mesh geometry={shell} castShadow receiveShadow>
        <AnimatedMaterial color={color} finish={finish} />
      </mesh>

      <mesh position={[0, 0.278, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.352, 64]} />
        <meshPhysicalMaterial color={ringColor} roughness={0.22} metalness={0.88} />
      </mesh>

      <mesh position={[0, 0.279, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.118, 48]} />
        <meshPhysicalMaterial map={logo} roughness={0.32} metalness={0.45} transparent />
      </mesh>

      <mesh position={[0, -0.022, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.292, 48]} />
        <meshPhysicalMaterial map={grill} roughness={0.5} metalness={0.28} />
      </mesh>

      <mesh position={[0, -0.055, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.268, 0.078, 20, 56]} />
        <AnimatedMaterial
          color={cushionColor}
          finish={cushionFinish}
          roughnessMap={cushionFinish === 'leather' || cushionFinish === 'fabric' ? leather : null}
        />
      </mesh>

      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.2, 40]} />
        <meshPhysicalMaterial color="#161618" roughness={0.9} metalness={0.04} />
      </mesh>

      {side === 1 ? (
        <group position={[0.0, 0.12, 0.355]} scale={[1, 1, 1 / 1.16]}>
          <mesh position={[0, 0.03, 0]} castShadow>
            <boxGeometry args={[0.072, 0.016, 0.02]} />
            <meshPhysicalMaterial color="#d8d0c4" roughness={0.24} metalness={0.9} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.048, 0.012, 0.016]} />
            <meshPhysicalMaterial color="#d8d0c4" roughness={0.24} metalness={0.9} />
          </mesh>
          <mesh position={[0, -0.028, 0]}>
            <cylinderGeometry args={[0.011, 0.011, 0.012, 16]} />
            <meshPhysicalMaterial
              color="#8fd4ad"
              roughness={0.28}
              metalness={0.15}
              emissive="#1d6a43"
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, -0.01, 0.34]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1 / 1.16]}>
          <boxGeometry args={[0.05, 0.016, 0.018]} />
          <meshPhysicalMaterial color="#2a2a2c" roughness={0.4} metalness={0.5} />
        </mesh>
      )}
    </group>
  )
}

function Yoke({ side }: { side: -1 | 1 }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(side * 0.78, 0.2, 0),
        new THREE.Vector3(side * 0.84, 0.08, 0.01),
        new THREE.Vector3(side * 0.82, -0.02, 0),
      ],
      false,
      'catmullrom',
      0.2,
    )
    return new THREE.TubeGeometry(curve, 24, 0.022, 12, false)
  }, [side])

  return (
    <group>
      <mesh geometry={geometry} castShadow>
        <meshPhysicalMaterial color="#cfc6b8" roughness={0.22} metalness={0.92} />
      </mesh>
      <mesh position={[side * 0.79, 0.16, 0]} rotation={[0, 0, side * 0.4]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.055, 20]} />
        <meshPhysicalMaterial color="#ddd4c7" roughness={0.18} metalness={0.95} />
      </mesh>
      <mesh position={[side * 0.8, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.034, 0.034, 0.07, 20]} />
        <meshPhysicalMaterial color="#d5cdc1" roughness={0.2} metalness={0.94} />
      </mesh>
    </group>
  )
}

export function Headphones({ color, finish, cushionFinish }: HeadphonesProps) {
  const grill = useMemo(() => createGrillTexture(), [])
  const logo = useMemo(() => createLogoTexture(), [])
  const leather = useMemo(() => createLeatherTexture(), [])

  useEffect(() => {
    return () => {
      grill.dispose()
      logo.dispose()
      leather.dispose()
    }
  }, [grill, logo, leather])

  const band = useMemo(() => sweepEllipse(makeBandCurve(), 0.112, 0.03, 110, 22), [])
  const pad = useMemo(() => sweepEllipse(makePadCurve(), 0.08, 0.022, 72, 18), [])
  const cushionColor = shadeHex(color, color === '#e6ddd0' || color === '#c4b49a' ? -28 : -6)

  return (
    <group position={[0, -0.18, 0]}>
      <mesh geometry={band} castShadow>
        <AnimatedMaterial color={color} finish={finish} />
      </mesh>
      <mesh geometry={pad} castShadow>
        <AnimatedMaterial
          color={cushionColor}
          finish={cushionFinish}
          roughnessMap={cushionFinish === 'leather' || cushionFinish === 'fabric' ? leather : null}
        />
      </mesh>

      <Yoke side={-1} />
      <Yoke side={1} />
      <EarCup
        side={-1}
        color={color}
        finish={finish}
        cushionFinish={cushionFinish}
        grill={grill}
        logo={logo}
        leather={leather}
      />
      <EarCup
        side={1}
        color={color}
        finish={finish}
        cushionFinish={cushionFinish}
        grill={grill}
        logo={logo}
        leather={leather}
      />
    </group>
  )
}
