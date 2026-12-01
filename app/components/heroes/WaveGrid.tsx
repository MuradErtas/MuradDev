'use client'

import { useRef, useEffect } from 'react'

/* ── tunables ─────────────────────────────────────────────────── */
const DESKTOP_COLS = 40
const DESKTOP_ROWS = 28
const HORIZON = 0
const PERSPECTIVE = 1
const HEIGHT_SCALE = 0.1
const GRID_WIDTH = 3.6
const DEPTH_EXTEND = 1.16
const N_BUCKETS = 22
const MAX_RIPPLES = 6
const HIDE_BEFORE_GZ = 0.0

interface Ripple { gx: number; gz: number; t0: number; amp: number }
interface GridState {
  cols: number
  rows: number
  colsP1: number
  rowNorm: Float32Array
  colNorm: Float32Array
  rowWaveZ: Float32Array
  colWaveX: Float32Array
  heights: Float32Array
  screenX: Float32Array
  screenY: Float32Array
}

/* ── colour ramp: graphite → olive → lime → pale lime ────────── */
const RAMP = [
  { t: 0.00, r:  58, g:  62, b:  52 },
  { t: 0.30, r:  96, g: 122, b:  30 },
  { t: 0.55, r: 160, g: 205, b:  30 },
  { t: 0.78, r: 212, g: 255, b:  58 },
  { t: 1.00, r: 240, g: 255, b: 190 },
]

function rampColor(hn: number): [number, number, number] {
  hn = Math.max(0, Math.min(1, hn))
  let i = 0
  while (i < RAMP.length - 2 && RAMP[i + 1].t <= hn) i++
  const a = RAMP[i], b = RAMP[i + 1]
  const t = (hn - a.t) / (b.t - a.t)
  return [
    Math.round(a.r + t * (b.r - a.r)),
    Math.round(a.g + t * (b.g - a.g)),
    Math.round(a.b + t * (b.b - a.b)),
  ]
}

function getGridResolution(width: number): { cols: number; rows: number } {
  if (width < 640) return { cols: 30, rows: 22 }
  if (width < 1024) return { cols: 36, rows: 24 }
  return { cols: DESKTOP_COLS, rows: DESKTOP_ROWS }
}

function buildGridState(width: number): GridState {
  const { cols, rows } = getGridResolution(width)
  const colsP1 = cols + 1
  const rowsP1 = rows + 1
  const pointCount = colsP1 * rowsP1

  const colNorm = new Float32Array(colsP1)
  const rowNorm = new Float32Array(rowsP1)
  const colWaveX = new Float32Array(colsP1)
  const rowWaveZ = new Float32Array(rowsP1)

  for (let col = 0; col <= cols; col++) {
    const gx = col / cols
    colNorm[col] = gx
    colWaveX[col] = gx * Math.PI * 5
  }
  for (let row = 0; row <= rows; row++) {
    const gz = (row / rows) * DEPTH_EXTEND
    rowNorm[row] = gz
    rowWaveZ[row] = gz * Math.PI * 4
  }

  return {
    cols,
    rows,
    colsP1,
    rowNorm,
    colNorm,
    rowWaveZ,
    colWaveX,
    heights: new Float32Array(pointCount),
    screenX: new Float32Array(pointCount),
    screenY: new Float32Array(pointCount),
  }
}

export default function WaveGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const hero = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!hero || !ctx) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let mouseGX = -1, mouseGZ = -1
    let raf = 0
    let visible = true
    let previousFrame = 0
    const ripples: Ripple[] = []
    let nextRippleAt = 1.5
    const bucketSegments: number[][] = Array.from({ length: N_BUCKETS }, () => [])

    let grid = buildGridState(canvas.offsetWidth)
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      grid = buildGridState(canvas.width)
      refresh()
    }

    // Invert perspective projection: screen (sx, sy) -> grid (gx, gz)
    const screenToGrid = (clientX: number, clientY: number): [number, number] => {
      const rect = canvas.getBoundingClientRect()
      const sx = clientX - rect.left
      const sy = clientY - rect.top
      const W = canvas.width, H = canvas.height
      const gz = Math.max(0, Math.min(1, (sy / H - HORIZON) / (1 - HORIZON)))
      const perspScale = 1 / (1 + (1 - gz) * PERSPECTIVE)
      const gx = 0.5 + (sx - W / 2) / (W * GRID_WIDTH * perspScale)
      return [gx, gz]
    }

    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches || event.pointerType === 'touch') return
      const rect = hero.getBoundingClientRect()
      const [gx, gz] = screenToGrid(event.clientX, event.clientY)
      mouseGX = gx
      mouseGZ = gz
      hero.style.setProperty('--hero-x', `${100 * (event.clientX - rect.left) / rect.width}%`)
      hero.style.setProperty('--hero-y', `${100 * (event.clientY - rect.top) / rect.height}%`)
    }

    const onPointerLeave = () => {
      mouseGX = -1
      hero.style.removeProperty('--hero-x')
      hero.style.removeProperty('--hero-y')
    }

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion.matches || (event.target instanceof Element && event.target.closest('a, button'))) return
      const [gx, gz] = screenToGrid(event.clientX, event.clientY)
      ripples.push({ gx, gz, t0: performance.now() * 0.001, amp: 0.4 })
      if (ripples.length > MAX_RIPPLES) ripples.shift()
    }

    const waveHeight = (col: number, row: number, t: number): number => {
      const x = grid.colWaveX[col]
      const z = grid.rowWaveZ[row]

      const h1 = Math.sin(x * 0.7 + t * 0.85) * Math.cos(z * 0.5 - t * 0.65) * 0.42
      const h2 = Math.cos(x * 0.45 - t * 0.55 + z * 0.35) * Math.sin(z * 0.75 + t * 0.5) * 0.30
      let h = h1 + h2

      for (const rip of ripples) {
        const dt = t - rip.t0
        if (dt < 0) continue
        const dx = grid.colNorm[col] - rip.gx
        const dz = grid.rowNorm[row] - rip.gz
        const dist = Math.sqrt(dx * dx + dz * dz)
        const front = dt * 0.55
        const delta = dist - front
        const decay = Math.exp(-dt * 0.9) * Math.exp(-delta * delta * 28)
        h += rip.amp * decay * Math.sin(delta * 22)
      }

      if (mouseGX >= 0) {
        const dmx = grid.colNorm[col] - mouseGX
        const dmz = grid.rowNorm[row] - mouseGZ
        h += 0.65 * Math.exp(-(dmx * dmx + dmz * dmz) / 0.018)
      }

      return h
    }

    const draw = (time: number) => {
      const W = canvas.width, H = canvas.height
      const t = time * 0.001
      ctx.clearRect(0, 0, W, H)

      if (t > nextRippleAt) {
        ripples.push({ gx: Math.random(), gz: Math.random(), t0: t, amp: 0.28 + Math.random() * 0.38 })
        if (ripples.length > MAX_RIPPLES) ripples.shift()
        nextRippleAt = t + 1.8 + Math.random() * 2.8
      }

      for (let b = 0; b < N_BUCKETS; b++) bucketSegments[b].length = 0

      const horizonY = H * HORIZON
      const centerX = W * 0.5
      const sxWorldScale = W * GRID_WIDTH
      const syHeightScale = H * HEIGHT_SCALE

      for (let row = 0; row <= grid.rows; row++) {
        const gz = grid.rowNorm[row]
        const perspScale = 1 / (1 + (1 - gz) * PERSPECTIVE)
        const syBase = horizonY + gz * (H - horizonY)
        const sxScale = sxWorldScale * perspScale
        const syWaveScale = perspScale * syHeightScale

        for (let col = 0; col <= grid.cols; col++) {
          const idx = row * grid.colsP1 + col
          const h = waveHeight(col, row, t)
          grid.heights[idx] = h
          grid.screenX[idx] = centerX + (grid.colNorm[col] - 0.5) * sxScale
          grid.screenY[idx] = syBase - h * syWaveScale
        }
      }

      const addSegment = (hAvg: number, sx1: number, sy1: number, sx2: number, sy2: number) => {
        const hn = Math.max(0, Math.min(1, (hAvg + 1) / 2))
        const bk = Math.min(N_BUCKETS - 1, Math.floor(hn * N_BUCKETS))
        bucketSegments[bk].push(sx1, sy1, sx2, sy2)
      }

      for (let row = 0; row <= grid.rows; row++) {
        const gz = grid.rowNorm[row]
        if (gz < HIDE_BEFORE_GZ) continue
        for (let col = 0; col < grid.cols; col++) {
          const i1 = row * grid.colsP1 + col
          const i2 = i1 + 1
          addSegment(
            (grid.heights[i1] + grid.heights[i2]) * 0.5,
            grid.screenX[i1], grid.screenY[i1],
            grid.screenX[i2], grid.screenY[i2]
          )
        }
      }

      for (let col = 0; col <= grid.cols; col++) {
        for (let row = 0; row < grid.rows; row++) {
          const gz1 = grid.rowNorm[row]
          if (gz1 < HIDE_BEFORE_GZ) continue
          const i1 = row * grid.colsP1 + col
          const i2 = i1 + grid.colsP1
          addSegment(
            (grid.heights[i1] + grid.heights[i2]) * 0.5,
            grid.screenX[i1], grid.screenY[i1],
            grid.screenX[i2], grid.screenY[i2]
          )
        }
      }

      ctx.lineWidth = 0.85
      for (let b = 0; b < N_BUCKETS; b++) {
        const segs = bucketSegments[b]
        if (!segs.length) continue
        const hn = b / (N_BUCKETS - 1)
        const [r, g, bv] = rampColor(hn)
        const alpha = 0.22 + hn * 0.72
        ctx.beginPath()
        for (let i = 0; i < segs.length; i += 4) {
          ctx.moveTo(segs[i], segs[i + 1])
          ctx.lineTo(segs[i + 2], segs[i + 3])
        }
        ctx.strokeStyle = `rgba(${r},${g},${bv},${alpha})`
        ctx.stroke()
      }

    }

    const tick = (time: number) => {
      if (time - previousFrame >= (canvas.width < 640 ? 32 : 15)) {
        draw(time)
        previousFrame = time
      }
      raf = requestAnimationFrame(tick)
    }

    const refresh = () => {
      cancelAnimationFrame(raf)
      if (!visible || document.hidden || !canvas.width || !canvas.height) return
      if (reducedMotion.matches) {
        onPointerLeave()
        draw(0)
        return
      }
      previousFrame = performance.now()
      draw(previousFrame)
      raf = requestAnimationFrame(tick)
    }

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    const size = new ResizeObserver(resize)
    resize()
    viewport.observe(hero)
    size.observe(canvas)
    hero.addEventListener('pointermove', onPointerMove)
    hero.addEventListener('pointerleave', onPointerLeave)
    hero.addEventListener('pointerdown', onPointerDown)
    reducedMotion.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)

    return () => {
      cancelAnimationFrame(raf)
      viewport.disconnect()
      size.disconnect()
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
      hero.removeEventListener('pointerdown', onPointerDown)
      reducedMotion.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hero-grid"
      aria-hidden="true"
    />
  )
}
