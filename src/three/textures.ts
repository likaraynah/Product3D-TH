import * as THREE from 'three'

function canvasTexture(draw: (ctx: CanvasRenderingContext2D, size: number) => void, size = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas 2D is unavailable')
  }
  draw(ctx, size)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.needsUpdate = true
  return texture
}

export function createGrillTexture() {
  return canvasTexture((ctx, size) => {
    ctx.fillStyle = '#141416'
    ctx.fillRect(0, 0, size, size)
    const cx = size / 2
    const cy = size / 2
    const radius = size * 0.46
    for (let y = 10; y < size; y += 11) {
      for (let x = 10; x < size; x += 11) {
        const dx = x - cx
        const dy = y - cy
        if (dx * dx + dy * dy > radius * radius) continue
        const shade = 42 + ((x * 13 + y * 7) % 18)
        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 2})`
        ctx.beginPath()
        ctx.arc(x, y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const gradient = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius)
    gradient.addColorStop(0, 'rgba(255,255,255,0.05)')
    gradient.addColorStop(1, 'rgba(0,0,0,0.35)')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, Math.PI * 2)
    ctx.fill()
  })
}

export function createLogoTexture() {
  return canvasTexture((ctx, size) => {
    ctx.clearRect(0, 0, size, size)
    ctx.fillStyle = '#d9cbb6'
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size * 0.42, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#b7a78f'
    ctx.lineWidth = 10
    ctx.stroke()
    ctx.fillStyle = '#2a2622'
    ctx.font = `600 ${size * 0.42}px "Cormorant Garamond", serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('A', size / 2, size / 2 + size * 0.03)
  }, 256)
}

export function createLeatherTexture() {
  return canvasTexture((ctx, size) => {
    ctx.fillStyle = '#8a8178'
    ctx.fillRect(0, 0, size, size)
    for (let i = 0; i < 1800; i += 1) {
      const x = Math.random() * size
      const y = Math.random() * size
      const a = 0.04 + Math.random() * 0.08
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`
      ctx.fillRect(x, y, 1.4, 1.4)
    }
  }, 256)
}
