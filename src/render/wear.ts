import { BufferAttribute, type BufferGeometry } from 'three'
import type { Zone } from '../sim/contract'
import { hash, clamp } from './math'

// Projected fissures in the front and upper faces of the ore. Distances are in
// world units, so a change of window or device cannot shift a fracture.
const paths = [
  [
    [0.02, 0.92],
    [-0.17, 1.28],
    [0.14, 1.62],
    [-0.04, 1.85],
    [0.31, 2.02],
    [0.43, 2.36],
    [0.81, 2.82],
  ],
  [
    [0.02, 0.92],
    [0.26, 0.68],
    [0.14, 0.36],
    [0.39, 0.12],
    [0.28, -0.29],
    [0.52, -0.72],
    [0.41, -1.03],
  ],
  [
    [-0.17, 1.28],
    [-0.44, 1.23],
    [-0.66, 1.42],
    [-0.91, 1.25],
    [-1.42, 1.11],
    [-1.59, 0.78],
    [-1.94, 0.76],
  ],
  [
    [0.26, 0.68],
    [0.67, 0.88],
    [0.94, 0.62],
    [1.13, 0.77],
    [1.38, 0.55],
    [1.83, 0.57],
    [2.09, 0.19],
  ],
  [
    [0.14, 0.36],
    [-0.24, 0.17],
    [-0.43, 0.31],
    [-0.77, -0.03],
    [-1.31, -0.23],
    [-1.4, -0.54],
  ],
  [
    [0.14, 1.62],
    [0.68, 1.67],
    [0.96, 1.84],
    [1.32, 1.76],
  ],
]
const lines = paths.flatMap((path) =>
  path.slice(1).map(([x, y], i) => {
    const [a, b] = path[i],
      dx = x - a,
      dy = y - b
    return { a, b, dx, dy, k: 1 / (dx * dx + dy * dy) }
  }),
)
function fault(x: number, y: number) {
  let nearest = 1
  for (const l of lines) {
    const u = x - l.a,
      v = y - l.b
    const t = clamp((l.dx * u + l.dy * v) * l.k)
    const dx = u - l.dx * t,
      dy = v - l.dy * t
    nearest = Math.min(nearest, dx * dx + dy * dy)
  }
  return Math.sqrt(nearest)
}

/**
 * Pack a reveal threshold and a material tone for each face. Four vertices share
 * the same value so the damage follows the voxel steps on the actual 3D model.
 */
export function coat(g: BufferGeometry, zone: Zone) {
  const p = g.getAttribute('position').array
  const a = new Uint8Array((p.length / 3) * 2)
  g.setAttribute('excavate', new BufferAttribute(a, 2, true))
  if (zone !== 'forest' && zone !== 'mine' && zone !== 'snow') return
  for (let i = 0, v = 0; i < p.length; i += 12, v += 8) {
    const x = (p[i] + p[i + 6]) * 0.5,
      y = (p[i + 1] + p[i + 7]) * 0.5,
      z = (p[i + 2] + p[i + 8]) * 0.5
    let threshold, tone
    if (zone === 'forest') {
      if (z < 0.16 || y < 0.83 || y > 1.91 || Math.abs(x) > 0.72) continue
      const grain = hash(Math.floor(x * 19), Math.floor(y * 17), 33)
      const dy = y - (1.353 + 0.139 * x + 0.034 * grain)
      threshold = 0.817 * Math.pow(Math.abs(x - 0.036) / 0.637, 1.55) + Math.abs(dy) * 2.64 + grain * 0.108 - 0.064
      tone = Math.abs(dy) < 0.048 ? 0.065 : dy > 0 ? 0.39 + 0.21 * grain : 0.67 + 0.31 * grain
    } else if (zone === 'mine') {
      if (z < -0.91 || y < 0.145) continue
      const h = y * 0.787 - z * 0.617
      const radius = Math.hypot(x, h - 0.92)
      const d = fault(x, h)
      if (d > 0.119) continue
      const variation = hash(Math.floor(x * 16), Math.floor(y * 16), Math.floor(z * 16))
      threshold = 0.329 * radius + Math.max(0, d - 0.038) * 5.39 + variation * 0.058
      tone = d < 0.046 ? 0.694 + variation * 0.292 : 0.056 + 0.097 * variation
    } else {
      if (y < 0.44 || Math.abs(x) > 2.17) continue
      const stripe = hash(Math.floor(y * 13), Math.floor(x * 5))
      threshold = 0.14 + 0.174 * y + 0.062 * Math.sin(x * 5.45 + z * 2.7) + 0.09 * stripe
      tone = 0.341 + stripe * 0.651
    }
    if (threshold > 1) continue
    for (let k = 0; k < 8; k += 2) {
      a[v + k] = Math.max(4, Math.round(threshold * 255))
      a[v + k + 1] = Math.round(tone * 255)
    }
  }
}
