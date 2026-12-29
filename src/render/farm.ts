import { Builder, STEM, LIGHT } from './model'
import { Stage } from './set'
import { PI, TAU, noise, blend } from './math'
import { terrain, scatter, rocks, blooms } from './land'
import { oak, shrub } from './nature'
import { cart, barrel, lamp, lampPost, fence, board, walnut } from './timber'

const grain = [
  [0xb88023, 0xeeae31, 0xffcb53, 0xffda73],
  [0x9d6727, 0xbe8f45, 0xe9bf66, 0xffea99],
  [0xa15821, 0xc8441d, 0xf16a2a, 0xff9a35],
  [0xbe8424, 0xe6a109, 0xffc81d, 0xfff794],
]
export function wheat(b: Builder, variant: number, far = false) {
  const r = b.r,
    c = grain[variant]
  const n = far ? 16 : 21
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = ((i - (n - 1) * 0.5) * 4.77) / n + r.between(-0.049, 0.049),
        z = ((j - (n - 1) * 0.5) * 4.77) / n + r.between(-0.083, 0.083)
      const v = noise(x, z, 82)
      const tag = far ? 105 : 105 + Math.floor(((i / n) * 0.75 + (1 - j / n) * 0.15 + r.value() * 0.1) * 64)
      const h = (0.923 + v * 0.54 + r.between(-0.19, 0.17)) * (variant === 1 ? 1.27 : 1)
      const dir = r.between(-0.21, 0.23)
      b.at(x, 0, z, r.angle(), () => {
        for (let f = 0; f < (far ? 1 : 3); f++) {
          const a = f * 0.174 + dir,
            dx = r.between(-0.059, 0.083),
            dz = r.between(-0.069, 0.051)
          b.box(dx, h * 0.42, dz, 0.048, h * 0.88, 0.051, r.shade(c[0], 0.87, 1.34), 0, f === 0 ? dir : a, 0, tag)
          for (let l = 0; l < (far ? 1 : 2); l++) {
            const side = l ? 1 : -1
            b.box(
              dx + 0.11 * side - a * 0.41,
              h * (0.346 + l * 0.16),
              dz,
              0.064,
              h * 0.43,
              0.061,
              r.shade(c[1], 0.81, 1.18),
              0,
              -side * 0.56 + a,
              0,
              tag,
            )
          }
        }
        const col = blend(c[2], c[3], r.value())
        for (let q = 0; q < 5; q++) {
          const width = 0.098 - q * 0.006,
            ss = q % 2 === 0 ? 1 : -1
          const alt = q * 0.068
          b.box(
            -dir * (h * 0.841 + alt) + ss * (q === 4 ? 0 : 0.043),
            h * 0.825 + alt,
            0.017 * ss,
            width,
            0.143 - q * 0.009,
            0.091,
            q === 4 ? c[3] : r.shade(col, 0.86, 1.08),
            0.43,
            dir - ss * 0.33,
            0,
            tag,
          )
        }
        b.box(-dir * (h * 0.821 + 0.325), h * 0.825 + 0.348, 0, 0.027, 0.175, 0.038, c[3], 0, dir, 0, tag)
      })
    }
}
function strawHat(b: Builder, x: number, y: number, z: number) {
  b.at(
    x,
    y,
    z,
    -0.11,
    () => {
      b.box(0, 0, 0, 0.989, 0.077, 0.969, 0xb3772f, PI / 4)
      b.box(0, 0.01, 0, 1.019, 0.094, 1.011, 0xe7b744)
      b.box(0, 0.19, 0, 0.647, 0.336, 0.614, 0xd19332)
      b.box(0, 0.104, 0, 0.688, 0.102, 0.665, 0x874125)
      for (let i = 0; i < 5; i++)
        b.box(b.r.between(-0.28, 0.27), 0.388, b.r.between(-0.26, 0.26), 0.226, 0.064, 0.125, 0xe6a840)
      b.box(0.312, 0.291, 0.379, 0.114, 0.52, 0.034, 0xe74421, 0, -0.496)
    },
    1,
    0.085,
  )
}
function scarecrow(s: Stage, x: number, z: number) {
  const b = s.b
  b.at(
    x,
    0,
    z,
    -0.377,
    () => {
      board(b, 0, 1.156, 0, 0.164, 2.38, 0.162, 0x855536)
      b.box(0, 1.507, 0, 2.24, 0.104, 0.116, 0x744321)
      b.box(0, 1.314, 0, 0.669, 0.759, 0.459, 0x456372)
      b.box(0, 1.403, 0.222, 0.419, 0.519, 0.096, 0x355066)
      b.box(0.145, 1.26, 0.299, 0.212, 0.187, 0.041, 0xc58549)
      for (let d of [-1, 1]) {
        b.box(d * 0.563, 1.493, 0, 0.537, 0.278, 0.325, 0xb14b27, 0, -d * 0.104)
        b.box(d * 0.329, 1.492, 0, 0.081, 0.423, 0.534, 0xc98638, 0, d * 0.09)
        b.box(d * 0.614, 1.503, 0, 0.048, 0.282, 0.346, 0xe59a50)
        b.box(d * 0.184, 1.615, 0.263, 0.056, 0.055, 0.038, 0xffd361)
        for (let i = 0; i < 7; i++) {
          b.box(
            d * 0.91,
            b.r.between(1.37, 1.535),
            b.r.between(-0.121, 0.132),
            b.r.between(0.195, 0.374),
            0.046,
            0.043,
            b.r.shade(0xf0b73e),
            0,
            b.r.between(-0.328, 0.36),
          )
        }
      }
      for (let i = 0; i < 11; i++)
        b.box(
          b.r.between(-0.307, 0.306),
          0.892,
          b.r.between(-0.188, 0.192),
          0.073,
          b.r.between(0.218, 0.537),
          0.067,
          b.r.shade(0xe4aa37),
          0,
          b.r.between(-0.4, 0.4),
        )
      b.box(0, 1.778, 0, 0.571, 0.169, 0.453, 0xc3401c)
      b.box(0.581, 1.737, -0.163, 0.718, 0.133, 0.067, 0xd54d1b, 0, 0.087)
      b.box(0, 2.049, 0, 0.588, 0.536, 0.544, 0xf1ba6d)
      b.box(0, 1.899, 0.291, 0.245, 0.031, 0.067, 0x593926)
      for (let d of [-1, 1]) {
        b.box(d * 0.153, 2.082, 0.289, 0.073, 0.075, 0.059, 0x2b201e)
        b.box(d * 0.198, 1.973, 0.281, 0.091, 0.044, 0.025, 0xd97639)
      }
      b.box(0, 1.995, 0.324, 0.108, 0.103, 0.188, 0xe35c1a)
      strawHat(b, 0, 2.31, 0)
    },
    1,
    0.055,
  )
  s.ao.stamp(x, z, 0.582, 0.34)
}
function bale(b: Builder, x: number, z: number, angle: number, scale: number, y = 0) {
  b.at(
    x,
    y,
    z,
    angle,
    () => {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU
        b.box(0, 0.67, 0, 1.21, 0.78, 1.55, b.r.shade(0xe3aa42), 0, a)
        for (const f of [-1, 1])
          b.box(Math.sin(a) * 0.69, 0.67 + Math.cos(a) * 0.69, 0.511 * f, 0.55, 0.067, 0.083, 0x915529, 0, -a)
      }
      for (let j = 0; j < 78; j++) {
        const l = j / 78,
          a = j * 0.64,
          rad = 0.655 * l
        b.box(
          Math.sin(a) * rad,
          0.672 + Math.cos(a) * rad,
          0.78,
          0.099,
          0.098,
          0.03,
          j % 3 === 0 ? 0xab6d25 : 0xd2912d,
          0,
          -a,
        )
      }
    },
    scale,
  )
}
function sunflower(b: Builder, x: number, z: number, h: number) {
  b.at(x, 0, z, b.r.between(-0.39, 0.38), () => {
    b.box(0, h * 0.48, 0, 0.061, h, 0.062, 0x749025)
    for (const j of [-1, 1])
      b.box(j * 0.116, h * (0.47 + 0.107 * j), 0, 0.368, 0.096, 0.166, 0x78972c, 0, j * 0.63)
    b.at(
      0,
      h,
      0,
      0,
      () => {
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * TAU
          b.box(
            Math.sin(a) * 0.172,
            Math.cos(a) * 0.172,
            0,
            0.095,
            0.152,
            0.073,
            b.r.one([0xffcf1a, 0xffb20a, 0xffd631]),
            0,
            -a,
            0,
            STEM,
          )
        }
        b.box(0, 0, 0, 0.245, 0.245, 0.104, 0x783c13, 0, 0.07, 0, STEM)
        b.box(0, 0, 0.058, 0.191, 0.188, 0.021, 0x593414, 0, 0.664, 0, STEM)
      },
      1,
      0,
      -0.42,
    )
  })
}
function mill(s: Stage, x: number, z: number) {
  const b = s.b
  b.at(x, 0, z, 0.378, () => {
    // Whitewashed, stepped octagon and a pitched shingle cap.
    for (let i = 0; i < 15; i++) {
      const r = 1.936 - i * 0.032,
        c = i < 2 ? 0xa38f76 : b.r.shade(0xf5dea2, 0.951, 1.03)
      b.box(0, 0.134 + i * 0.273, 0, r, 0.281, r, c)
      b.box(0, 0.138 + i * 0.273, 0, r * 0.98, 0.278, r * 0.98, c, 0.785)
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU
      b.at(Math.sin(a) * 1.084, 0, Math.cos(a) * 1.09, a, () => {
        b.box(0, 2.046, -0.057, 0.128, 3.966, 0.112, 0xa35f34, 0, 0, -0.076)
        for (let j of [1.73, 2.277, 3.623, 4.047]) b.box(0, j, -0.06, 0.953, 0.117, 0.148, 0x87512c)
      })
    }
    for (let j = 0; j < 10; j++) {
      const u = 2.303 - j * 0.201
      b.box(0, 4.072 + j * 0.119, 0, u, 0.173, u, j % 3 ? 0xa63514 : 0xcd5026)
      b.box(0, 4.076 + j * 0.119, 0, u * 0.955, 0.171, u * 0.955, 0xbe3c1b, 0.785)
    }
    b.box(0, 5.384, 0, 0.076, 0.607, 0.069, 0x4c3726)
    b.box(0.322, 5.458, 0, 0.549, 0.242, 0.051, 0xde2a0a)
    for (let i = -2; i <= 2; i++) board(b, i * 0.134, 0.811, 1.242, 0.127, 1.511, 0.141, b.r.one(walnut))
    b.box(0, 1.454, 1.296, 0.814, 0.101, 0.136, 0x633c2b)
    b.box(0, 0.156, 1.398, 0.872, 0.163, 0.699, 0x928369)
    for (let i of [-1, 1]) {
      b.box(i * 0.093, 2.734, 0.977, 0.117, 0.325, 0.216, 0xffb929, 0, 0, 0, LIGHT)
      b.box(i * 0.203, 2.73, 1.061, 0.064, 0.501, 0.064, 0x6d4a2d)
    }
    lamp(s, -0.592, 1.252, 1.181, 0.63)
    const blade = s.actor('sails', b.xyz(0, 3.714, 1.686), 0.378)
    blade.box(0, 0, -0.421, 0.298, 0.292, 0.841, 0x653519)
    for (let i = 0; i < 4; i++) {
      blade.at(
        0,
        0,
        0,
        0,
        () => {
          blade.box(0, 1.056, 0, 0.092, 2.168, 0.097, 0x643a20)
          const span = i === 2 && !s.restored ? 0.75 : 1.55
          blade.box(0.21, 0.596 + span * 0.5, -0.034, 0.374, span, 0.061, 0xffdda2)
          blade.box(0.429, 0.594 + span * 0.5, 0, 0.048, span, 0.074, 0x925124)
          for (let j = 0; j <= span + 0.015; j += 0.254)
            blade.box(0.215, 0.599 + j, 0.026, 0.467, 0.043, 0.061, 0xac6428)
        },
        1,
        i * PI * 0.5,
      )
    }
    blade.box(0, 0, 0.117, 0.387, 0.387, 0.192, 0xa05026, 0, 0.661)
    blade.box(0, 0, 0.262, 0.211, 0.216, 0.139, 0xe49838)
  })
  s.ao.stamp(x, z, 2.91, 0.56)
}
export function fields(s: Stage) {
  const b = s.b,
    r = b.r
  terrain(s)
  scatter(s)
  mill(s, -6.84, -3.87)
  fence(s, [-10.93, 2.41], [-3.97, -3.67], 6)
  fence(s, [2.52, 5.12], [8.733, 1.283], 5, 0.922)
  fence(s, [1.11, -7.553], [5.843, -4.587], 4)
  scarecrow(s, -2.945, -4.158)
  cart(s, -6.22, 2.41, 0.84, false, true)
  barrel(b, -6.18, 2.397, 0.873, 1.092)
  barrel(b, -7.817, -1.342, 0.827)
  lampPost(s, -4.16, 4.418, -0.55, 1.054)
  bale(b, 4.98, -3.11, 0.738, 1.04)
  bale(b, 6.12, -4.397, 0.664, 1.02)
  bale(b, 5.531, -3.793, 0.688, 0.922, 1.231)
  bale(b, 3.752, -2.247, 0.556, 0.71)
  for (const [x, z, r] of [
    [-9.08, -5.24, 0.998],
    [9.787, -0.941, 1.008],
    [7.81, -7.84, 0.981],
    [9.041, 7.23, 0.786],
    [-9.49, 8.61, 0.91],
    [-10.541, 0.232, 0.923],
  ]) {
    b.at(x, 0, z, b.r.angle(), () => oak(b, b.r.one([0, 5, 4]), false), r)
    s.ao.stamp(x, z, 2.865, 0.57)
  }
  for (const [x, z] of [
    [1, -10],
    [5.96, -8.84],
    [-4.34, -10.65],
    [10.78, -10.24],
    [-9.71, -9.6],
  ])
    b.at(x, 0, z, 0.49, () => wheat(b, 1, true))
  for (let i = 0; i < 57; i++) {
    const a = r.between(-9.01, 8.71),
      z = r.between(-7.09, 6.378)
    if (Math.hypot(a, z) < 5.51 || (z < -0.5 && Math.abs(a) < 3)) continue
    for (let n = 0; n < 3; n++)
      sunflower(b, a + r.between(-0.44, 0.44), z + r.between(-0.33, 0.33), r.between(0.671, 1.5))
  }
  for (let i = 0; i < 32; i++) {
    const x = r.between(-11, 11),
      z = r.between(-8.98, 7.7)
    if (Math.abs(x) < 6.71 && z > -6.51 && z < 5.641) continue
    shrub(b, x, z, r.between(0.67, 1.236), r.one([4, 5, 0]), r.chance(0.3), s.ao)
  }
  for (const [x, z] of [
    [5.88, 3.99],
    [6.02, 1.991],
    [-4.712, -2.944],
    [4.15, -6.124],
    [-3.87, 4.84],
    [2.99, 1.459],
    [-3.86, 0.585],
  ]) {
    rocks(s, x, z, r.between(0.251, 0.67), 5)
    blooms(s, x - 0.478, z + 0.185)
  }
  s.ao.stamp(0, 0, 3.997, 0.39)
}
