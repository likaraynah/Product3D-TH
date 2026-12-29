import type { ColorOption, FinishOption, LightingPresetId, LightingState } from '../types'

export const PRODUCT = {
  brand: 'AURA',
  name: 'AURA One',
  nameTh: 'ออร่า วัน',
  sku: 'AU-ONE-01',
  price: 12900,
  compareAt: 14900,
  currency: 'THB',
  rating: 4.8,
  reviews: 214,
  descriptionTh:
    'หูฟังไร้สายสตูดิโอ ออกแบบให้เงียบ สบาย และละเอียดทุกช่วงเสียง โครงอะลูมิเนียมบาง เบาะหนังนุ่ม และไดรเวอร์ 40 มม. สำหรับการฟังทั้งวัน',
  descriptionEn: 'Studio wireless headphones with a slim aluminium frame, soft cushions, and 40 mm drivers.',
  highlights: [
    { th: 'ตัดเสียงรบกวนแบบปรับได้', en: 'Adaptive ANC' },
    { th: 'แบตเตอรี่ 38 ชั่วโมง', en: '38-hour battery' },
    { th: 'พับเก็บในเคสผ้า', en: 'Folds into a cloth case' },
  ],
}

export const COLORS: ColorOption[] = [
  { id: 'midnight', nameTh: 'ดำมิดไนท์', nameEn: 'Midnight', hex: '#1c1c1f' },
  { id: 'ivory', nameTh: 'งาช้าง', nameEn: 'Ivory', hex: '#e6ddd0' },
  { id: 'sage', nameTh: 'เซจ', nameEn: 'Sage', hex: '#7b8a74' },
  { id: 'navy', nameTh: 'กรมท่า', nameEn: 'Navy', hex: '#243049' },
  { id: 'burgundy', nameTh: 'เบอร์กันดี', nameEn: 'Burgundy', hex: '#6d3140' },
  { id: 'champagne', nameTh: 'แชมเปญ', nameEn: 'Champagne', hex: '#c4b49a' },
]

export const FINISHES: FinishOption[] = [
  { id: 'matte', nameTh: 'ด้าน', nameEn: 'Matte' },
  { id: 'glossy', nameTh: 'เงา', nameEn: 'Glossy' },
  { id: 'metal', nameTh: 'โลหะ', nameEn: 'Metal' },
  { id: 'leather', nameTh: 'หนัง', nameEn: 'Leather' },
  { id: 'fabric', nameTh: 'ผ้า', nameEn: 'Fabric' },
]

export const LIGHTING_PRESETS: Record<
  LightingPresetId,
  { nameTh: string; nameEn: string; values: Omit<LightingState, 'preset'> }
> = {
  studio: {
    nameTh: 'สตูดิโอ',
    nameEn: 'Studio',
    values: { envIntensity: 1.05, keyIntensity: 1.35, keyAngle: 42, shadows: true, exposure: 1.05 },
  },
  daylight: {
    nameTh: 'กลางวัน',
    nameEn: 'Daylight',
    values: { envIntensity: 1.2, keyIntensity: 1.55, keyAngle: 28, shadows: true, exposure: 1.12 },
  },
  dramatic: {
    nameTh: 'ดรามาติก',
    nameEn: 'Dramatic',
    values: { envIntensity: 0.55, keyIntensity: 2.1, keyAngle: 68, shadows: true, exposure: 0.92 },
  },
  warm: {
    nameTh: 'โทนอุ่น',
    nameEn: 'Warm',
    values: { envIntensity: 0.95, keyIntensity: 1.4, keyAngle: 36, shadows: true, exposure: 1.08 },
  },
  gallery: {
    nameTh: 'แกลเลอรี',
    nameEn: 'Gallery',
    values: { envIntensity: 0.85, keyIntensity: 0.9, keyAngle: 18, shadows: true, exposure: 1.0 },
  },
}

export const DEFAULT_LIGHTING: LightingState = {
  preset: 'studio',
  ...LIGHTING_PRESETS.studio.values,
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  }).format(value)
}
