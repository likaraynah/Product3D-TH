export type FinishId = 'matte' | 'glossy' | 'metal' | 'leather' | 'fabric'

export type LightingPresetId = 'studio' | 'daylight' | 'dramatic' | 'warm' | 'gallery'

export type ColorOption = {
  id: string
  nameTh: string
  nameEn: string
  hex: string
}

export type FinishOption = {
  id: FinishId
  nameTh: string
  nameEn: string
}

export type LightingState = {
  preset: LightingPresetId
  envIntensity: number
  keyIntensity: number
  keyAngle: number
  shadows: boolean
  exposure: number
}

export type ViewerApi = {
  zoomIn: () => void
  zoomOut: () => void
  reset: () => void
}
