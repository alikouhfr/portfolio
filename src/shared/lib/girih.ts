export type GirihGroup = { delay: number; d: string }

export type GirihFill = { d: string; tone: 'lapis' | 'turquoise' | 'saffron'; delay: number }

export type GirihPattern = {
  view: number
  center: number
  disc: number
  ring: string
  groups: Array<GirihGroup>
  fills: Array<GirihFill>
}

export type GirihTile = {
  tile: number
  d: string
}

export type GirihMotif = {
  star: string
  octagon: string
  diamond: string
  ring: string
  axis: string
}

const VIEW = 960
const CENTER = VIEW / 2
const DISC = 452
const SIDE = 64

const TAU = Math.PI * 2
const DEG = Math.PI / 180

const APOTHEM = (SIDE * (1 + Math.sqrt(2))) / 2
const STEP = 2 * APOTHEM
const R_INNER = APOTHEM / Math.cos(Math.PI / 8)
const R_TIP = APOTHEM * Math.SQRT2
const R_HOLE = SIDE / Math.SQRT2
const BUCKET = 100
const BUCKET_DELAY = 0.14

const round = (value: number) => Number(value.toFixed(1))

const point = (cx: number, cy: number, radius: number, angleDeg: number) =>
  `${round(cx + radius * Math.cos(angleDeg * DEG))} ${round(cy + radius * Math.sin(angleDeg * DEG))}`

const polygon = (points: Array<string>) => `M${points.join('L')}Z`

const octagon = (cx: number, cy: number) =>
  polygon(Array.from({ length: 8 }, (_, k) => point(cx, cy, R_INNER, 22.5 + k * 45)))

const star = (cx: number, cy: number) => {
  const points = Array.from({ length: 16 }, (_, k) =>
    k % 2 === 0 ? point(cx, cy, R_TIP, k * 22.5) : point(cx, cy, R_INNER, k * 22.5),
  )
  return polygon(points)
}

const diamond = (cx: number, cy: number) =>
  polygon(Array.from({ length: 4 }, (_, k) => point(cx, cy, R_HOLE, k * 90)))

const ringPath = (() => {
  const points = Array.from({ length: 121 }, (_, k) =>
    point(CENTER, CENTER, DISC, (k * TAU * 180) / Math.PI / 120),
  )
  return `M${points.join('L')}Z`
})()

export const buildGirih = (): GirihPattern => {
  const groups = new Map<number, string>()
  const append = (cx: number, cy: number, d: string) => {
    const bucket = Math.floor(Math.hypot(cx - CENTER, cy - CENTER) / BUCKET)
    groups.set(bucket, (groups.get(bucket) ?? '') + d)
  }

  const fills: Array<GirihFill> = []
  const span = 3

  for (let i = -span; i <= span; i += 1) {
    for (let j = -span; j <= span; j += 1) {
      const cx = CENTER + i * STEP
      const cy = CENTER + j * STEP
      if (Math.hypot(cx - CENTER, cy - CENTER) + R_TIP > DISC - 2) continue
      append(cx, cy, octagon(cx, cy) + star(cx, cy))

      if (i === j) fills.push({ d: octagon(cx, cy), tone: 'lapis', delay: 0 })
      if (i === -j && i !== j) {
        fills.push({
          d: octagon(cx, cy),
          tone: i > 0 ? 'saffron' : 'turquoise',
          delay: i > 0 ? 0.12 : 0,
        })
      }
    }
  }

  for (let i = -span; i <= span - 1; i += 1) {
    for (let j = -span; j <= span - 1; j += 1) {
      const cx = CENTER + (i + 0.5) * STEP
      const cy = CENTER + (j + 0.5) * STEP
      if (Math.hypot(cx - CENTER, cy - CENTER) + R_HOLE > DISC - 2) continue
      append(cx, cy, diamond(cx, cy))
    }
  }

  const ordered = Array.from(groups.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([bucket, d]) => ({ delay: Number((bucket * BUCKET_DELAY).toFixed(2)), d }))

  return { view: VIEW, center: CENTER, disc: DISC, ring: ringPath, groups: ordered, fills }
}

/** Seamless one-cell lattice for `<pattern>` fills (frieze bands, section fields). */
export const buildGirihTile = (): GirihTile => {
  let d = ''

  for (let i = -1; i <= 1; i += 1) {
    for (let j = -1; j <= 1; j += 1) {
      const cx = STEP * 0.5 + i * STEP
      const cy = STEP * 0.5 + j * STEP
      d += octagon(cx, cy) + star(cx, cy)
    }
  }

  for (let i = 0; i <= 1; i += 1) {
    for (let j = 0; j <= 1; j += 1) {
      const cx = i * STEP
      const cy = j * STEP
      d += diamond(cx, cy)
    }
  }

  return { tile: STEP, d }
}

/** Construction drawing for the rosette: solid motif strokes plus guide ring and axes. */
export const buildGirihMotif = (): GirihMotif => ({
  star: star(0, 0),
  octagon: octagon(0, 0),
  diamond: diamond(0, 0),
  ring: polygon(Array.from({ length: 48 }, (_, k) => point(0, 0, R_TIP, k * 7.5))),
  axis: `M${-round(R_TIP + 18)} 0H${round(R_TIP + 18)}M0 ${-round(R_TIP + 18)}V${round(R_TIP + 18)}`,
})
