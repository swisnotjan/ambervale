import { Builder, Solid, LEAF, STEM } from './model'
import { Dice, blend, clamp, hash, noise, PI, TAU, tint, type P3 } from './math'
import type { ShadeMap } from './light'

type Woodland = [number, number, number, number]
export const canopies: Woodland[] = [
  [0x123923, 0x3e7027, 0x8eaa36, 0xc8cc58],
  [0x7d521b, 0xc77a0e, 0xf5b71e, 0xffdb46],
  [0x7d1b25, 0xc52c18, 0xed5123, 0xff9434],
  [0x85401d, 0xc55a17, 0xf6890b, 0xffc130],
  [0x163f37, 0x285c32, 0x608631, 0x8eab35],
  [0x1e4128, 0x395e24, 0x65942f, 0x9aca47],
  [0x1a4652, 0x227260, 0x53a270, 0x93d889],
]
function leaves(p: Woodland, value: number) {
  const n = clamp(value) * 2.999
  return blend(p[n | 0], p[(n | 0) + 1], n % 1)
}

export function oak(b: Builder, variant = 0, detail = true, compact = false) {
  const dice = b.r
  const bark = (x: number, y: number, z: number, _d: number, i: number, j: number, k: number) => {
    const ray = Math.floor(Math.atan2(z + 0.16, x - 0.12) * 11 + Math.floor(y * 4) * 0.085)
    const streak = noise(x * 6 + z * 2, y * 0.88, k >> 2)
    const v = noise(x * 3.9, z * 4.4, 8) * 0.31 + streak * 0.32 + hash(ray, 9) * 0.26 + hash(i, j, k) * 0.11
    const base = blend(0x452319, 0xcb884c, clamp((v - 0.17) * 1.52))
    return tint(base, 0.83 + hash(i, j >> 2, k) * 0.22 + clamp(1.7 - y) * 0.074)
  }
  const trunk = new Solid(compact ? 0.121 : detail ? 0.075 : 0.16, 6.6, 6.25, 5.2)
  const branch = (a: P3, c: P3, w: number, t: number) => trunk.tube(a, c, w, t, bark)
  // Tapered roots fork out of the trunk and re-enter the earth.
  for (let i = 0; i < 10; i++) {
    const a = (TAU * (i + 0.22)) / 10 + dice.between(-0.13, 0.13)
    const r = dice.between(1.22, 1.98)
    const stem: P3 = [0.77 * Math.cos(a + 0.13), 0.28, 0.77 * Math.sin(a + 0.13)]
    const tip: P3 = [r * Math.cos(a), 0.018, r * Math.sin(a)]
    branch([0.29 * Math.cos(a), dice.between(0.9, 1.56), 0.29 * Math.sin(a)], stem, 0.3, 0.22)
    branch(stem, tip, 0.23, 0.076)
    branch(
      [tip[0] * 0.78, 0.09, tip[2] * 0.78],
      [tip[0] + Math.cos(a + 0.8) * 0.23, 0.02, tip[2] + Math.sin(a + 0.8) * 0.25],
      0.12,
      0.038,
    )
  }
  branch([0, 0.31, 0], [-0.04, 1.28, -0.015], 0.71, 0.56)
  branch([-0.04, 1.28, -0.015], [0.12, 2.52, -0.04], 0.56, 0.53)
  branch([0.12, 2.52, -0.04], [-0.19, 3.98, 0.12], 0.55, 0.37)
  branch([-0.19, 3.98, 0.12], [0.04, 5.72, 0.05], 0.35, 0.1)
  const limbs: P3[][] = [
    [
      [-0.04, 1.52, 0.04],
      [-0.77, 2.41, 0.2],
      [-1.63, 3.01, 0.57],
      [-2.25, 4.23, 0.51],
    ],
    [
      [-0.53, 2.25, 0.25],
      [-0.87, 3.15, 0.88],
      [-1.44, 4.5, 1.16],
    ],
    [
      [0.04, 1.87, 0.01],
      [0.85, 2.73, 0.45],
      [1.68, 3.05, 0.74],
      [2.12, 4.42, 0.84],
    ],
    [
      [0.25, 2.11, -0.14],
      [1.1, 2.94, -0.66],
      [1.71, 4.75, -1.16],
    ],
    [
      [-0.1, 2.43, -0.11],
      [-1.14, 3.41, -0.81],
      [-1.52, 4.66, -1.4],
    ],
    [
      [0, 2.42, 0.08],
      [0.29, 3.46, 1.2],
      [-0.19, 4.05, 1.62],
    ],
    [
      [-0.08, 3.45, -0.04],
      [0.65, 4.41, -0.06],
      [1.04, 5.74, -0.08],
    ],
  ]
  for (const path of limbs)
    for (let i = 1; i < path.length; i++) {
      branch(path[i - 1], path[i], 0.32 - (i - 1) * 0.085, i === path.length - 1 ? 0.085 : 0.32 - i * 0.085)
      if (i > 1) {
        const [x, y, z] = path[i - 1]
        branch(path[i - 1], [x + dice.between(-0.75, 0.75), y + 0.86, z + dice.between(-0.61, 0.76)], 0.14, 0.056)
      }
    }
  branch([0.11, 1.07, 0.23], [0.41, 1.46, 0.57], 0.18, 0.142)
  b.voxels(trunk, 0, 0, 0, 0.097)
  if (detail) {
    // Broken branch with exposed heartwood, bark ridges, small climbing leaves and shelf fungus.
    b.at(
      0.415,
      1.49,
      0.567,
      0.41,
      () => {
        b.box(0, 0, 0.035, 0.205, 0.168, 0.06, 0xc58647)
        b.box(0, 0, 0.063, 0.118, 0.098, 0.047, 0xe3aa5b)
      },
      1,
      0,
      -0.55,
    )
    for (let i = 0; i < 76; i++) {
      const a = dice.between(-0.4, 3.4),
        h = dice.between(0.25, 2.65)
      const r = h < 1 ? 0.705 - h * 0.138 : 0.555
      const x = Math.cos(a) * r + 0.075 * (h - 1),
        z = Math.sin(a) * r - 0.032
      b.box(
        x,
        h,
        z,
        dice.between(0.035, 0.075),
        dice.between(0.12, 0.72),
        0.056,
        dice.one([0x6a351c, 0x4e2c1e, 0x94552c, 0xa96839, 0xbc7942]),
        -a,
        0.04,
      )
    }
    for (let i = 0; i < 50; i++) {
      const h = dice.between(0.15, 1.48),
        a = 2.95 - h * 0.48 + dice.between(-0.22, 0.19)
      const r = 0.64 + (1.3 - h) * 0.12
      b.box(
        Math.cos(a) * r,
        h,
        Math.sin(a) * r,
        0.094,
        0.058,
        0.123,
        dice.one([0x698930, 0x93ad2d, 0x496522, 0x8ba432]),
        -a,
        0.24,
        dice.between(-0.3, 0.3),
        LEAF,
      )
    }
    for (let i = 0; i < 3; i++) {
      const x = 0.48 + i * 0.043,
        h = 1.24 - i * 0.22,
        z = 0.31 + i * 0.014
      b.box(x, h, z, 0.235, 0.073, 0.165, 0xecc288, 0.48)
      b.box(x, h + 0.052, z, 0.212, 0.06, 0.153, 0xdb702d, 0.48)
      b.box(x - 0.034, h + 0.083, z - 0.028, 0.185, 0.05, 0.134, 0xa6421d, 0.48)
    }
  }
  const pal = canopies[variant]
  const canopy = new Solid(compact ? 0.162 : detail ? 0.089 : 0.184, 8.05, 5.72, 6.4)
  // Main branches support lopsided masses. Local light gradients bind the tiny leaves into larger forms.
  const shapes = detail
    ? [
        [-2.64, 4.14, 0.28, 0.84, 0.86, 0.81],
        [-2.15, 4.68, -0.65, 1.08, 0.96, 0.96],
        [-1.51, 4.93, 1.37, 0.96, 0.89, 0.82],
        [-0.66, 4.89, 0.38, 0.76, 0.76, 0.84],
        [0.61, 5.04, 1.06, 0.87, 0.94, 0.79],
        [1.84, 4.54, 0.91, 0.93, 0.74, 0.72],
        [2.41, 4.18, -0.21, 0.97, 0.94, 0.99],
        [1.97, 4.93, -0.62, 0.92, 1.14, 1.25],
        [0.59, 4.64, -1.42, 1.33, 1.12, 1.12],
        [-0.73, 4.83, -1.28, 1.48, 0.98, 1.25],
        [-1.73, 5.67, -0.17, 0.98, 0.89, 1.07],
        [-0.77, 5.58, 1.12, 0.86, 0.93, 0.96],
        [0.84, 5.77, 0.82, 0.87, 0.72, 0.98],
        [1.35, 5.82, -0.33, 0.79, 0.78, 0.84],
        [-0.18, 6.45, -0.35, 1.27, 1.13, 1.04],
        [-0.45, 6.69, 0.45, 0.87, 1.14, 0.94],
        [0.61, 6.32, -0.64, 0.9, 0.91, 1.13],
      ]
    : [
        [-2.32, 4.14, 0.42, 0.86, 0.87, 0.78],
        [-2.08, 4.58, -0.61, 1.02, 1.13, 0.97],
        [-1.23, 4.74, 1.55, 1.0, 0.78, 0.76],
        [-0.54, 4.62, 0.68, 0.74, 0.84, 0.83],
        [0.57, 4.82, 1.22, 0.86, 0.84, 0.77],
        [1.68, 4.38, 0.83, 0.88, 0.79, 0.72],
        [2.28, 4.17, -0.09, 0.92, 0.89, 0.92],
        [1.88, 4.86, -0.77, 1.02, 1.14, 1.25],
        [0.59, 4.64, -1.42, 1.33, 1.12, 1.12],
        [-0.73, 4.83, -1.28, 1.48, 0.98, 1.25],
        [-1.57, 5.58, 0.06, 0.98, 0.98, 1.07],
        [-0.65, 5.45, 1.04, 0.87, 0.88, 0.96],
        [0.84, 5.64, 0.82, 0.87, 0.76, 0.98],
        [1.43, 5.66, -0.32, 0.81, 0.82, 0.84],
        [-0.18, 6.26, -0.35, 1.18, 1.21, 1.19],
        [-0.45, 6.58, 0.45, 0.87, 1.11, 0.94],
        [0.61, 6.37, -0.64, 0.9, 0.91, 1.13],
      ]
  if (detail && variant !== 0) {
    // Each season has a different crown silhouette and a different leaf pattern.
    for (const shape of shapes) {
      shape[0] *= variant === 1 ? 0.958 : variant === 2 ? 1.04 : 0.99
      shape[1] += 0.14 * Math.sin(shape[0] * 1.3 + variant * 3.15) + 0.04 * variant
      if (variant === 3) shape[2] += 0.137 * Math.sin(shape[1] * 3)
    }
    dice.seed += variant * 10711
  }
  for (let m = 0; m < shapes.length; m++) {
    const [x, y, z, w, h, d] = shapes[m]
    const base = 0.2 + (y - 4) * 0.124 - x * 0.036 + hash(m, 59) * 0.174
    for (let s = 0; s < (detail ? 13 : 4); s++) {
      const angle = (TAU * s) / 12 + dice.between(-0.35, 0.35)
      const half = s === 0 ? (detail ? 0.88 : 1) : dice.between(0.23, detail ? 0.44 : 0.53)
      const dx = x + (s ? Math.cos(angle) * w * dice.between(0.53, 1.02) : 0)
      const dy = y + (s ? dice.between(-0.66, 0.84) * h : 0) - 2.46
      const dz = z + (s ? Math.sin(angle) * d * dice.between(0.54, 1.04) : 0)
      const hr = h * half
      canopy.lobe(
        dx,
        dy,
        dz,
        w * half,
        hr,
        d * half,
        (a, yy, _c, rad, i, j, k) => {
          const id = hash(i, j, k),
            patch = hash(i >> 1, j >> 1, k >> 1)
          if (rad > 0.59 && rad > 0.59 + patch * 0.46 + id * 0.41) return 0
          const local = ((yy - dy) / hr) * 0.249 + ((dx - a) / half) * 0.143 + (yy + 2.46 - y) * 0.144
          const adj = base + local + (patch - 0.45) * 0.19 + (id - 0.52) * 0.145
          const color = leaves(pal, adj)
          return tint(color, 0.92 + hash(k, i, j) * 0.158)
        },
        LEAF,
        1.41,
      )
    }
  }
  b.voxels(canopy, 0, 2.46, 0, detail ? 0.111 : 0.073)
  if (detail) {
    // Small groups break up the surface. The brightest sprays face the sun.
    for (let n = 0; n < (compact ? 1540 : 4040); n++) {
      const m = dice.int(0, shapes.length - 1)
      const [x, y, z, w, h, d] = shapes[m]
      const a = dice.angle(),
        q = dice.between(-0.95, 1),
        rad = Math.sqrt(1 - q * q) * dice.between(1.02, 1.35)
      const dx = x + Math.sin(a) * rad * w,
        dy = y + h * q,
        dz = z + Math.cos(a) * rad * d
      const light = 0.253 + (dy - 4) * 0.098 - dx * 0.058 + (x - dx) * 0.18 + q * 0.22 + hash(m, 59) * 0.206
      const arms = dice.int(2, 4)
      const dir = dice.angle()
      for (let j = 0; j < arms; j++) {
        const s = (j - (arms - 1) * 0.5) * 0.117
        const c = leaves(pal, light + dice.between(-0.108, 0.165))
        const size = dice.between(0.057, 0.107) * (compact ? 1.16 : 1)
        b.leaf(
          dx + s * Math.cos(dir),
          dy + dice.between(-0.13, 0.13),
          dz + s * Math.sin(dir),
          size,
          dice.shade(c, 0.921, 1.11),
          dice.between(-0.394, 0.15),
          dice.between(-0.26, 0.34),
          dice.between(0.03, 0.763),
          LEAF + dice.int(2, 19),
        )
      }
    }
    if (variant === 3)
      for (let n = 0; n < 44; n++) {
        const [x, y, z, w, , d] = dice.one(shapes)
        const a = dice.between(-1.3, 1.3)
        b.box(x + Math.sin(a) * w, y - 0.44, z + Math.cos(a) * d, 0.14, 0.192, 0.14, 0xffce34, 0.43, 0.13, 0, 220)
      }
  }
}
export function boulder(
  b: Builder,
  x: number,
  z: number,
  r: number,
  moss = true,
  shadow?: ShadeMap,
  y = 0,
  source = 0,
) {
  const rnd = b.r,
    cell = Math.max(0.058, r * 0.132),
    field = new Solid(cell, 3.3 * r, 2.3 * r, 3.25 * r)
  const type = source || rnd.one([0xb4a69a, 0xa09d91, 0xaaa18f, 0x8b8b85])
  const h = r * rnd.between(0.63, 1.12),
    d = r * rnd.between(0.7, 1.05)
  const offset = rnd.int(20, 90)
  field.lobe(
    0,
    0.1 * r,
    0,
    r,
    h,
    d,
    (a, hh, c, dist, i, j, k) => {
      if (hh < -0.14 * r || dist > 0.78 + 0.28 * hash(i >> 1, j >> 1, k + offset) + 0.08 * hash(i, j, k)) return 0
      const t = hash(i, j + offset, k)
      const color = tint(type, (0.67 + (0.27 * hh) / h) * (0.91 + 0.15 * hash(i >> 1, j >> 1, k >> 1) + t * 0.16))
      return moss && hh > h * 0.2 && noise((a / r) * 3, (c / r) * 3, offset) > 0.57 + (0.6 - hh / h) * 0.22
        ? blend(color, 0x83a135, 0.32 + t * 0.56)
        : color
    },
    0,
    1.18,
  )
  b.at(x, y, z, rnd.angle(), () => b.voxels(field))
  shadow?.stamp(x, z, r * 1.72, 0.49)
}
export function shrub(
  b: Builder,
  x: number,
  z: number,
  r: number,
  palette = 4,
  berries = false,
  shadow?: ShadeMap,
  y = 0,
) {
  const p = canopies[palette],
    d = b.r
  const unit = Math.max(0.059, r / 10),
    f = new Solid(unit, r * 3.32, r * 2.35)
  const sprays = new Dice(d.seed + 7129)
  for (let m = 0; m < 5; m++) {
    const a = (m - 1) * 1.571 + d.between(-0.44, 0.44),
      dx = (m ? 0.55 : 0) * Math.cos(a) * r,
      dz = (m ? 0.54 : 0) * Math.sin(a) * r
    const h = (m ? d.between(0.42, 0.82) : d.between(0.82, 1.08)) * r,
      rad = (m ? 0.56 : 0.69) * r
    f.lobe(
      dx,
      0.32 * rad,
      dz,
      rad,
      h,
      rad,
      (u, v, _w, dist, i, j, k) => {
        const q = hash(i + 1, j + 52, k)
        if (dist > 0.62 + 0.56 * hash(i >> 1, j, k >> 1) + 0.22 * q || v < -0.02) return 0
        return leaves(p, 0.06 + (v / h) * 0.57 + q * 0.17 - u * 0.1 + hash(i, j >> 1, k) * 0.11)
      },
      LEAF,
      1.4,
    )
  }
  b.at(x, y, z, d.angle(), () => {
    b.voxels(f, 0, 0, 0, 0.084)
    const amount = r > 1.3 ? 169 : 125
    for (let i = 0; i < amount; i++) {
      const a = sprays.angle(),
        h = sprays.between(0.15, 1.02),
        t = r * (1.09 - 0.49 * h) * sprays.between(0.86, 1.19)
      const u = Math.sin(a) * t,
        w = Math.cos(a) * t
      const c = leaves(p, 0.057 + 0.59 * h + sprays.between(0.02, 0.23) - 0.049 * u)
      b.leaf(u, h * r, w, sprays.between(0.05, 0.13) * Math.sqrt(r), c, -a, 0.14, 0.53, LEAF)
      b.leaf(
        u + 0.06,
        h * r - 0.071,
        w + 0.067,
        sprays.between(0.056, 0.118) * Math.sqrt(r),
        tint(c, 0.87),
        -a + 0.541,
        -0.15,
        0.42,
        LEAF,
      )
    }
  })
  shadow?.stamp(x, z, r * 1.65, 0.53)
  if (berries)
    for (let i = 0; i < 15; i++) {
      const a = d.angle(),
        h = d.between(0.39, 0.96),
        dist = (1.04 - h * 0.39) * r
      const u = x + Math.cos(a) * dist,
        v = y + h * r,
        w = z + Math.sin(a) * dist
      for (let n = 0; n < 3; n++)
        b.box(
          u + Math.cos(a + 1.6) * n * 0.068,
          v + (n === 1 ? 0.06 : 0),
          w + Math.sin(a + 1.6) * n * 0.068,
          0.095,
          0.102,
          0.098,
          d.one([0xe32e31, 0xb51b2b, 0xf54d3e]),
          0.45,
          0,
          0,
          LEAF,
        )
    }
}
export const flowers = [0xfff8d7, 0xfff7dc, 0xffbe13, 0xffdb31, 0xb8a0f4, 0xff9623]
export function daisy(
  b: Builder,
  x: number,
  y: number,
  z: number,
  h: number,
  col: number,
  a: number = b.r.angle(),
) {
  const u = h * 0.192
  b.box(x, y + h * 0.49, z, u * 0.58, h, u * 0.55, 0x627724, a, 0, 0, LEAF)
  b.box(x + 0.042, y + h * 0.56, z, u * 1.88, u * 0.5, u, 0x91aa28, a, 0.57, 0, LEAF)
  const p = y + h
  b.box(x, p, z, u * 3, u * 0.65, u, col, a, 0, 0.22, STEM * 0.58)
  b.box(x, p, z, u, u * 0.64, u * 3, col, a, 0, 0.22, STEM * 0.58)
  b.box(x, p + 0.027, z, u * 1.25, u * 0.82, u * 1.25, 0xffae12, a, 0, 0.22, STEM * 0.58)
}
export function tuft(b: Builder, x: number, y: number, z: number, h: number, col: number, amount = 4) {
  const d = b.r
  for (let i = 0; i < amount; i++) {
    const a = d.angle(),
      w = h * d.between(0.14, 0.28),
      l = h * d.between(0.65, 1.35)
    const f = i ? d.between(0.21, 0.98) : 0.1
    b.box(
      x + Math.cos(a) * l * f * 0.57,
      y + l * 0.36,
      z - Math.sin(a) * l * f * 0.57,
      w,
      l,
      w * 0.74,
      d.shade(col, 0.76, 1.15),
      a,
      -f,
      0,
      STEM * 0.5,
    )
  }
}
export function mushroom(b: Builder, x: number, y: number, z: number, s: number, magic = false) {
  b.at(
    x,
    y,
    z,
    b.r.angle(),
    () => {
      b.box(0, 0.14, 0, 0.101, 0.268, 0.108, magic ? 0xe0edf7 : 0xffe6c1)
      b.box(0, 0.063, 0, 0.15, 0.13, 0.15, 0xe5c896)
      b.box(0, 0.235, 0, 0.28, 0.053, 0.26, 0xf2cf94)
      const c = magic ? 0x33e6ee : 0xe2411a
      for (const i of [0, 1, 2]) {
        b.box(
          0,
          0.274 + i * 0.042,
          0,
          0.31 - i * 0.062,
          0.078,
          0.31 - i * 0.045,
          tint(c, 0.87 + 0.08 * i),
          0,
          0,
          0,
          magic ? 201 : 0,
        )
      }
      b.box(0.095, 0.354, -0.065, 0.047, 0.045, 0.054, 0xfff5c2)
      b.box(-0.045, 0.395, 0.035, 0.054, 0.03, 0.046, 0xfff5c2)
      b.box(-0.145, 0.317, -0.035, 0.052, 0.044, 0.061, 0xfff5c2)
    },
    s,
    b.r.between(-0.27, 0.27),
  )
}

export function pine(b: Builder, x: number, z: number, height: number, snow: boolean, base = 0) {
  const d = b.r
  b.at(
    x,
    base,
    z,
    d.angle(),
    () => {
      b.box(0, 0.34, 0, 0.08, 0.68, 0.085, 0x825132)
      for (let l = 0; l < 5; l++) {
        let r = 0.27 - l * 0.036
        const h = 0.29 + l * 0.14
        for (let j = 0; j < 3; j++) {
          const w = r * (1 - j * 0.21),
            c = blend(0x17473c, 0x5b9761, l * 0.1 + j * 0.12)
          b.box(0, h + j * 0.059, 0, w * 1.53, 0.077, w * 1.6, c, l * 1.57, 0, 0, LEAF)
          b.box(0, h + j * 0.059, 0, w * 1.53, 0.075, w * 1.56, d.shade(c), d.between(0.39, 0.95), 0, 0, LEAF)
          for (let k = 0; k < 8; k++) {
            const a = (k * PI) / 4 + l * 1.3,
              sz = w * 0.58,
              dist = w * d.between(0.78, 1.13)
            const u = Math.sin(a) * dist,
              v = Math.cos(a) * dist,
              q = h + 0.06 * j - d.between(0.014, 0.047)
            b.box(u, q, v, sz, 0.093, sz * 1.42, d.shade(c), a, 0, 0.3, LEAF)
            if (snow) b.box(u, q + 0.056, v, sz * 1.1, 0.04, sz * 1.44, d.shade(0xe4f6ff), a, 0, 0.3, LEAF)
          }
          if (snow) b.box(0, h + j * 0.059 + 0.046, 0, w * 1.56, 0.052, w * 1.66, 0xe6f4ff, l * 1.57, 0, 0, LEAF)
        }
      }
      b.box(0, 1.01, 0, 0.078, 0.157, 0.081, snow ? 0xf9fcff : 0x53865c)
    },
    height,
  )
}
