// Generates the project cover images in public/projects/*.svg.
// Run with: node scripts/generate-covers.mjs
// Every cover shares one art direction: graphite canvas, dot grid, lime signal colour.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'projects')
mkdirSync(OUT, { recursive: true })

const W = 1600
const H = 1000
const C = {
  bg: '#0c0c0e',
  panel: '#141417',
  panel2: '#1a1a1e',
  line: '#2a2a30',
  dim: '#55555e',
  muted: '#8d8b85',
  text: '#ece9e2',
  lime: '#d4ff3a',
  limeDim: '#7c9a1c',
  coral: '#ff6a45',
}
const MONO = `ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace`
const SANS = `'Inter Tight', Inter, 'Helvetica Neue', Arial, sans-serif`

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const f = n => Math.round(n * 10) / 10
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function frame(id, body, { label, tag }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(label)}">
<defs>
  <pattern id="dots-${id}" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.1" fill="${C.line}"/></pattern>
  <radialGradient id="glow-${id}" cx="78%" cy="8%" r="70%"><stop offset="0" stop-color="${C.lime}" stop-opacity=".16"/><stop offset="1" stop-color="${C.lime}" stop-opacity="0"/></radialGradient>
  <linearGradient id="fade-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.lime}" stop-opacity=".35"/><stop offset="1" stop-color="${C.lime}" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#dots-${id})"/>
<rect width="${W}" height="${H}" fill="url(#glow-${id})"/>
${body}
<g font-family="${MONO}" font-size="22" letter-spacing="3" fill="${C.muted}">
  <text x="72" y="${H - 56}">${esc(tag.toUpperCase())}</text>
  <text x="${W - 72}" y="${H - 56}" text-anchor="end">MURADERTAS.DEV</text>
</g>
</svg>
`
}

function windowChrome(x, y, w, h, title, right = '') {
  return `<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>
  <path d="M${x} ${y + 58}h${w}" stroke="${C.line}" stroke-width="2"/>
  <circle cx="${x + 30}" cy="${y + 29}" r="7" fill="${C.line}"/><circle cx="${x + 54}" cy="${y + 29}" r="7" fill="${C.line}"/><circle cx="${x + 78}" cy="${y + 29}" r="7" fill="${C.line}"/>
  <text x="${x + 108}" y="${y + 37}" font-family="${MONO}" font-size="21" fill="${C.muted}" letter-spacing="1">${esc(title)}</text>
  ${right ? `<text x="${x + w - 28}" y="${y + 37}" font-family="${MONO}" font-size="19" fill="${C.lime}" text-anchor="end" letter-spacing="2">${esc(right)}</text>` : ''}
</g>`
}

/* ── 1. Market maker: order book depth + quoted mid-price ───────────── */
function market() {
  const r = rng(7)
  const x0 = 120, y0 = 110, w = 1360, h = 740
  let s = windowChrome(x0, y0, w, h, 'mm-sim · BTC-SIM / USD', '● LIVE')
  // price chart
  const cx = x0 + 50, cy = y0 + 110, cw = 820, ch = 420
  const pts = []
  let p = 0.55
  for (let i = 0; i <= 120; i++) {
    p += (r() - 0.5) * 0.06 + (i > 70 ? 0.004 : -0.002)
    p = Math.max(0.15, Math.min(0.85, p))
    pts.push([cx + (i / 120) * cw, cy + ch - p * ch])
  }
  const path = pts.map((q, i) => `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1])}`).join('')
  const upper = pts.map((q, i) => `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1] - 26 - 10 * Math.sin(i / 9))}`).join('')
  const lower = pts.map((q, i) => `${i ? 'L' : 'M'}${f(q[0])} ${f(q[1] + 26 + 10 * Math.sin(i / 9))}`).join('')
  for (let i = 0; i <= 4; i++) s += `<path d="M${cx} ${cy + (i * ch) / 4}h${cw}" stroke="${C.line}" stroke-dasharray="4 8"/>`
  s += `<path d="${path}L${cx + cw} ${cy + ch}L${cx} ${cy + ch}Z" fill="url(#fade-market)" opacity=".5"/>`
  s += `<path d="${upper}" fill="none" stroke="${C.coral}" stroke-width="2" stroke-dasharray="6 6" opacity=".9"/>`
  s += `<path d="${lower}" fill="none" stroke="${C.lime}" stroke-width="2" stroke-dasharray="6 6" opacity=".9"/>`
  s += `<path d="${path}" fill="none" stroke="${C.text}" stroke-width="3.5"/>`
  const last = pts[pts.length - 1]
  s += `<circle cx="${f(last[0])}" cy="${f(last[1])}" r="9" fill="${C.lime}"/><circle cx="${f(last[0])}" cy="${f(last[1])}" r="22" fill="none" stroke="${C.lime}" opacity=".4" stroke-width="2"/>`
  s += `<text x="${cx}" y="${cy - 22}" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">MID · RESERVATION · QUOTES</text>`
  // order book ladder
  const bx = x0 + 930, by = y0 + 100
  s += `<text x="${bx}" y="${by - 12 + 0}" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">ORDER BOOK</text>`
  for (let i = 0; i < 9; i++) {
    const ask = 0.25 + r() * 0.75
    const y = by + 20 + i * 30
    s += `<rect x="${bx + 380 - ask * 260}" y="${y}" width="${f(ask * 260)}" height="22" fill="${C.coral}" opacity="${f(0.25 + 0.06 * i)}"/>`
    s += `<text x="${bx}" y="${y + 18}" font-family="${MONO}" font-size="18" fill="${C.coral}">${(101.9 - i * 0.1).toFixed(2)}</text>`
  }
  s += `<path d="M${bx} ${by + 300}h380" stroke="${C.text}" stroke-width="2"/>`
  s += `<text x="${bx + 380}" y="${by + 292}" text-anchor="end" font-family="${MONO}" font-size="18" fill="${C.text}">spread 0.04</text>`
  for (let i = 0; i < 9; i++) {
    const bid = 0.25 + r() * 0.75
    const y = by + 314 + i * 30
    s += `<rect x="${bx + 380 - bid * 260}" y="${y}" width="${f(bid * 260)}" height="22" fill="${C.lime}" opacity="${f(0.85 - 0.06 * i)}"/>`
    s += `<text x="${bx}" y="${y + 18}" font-family="${MONO}" font-size="18" fill="${C.lime}">${(101.0 - i * 0.1).toFixed(2)}</text>`
  }
  // stat strip
  const stats = [['INVENTORY', '+12'], ['SIM P&L', '+4,318'], ['FILLS', '1,942'], ['σ REGIME', 'HIGH']]
  stats.forEach(([k, v], i) => {
    const x = cx + i * 210
    s += `<text x="${x}" y="${y0 + 640}" font-family="${MONO}" font-size="18" fill="${C.muted}" letter-spacing="2">${esc(k)}</text>`
    s += `<text x="${x}" y="${y0 + 690}" font-family="${SANS}" font-size="40" font-weight="600" fill="${i === 1 ? C.lime : C.text}">${esc(v)}</text>`
  })
  return frame('market', s, { label: 'Market maker simulator: price chart with quotes and an order book', tag: 'Avellaneda–Stoikov · matching engine' })
}

/* ── 2. Transformer vs LSTM: causal attention map + two outputs ──────── */
function models() {
  const r = rng(11)
  let s = ''
  const tokens = ['The', 'qual', 'ity', 'of', 'mer', 'cy', 'is', 'not', 'strain', "'d"]
  const n = tokens.length
  const gx = 130, gy = 180, cell = 52
  s += `<text x="${gx}" y="${gy - 60}" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">CAUSAL SELF-ATTENTION · HEAD 3</text>`
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = gx + j * cell, y = gy + i * cell
      if (j > i) {
        s += `<rect x="${x + 3}" y="${y + 3}" width="${cell - 6}" height="${cell - 6}" rx="6" fill="none" stroke="${C.line}" stroke-width="1.5"/>`
      } else {
        const v = j === i ? 0.55 + r() * 0.3 : Math.pow(r(), 2.2) * (j === 0 ? 1 : 0.8)
        s += `<rect x="${x + 3}" y="${y + 3}" width="${cell - 6}" height="${cell - 6}" rx="6" fill="${C.lime}" opacity="${f(0.08 + v * 0.92)}"/>`
      }
    }
    s += `<text x="${gx - 16}" y="${gy + i * cell + 33}" text-anchor="end" font-family="${MONO}" font-size="18" fill="${C.muted}">${esc(tokens[i])}</text>`
  }
  // right side: two model outputs
  const px = 780
  const blocks = [
    { name: 'TRANSFORMER', color: C.lime, text: ['The quality of mercy is not strain’d;', 'it droppeth as the gentle rain', 'upon the place beneath, my lord,', 'and blesseth him that gives.'] },
    { name: 'LSTM', color: C.coral, text: ['The quality of mercy is not so,', 'my lord, and the king the king', 'shall be the gentle of the world', 'and thou art the more.'] },
  ]
  blocks.forEach((b, k) => {
    const y = 140 + k * 360
    s += `<rect x="${px}" y="${y}" width="700" height="320" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`
    s += `<rect x="${px}" y="${y}" width="8" height="320" rx="4" fill="${b.color}"/>`
    s += `<text x="${px + 44}" y="${y + 56}" font-family="${MONO}" font-size="20" fill="${b.color}" letter-spacing="3">${b.name}</text>`
    s += `<text x="${px + 656}" y="${y + 56}" text-anchor="end" font-family="${MONO}" font-size="18" fill="${C.muted}">${k ? 'recurrent' : 'attention'}</text>`
    b.text.forEach((line, i) => {
      s += `<text x="${px + 44}" y="${y + 122 + i * 48}" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="31" fill="${i === 0 ? C.text : C.muted}">${esc(line)}</text>`
    })
  })
  return frame('models', s, { label: 'Transformer vs LSTM: attention heatmap and generated Shakespeare text', tag: 'PyTorch · custom BPE · same data' })
}

/* ── 3. C++ key-value store: terminal + write-ahead log ─────────────── */
function terminal() {
  let s = windowChrome(120, 110, 820, 740, 'kvcli — tcp://127.0.0.1:6380', 'TCP')
  const lines = [
    ['p', 'SET user:42 "ada"'], ['o', 'OK'],
    ['p', 'EXPIRE user:42 300'], ['o', '(integer) 1'],
    ['p', 'GET user:42'], ['o', '"ada"'],
    ['p', 'TTL user:42'], ['o', '(integer) 297'],
    ['p', 'DEL session:9'], ['o', '(integer) 1'],
    ['p', ''],
  ]
  lines.forEach(([k, t], i) => {
    const y = 230 + i * 52
    if (k === 'p') {
      s += `<text x="170" y="${y}" font-family="${MONO}" font-size="28"><tspan fill="${C.lime}">kv&gt; </tspan><tspan fill="${C.text}">${esc(t)}</tspan></text>`
      if (!t) s += `<rect x="262" y="${y - 24}" width="16" height="30" fill="${C.lime}"/>`
    } else s += `<text x="170" y="${y}" font-family="${MONO}" font-size="28" fill="${C.muted}">${esc(t)}</text>`
  })
  // WAL segments
  const wx = 1010
  s += `<text x="${wx}" y="150" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">WRITE-AHEAD LOG</text>`
  const ops = ['SET', 'SET', 'EXPIRE', 'DEL', 'SET', 'SET', 'EXPIRE', 'SET', 'DEL', 'SET']
  ops.forEach((op, i) => {
    const y = 180 + i * 58
    const tail = i === ops.length - 1
    s += `<rect x="${wx}" y="${y}" width="470" height="44" rx="8" fill="${tail ? 'none' : C.panel2}" stroke="${tail ? C.coral : C.line}" stroke-width="2" ${tail ? 'stroke-dasharray="8 6"' : ''}/>`
    s += `<text x="${wx + 20}" y="${y + 30}" font-family="${MONO}" font-size="19" fill="${tail ? C.coral : C.text}">#${String(1041 + i).padStart(5, '0')}  ${op.padEnd(7, ' ')}</text>`
    s += `<text x="${wx + 450}" y="${y + 30}" text-anchor="end" font-family="${MONO}" font-size="17" fill="${tail ? C.coral : C.lime}">${tail ? 'TRUNCATE' : 'CRC ✓'}</text>`
  })
  s += `<text x="${wx}" y="${180 + ops.length * 58 + 34}" font-family="${MONO}" font-size="18" fill="${C.muted}">replay on boot · partial tail dropped</text>`
  return frame('terminal', s, { label: 'C++ key-value store: CLI session and write-ahead log', tag: 'C++20 · worker pool · WAL recovery' })
}

/* ── 4. RL Snake: board + learning curve ───────────────────────────── */
function snake() {
  const r = rng(3)
  let s = ''
  const n = 16, cell = 44, bx = 120, by = 120
  s += `<rect x="${bx - 14}" y="${by - 14}" width="${n * cell + 28}" height="${n * cell + 28}" rx="20" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += `<rect x="${bx + j * cell + 3}" y="${by + i * cell + 3}" width="${cell - 6}" height="${cell - 6}" rx="5" fill="${C.panel2}"/>`
  const body = [[3, 12], [3, 11], [3, 10], [3, 9], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [7, 7], [7, 6], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [11, 6], [11, 7]]
  body.forEach(([x, y], i) => {
    const op = 1 - (i / body.length) * 0.65
    s += `<rect x="${bx + x * cell + 3}" y="${by + y * cell + 3}" width="${cell - 6}" height="${cell - 6}" rx="${i === body.length - 1 ? 12 : 6}" fill="${C.lime}" opacity="${f(0.35 + (1 - op) * 0.0 + (i / body.length) * 0.65)}"/>`
  })
  const head = body[body.length - 1]
  s += `<circle cx="${bx + head[0] * cell + cell / 2 - 7}" cy="${by + head[1] * cell + cell / 2 + 4}" r="3.5" fill="${C.bg}"/><circle cx="${bx + head[0] * cell + cell / 2 + 7}" cy="${by + head[1] * cell + cell / 2 + 4}" r="3.5" fill="${C.bg}"/>`
  s += `<rect x="${bx + 11 * cell + 8}" y="${by + 11 * cell + 8}" width="${cell - 16}" height="${cell - 16}" rx="14" fill="${C.coral}"/>`
  // planned path
  s += `<path d="M${bx + 11.5 * cell} ${by + 8 * cell}V${by + 11.5 * cell}" stroke="${C.coral}" stroke-width="3" stroke-dasharray="6 8" fill="none"/>`
  // learning curve
  const lx = 940, ly = 180, lw = 540, lh = 400
  s += `<text x="${lx}" y="${ly - 40}" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">SCORE PER EPISODE</text>`
  for (let i = 0; i <= 4; i++) s += `<path d="M${lx} ${ly + (i * lh) / 4}h${lw}" stroke="${C.line}" stroke-dasharray="4 8"/>`
  let raw = '', avg = '', run = 0
  for (let i = 0; i <= 100; i++) {
    const t = i / 100
    const mean = 1 - Math.exp(-t * 3.2)
    const v = Math.max(0, Math.min(1, mean * 0.85 + (r() - 0.5) * 0.35 * mean + 0.02))
    run = i ? run * 0.85 + v * 0.15 : v
    const x = lx + t * lw
    raw += `${i ? 'L' : 'M'}${f(x)} ${f(ly + lh - v * lh)}`
    avg += `${i ? 'L' : 'M'}${f(x)} ${f(ly + lh - run * lh)}`
  }
  s += `<path d="${raw}" stroke="${C.dim}" stroke-width="2" fill="none"/>`
  s += `<path d="${avg}" stroke="${C.lime}" stroke-width="4" fill="none"/>`
  const levels = [['UNTRAINED', 0], ['BEGINNER', 0.05], ['INTERMEDIATE', 0.25], ['ADVANCED', 1]]
  levels.forEach(([k, t], i) => {
    const x = lx + t * lw
    s += `<circle cx="${f(x)}" cy="${ly + lh + 30}" r="7" fill="${i === 3 ? C.lime : C.dim}"/>`
  })
  s += `<path d="M${lx} ${ly + lh + 30}h${lw}" stroke="${C.line}" stroke-width="2"/>`
  const stats = [['EPISODES', '1,000'], ['GRID', '20×20'], ['STATE', '11-D']]
  stats.forEach(([k, v], i) => {
    s += `<text x="${lx + i * 190}" y="${ly + lh + 110}" font-family="${MONO}" font-size="18" fill="${C.muted}" letter-spacing="2">${k}</text>`
    s += `<text x="${lx + i * 190}" y="${ly + lh + 160}" font-family="${SANS}" font-size="44" font-weight="600" fill="${i === 1 ? C.lime : C.text}">${v}</text>`
  })
  return frame('snake', s, { label: 'RL Snake: trained agent on the board and its learning curve', tag: 'Deep Q-learning · 4 checkpoints' })
}

/* ── 5. Quantium: sales before/after price change ───────────────────── */
function analytics() {
  const r = rng(21)
  let s = windowChrome(120, 110, 1360, 740, 'pink-morsel-sales · dash', 'REGION: ALL')
  const cx = 190, cy = 260, cw = 1220, ch = 380
  const n = 52
  const change = 30
  for (let i = 0; i <= 4; i++) s += `<path d="M${cx} ${cy + (i * ch) / 4}h${cw}" stroke="${C.line}" stroke-dasharray="4 8"/>`
  const bw = cw / n
  for (let i = 0; i < n; i++) {
    const base = i < change ? 0.38 : 0.62
    const v = base + (r() - 0.5) * 0.16 + Math.sin(i / 4) * 0.04
    const after = i >= change
    s += `<rect x="${f(cx + i * bw + 3)}" y="${f(cy + ch - v * ch)}" width="${f(bw - 6)}" height="${f(v * ch)}" rx="3" fill="${after ? C.lime : C.dim}" opacity="${after ? 0.9 : 0.8}"/>`
  }
  const mx = cx + change * bw
  s += `<path d="M${f(mx)} ${cy - 40}V${cy + ch}" stroke="${C.coral}" stroke-width="3" stroke-dasharray="8 6"/>`
  s += `<text x="${f(mx + 16)}" y="${cy - 20}" font-family="${MONO}" font-size="19" fill="${C.coral}">PRICE CHANGE</text>`
  s += `<text x="${cx}" y="${cy - 20}" font-family="${MONO}" font-size="19" fill="${C.muted}" letter-spacing="2">WEEKLY SALES ($)</text>`
  const regions = [['NORTH', 0.82], ['EAST', 0.64], ['SOUTH', 0.48], ['WEST', 0.71]]
  regions.forEach(([k, v], i) => {
    const x = cx + i * 305, y = cy + ch + 70
    s += `<text x="${x}" y="${y}" font-family="${MONO}" font-size="18" fill="${C.muted}" letter-spacing="2">${k}</text>`
    s += `<rect x="${x}" y="${y + 18}" width="260" height="10" rx="5" fill="${C.line}"/>`
    s += `<rect x="${x}" y="${y + 18}" width="${f(260 * v)}" height="10" rx="5" fill="${C.lime}"/>`
  })
  return frame('analytics', s, { label: 'Quantium analytics: weekly sales before and after a price change', tag: 'Pandas · Dash · retail analytics' })
}

/* ── 6. Web automation: workflow graph ──────────────────────────────── */
function workflow() {
  let s = ''
  const nodes = [
    { x: 120, y: 200, t: 'open_page', d: 'config.url' },
    { x: 560, y: 120, t: 'fill_form', d: '6 fields' },
    { x: 560, y: 420, t: 'login', d: 'env credentials' },
    { x: 1000, y: 200, t: 'extract_table', d: '#results tr' },
    { x: 1000, y: 520, t: 'download', d: 'report.csv' },
  ]
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4]]
  edges.forEach(([a, b]) => {
    const A = nodes[a], B = nodes[b]
    const x1 = A.x + 380, y1 = A.y + 70, x2 = B.x, y2 = B.y + 70
    const mx = (x1 + x2) / 2
    s += `<path d="M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" stroke="${C.limeDim}" stroke-width="3" fill="none"/>`
    s += `<circle cx="${x2}" cy="${y2}" r="7" fill="${C.lime}"/>`
  })
  nodes.forEach((n, i) => {
    const active = i === 3
    s += `<rect x="${n.x}" y="${n.y}" width="380" height="140" rx="18" fill="${C.panel}" stroke="${active ? C.lime : C.line}" stroke-width="${active ? 3 : 2}"/>`
    s += `<text x="${n.x + 30}" y="${n.y + 56}" font-family="${MONO}" font-size="18" fill="${C.muted}" letter-spacing="2">STEP ${String(i + 1).padStart(2, '0')}</text>`
    s += `<text x="${n.x + 30}" y="${n.y + 100}" font-family="${MONO}" font-size="30" fill="${active ? C.lime : C.text}">${n.t}()</text>`
    s += `<text x="${n.x + 350}" y="${n.y + 56}" text-anchor="end" font-family="${MONO}" font-size="17" fill="${C.dim}">${esc(n.d)}</text>`
    s += `<circle cx="${n.x + 350}" cy="${n.y + 96}" r="9" fill="${i < 3 ? C.lime : active ? C.lime : C.dim}" opacity="${i < 4 ? 1 : 0.6}"/>`
  })
  s += `<rect x="120" y="740" width="1360" height="80" rx="14" fill="${C.panel2}" stroke="${C.line}" stroke-width="2"/>`
  s += `<text x="150" y="790" font-family="${MONO}" font-size="22"><tspan fill="${C.lime}">✓</tspan><tspan fill="${C.muted}"> 4/5 steps · 128 rows extracted · headless chrome · 3.4s</tspan></text>`
  return frame('workflow', s, { label: 'Web automation kit: a configurable browser workflow graph', tag: 'Selenium · config-driven workflows' })
}

/* ── 7. Web scraper: page → structured table ────────────────────────── */
function scraper() {
  const r = rng(5)
  let s = windowChrome(120, 110, 620, 740, 'directory.example / people')
  for (let i = 0; i < 6; i++) {
    const y = 210 + i * 104
    const hl = i === 1 || i === 3
    s += `<circle cx="196" cy="${y + 34}" r="30" fill="${C.panel2}" stroke="${C.line}" stroke-width="2"/>`
    s += `<rect x="250" y="${y + 10}" width="${180 + r() * 120}" height="18" rx="9" fill="${hl ? C.lime : C.dim}" opacity="${hl ? 0.9 : 0.6}"/>`
    s += `<rect x="250" y="${y + 42}" width="${240 + r() * 160}" height="14" rx="7" fill="${C.line}"/>`
    if (hl) s += `<rect x="236" y="${y - 2}" width="480" height="76" rx="10" fill="none" stroke="${C.lime}" stroke-width="2" stroke-dasharray="6 6"/>`
  }
  // arrow
  s += `<path d="M770 480h80" stroke="${C.lime}" stroke-width="4"/><path d="M842 464l20 16-20 16" fill="none" stroke="${C.lime}" stroke-width="4"/>`
  // table
  const tx = 890, ty = 110, tw = 590
  s += `<rect x="${tx}" y="${ty}" width="${tw}" height="740" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`
  s += `<text x="${tx + 30}" y="${ty + 50}" font-family="${MONO}" font-size="20" fill="${C.muted}" letter-spacing="2">people_data.csv</text>`
  const cols = ['name', 'role', 'city']
  cols.forEach((c, i) => (s += `<text x="${tx + 30 + i * 190}" y="${ty + 112}" font-family="${MONO}" font-size="20" fill="${C.lime}">${c}</text>`))
  s += `<path d="M${tx + 20} ${ty + 132}h${tw - 40}" stroke="${C.line}" stroke-width="2"/>`
  for (let i = 0; i < 10; i++) {
    const y = ty + 180 + i * 52
    for (let c = 0; c < 3; c++) s += `<rect x="${tx + 30 + c * 190}" y="${y - 16}" width="${70 + r() * 90}" height="14" rx="7" fill="${c === 0 ? C.text : C.dim}" opacity="${c === 0 ? 0.8 : 0.7}"/>`
  }
  return frame('scraper', s, { label: 'Web scraper: highlighted page fields extracted into a table', tag: 'Selenium · structured extraction' })
}

/* ── 8. Streamlit: controls + scatter ───────────────────────────────── */
function streamlit() {
  const r = rng(9)
  let s = windowChrome(120, 110, 1360, 740, 'streamlit · explore the data', 'RUNNING')
  // sidebar
  s += `<rect x="122" y="170" width="380" height="678" fill="${C.panel2}"/>`
  const sliders = [['sample size', 0.7], ['noise', 0.35], ['clusters', 0.55]]
  sliders.forEach(([k, v], i) => {
    const y = 250 + i * 130
    s += `<text x="160" y="${y}" font-family="${MONO}" font-size="20" fill="${C.muted}">${k}</text>`
    s += `<rect x="160" y="${y + 30}" width="300" height="8" rx="4" fill="${C.line}"/>`
    s += `<rect x="160" y="${y + 30}" width="${300 * v}" height="8" rx="4" fill="${C.lime}"/>`
    s += `<circle cx="${160 + 300 * v}" cy="${y + 34}" r="14" fill="${C.text}"/>`
  })
  s += `<rect x="160" y="660" width="300" height="56" rx="10" fill="none" stroke="${C.line}" stroke-width="2"/><text x="182" y="696" font-family="${MONO}" font-size="20" fill="${C.text}">chart: scatter ▾</text>`
  // scatter
  const sx = 580, sy = 220, sw = 840, sh = 560
  for (let i = 0; i <= 4; i++) s += `<path d="M${sx} ${sy + (i * sh) / 4}h${sw}" stroke="${C.line}" stroke-dasharray="4 8"/>`
  const centers = [[0.25, 0.65, C.lime], [0.6, 0.35, C.text], [0.8, 0.72, C.coral]]
  centers.forEach(([mx, my, col]) => {
    for (let i = 0; i < 60; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.13
      const x = sx + (mx + Math.cos(a) * d) * sw, y = sy + (my + Math.sin(a) * d) * sh
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(4 + r() * 5)}" fill="${col}" opacity="${f(0.35 + r() * 0.5)}"/>`
    }
  })
  return frame('streamlit', s, { label: 'Streamlit demo: interactive controls next to a scatter chart', tag: 'Python · Streamlit · interactive data' })
}

/* ── 9. Portfolio: perspective wave terrain ─────────────────────────── */
function web() {
  let s = ''
  const cols = 44, rows = 26
  const project = (gx, gz, h) => {
    const z = 0.25 + gz * 1.6
    const x = W / 2 + ((gx - 0.5) * 2600) / (z * 1.6)
    const y = 330 + 520 / z - h * 260 / z
    return [x, y]
  }
  const height = (gx, gz) => 0.5 * Math.sin(gx * 9 + gz * 4) * Math.cos(gz * 6 - gx * 3) + 0.35 * Math.exp(-((gx - 0.62) ** 2 + (gz - 0.35) ** 2) * 18)
  for (let row = 0; row <= rows; row++) {
    let d = ''
    const gz = 1 - row / rows
    for (let col = 0; col <= cols; col++) {
      const gx = col / cols
      const [x, y] = project(gx, gz, height(gx, gz))
      d += `${col ? 'L' : 'M'}${f(x)} ${f(y)}`
    }
    s += `<path d="${d}" fill="none" stroke="${C.lime}" stroke-width="${f(1 + (1 - gz) * 1.6)}" opacity="${f(0.15 + (1 - gz) * 0.8)}"/>`
  }
  for (let col = 0; col <= cols; col += 2) {
    let d = ''
    for (let row = 0; row <= rows; row++) {
      const gz = 1 - row / rows
      const [x, y] = project(col / cols, gz, height(col / cols, gz))
      d += `${row ? 'L' : 'M'}${f(x)} ${f(y)}`
    }
    s += `<path d="${d}" fill="none" stroke="${C.lime}" stroke-width="1" opacity=".22"/>`
  }
  s += `<rect width="${W}" height="300" fill="${C.bg}" opacity=".0"/>`
  s += `<text x="120" y="190" font-family="${SANS}" font-size="96" font-weight="700" letter-spacing="-3" fill="${C.text}">muradertas<tspan fill="${C.lime}">.dev</tspan></text>`
  s += `<text x="124" y="250" font-family="${MONO}" font-size="24" fill="${C.muted}" letter-spacing="2">NEXT.JS · TYPESCRIPT · PYTHON APIS · VERCEL + RAILWAY</text>`
  return frame('web', s, { label: 'Portfolio website: wave terrain with the site name', tag: 'Next.js App Router · edge-to-Python' })
}

const covers = { 'market-maker': market, 'model-comparison': models, 'key-value-store': terminal, 'rl-snake': snake, quantium: analytics, 'web-automation': workflow, 'web-scraper': scraper, 'streamlit-demo': streamlit, portfolio: web }
for (const [name, make] of Object.entries(covers)) {
  writeFileSync(join(OUT, `${name}.svg`), make())
  console.log(`wrote public/projects/${name}.svg`)
}
