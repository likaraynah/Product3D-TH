import type { FinishId } from '../types'

export type FinishParams = {
  roughness: number
  metalness: number
  clearcoat: number
  clearcoatRoughness: number
  sheen: number
  sheenRoughness: number
  envMapIntensity: number
}

export const FINISH_PARAMS: Record<FinishId, FinishParams> = {
  matte: {
    roughness: 0.74,
    metalness: 0.04,
    clearcoat: 0.04,
    clearcoatRoughness: 0.7,
    sheen: 0.08,
    sheenRoughness: 0.8,
    envMapIntensity: 0.7,
  },
  glossy: {
    roughness: 0.16,
    metalness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    sheen: 0.05,
    sheenRoughness: 0.4,
    envMapIntensity: 1.25,
  },
  metal: {
    roughness: 0.22,
    metalness: 0.96,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18,
    sheen: 0,
    sheenRoughness: 0.5,
    envMapIntensity: 1.4,
  },
  leather: {
    roughness: 0.52,
    metalness: 0.03,
    clearcoat: 0.28,
    clearcoatRoughness: 0.42,
    sheen: 0.35,
    sheenRoughness: 0.55,
    envMapIntensity: 0.85,
  },
  fabric: {
    roughness: 0.9,
    metalness: 0,
    clearcoat: 0,
    clearcoatRoughness: 1,
    sheen: 0.85,
    sheenRoughness: 0.7,
    envMapIntensity: 0.55,
  },
}

export function shadeHex(hex: string, amount: number) {
  const n = hex.replace('#', '')
  const num = Number.parseInt(n, 16)
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + amount))
  const b = Math.min(255, Math.max(0, (num & 255) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
