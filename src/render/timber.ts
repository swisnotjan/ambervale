import { Builder, LIGHT } from './model'
import { PI, TAU, tint, type P2 } from './math'
import type { Stage } from './set'
const iron = 0x4a4542,
  bark = 0x62391f
export const walnut = [0x8e552b, 0x96592e, 0x754421, 0x864a24, 0xab6d3e]
export const oakWood = [0xba7c41, 0xa96938, 0xc68a4e, 0xba7d43, 0xac6a32]
export const pale = [0xd49653, 0xe5a95b, 0xcd8944]
export function log(b: Builder, x: number, y: number, z: number, r = 0.22, len = 1.6, angle = 0, pitch = 0) {
  b.at(
    x,
    y,
    z,
    angle,
    () => {
      b.box(0, 0, 0, r * 1.72, r * 1.72, len, 0x724324, 0, PI / 4)
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4
        b.box(
          Math.sin(a) * r * 0.9,
          Math.cos(a) * r * 0.9,
          0,
          r * 0.82,
          r * 0.3,
          len + b.r.between(0.006, 0.026),
          b.r.one(walnut),
          0,
          -a,
        )
      }
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++) {
          const size = r * (1.39 - i * 0.35),
            u = len / 2 + 0.011 + 0.006 * i
          const color = [0xe7a75b, 0xc48140, 0xffcb76, 0xb67033][i]
          b.box(0, 0, u * s, size * 1.155, size * 0.666, 0.021, color)
          b.box(0, 0, u * s, size * 0.666, size * 1.155, 0.021, color)
          b.box(0, 0, (u + 0.001) * s, size * 0.97, size * 0.97, 0.021, color)
        }
    },
    1,
    0,
    pitch,
  )
}
export function board(
  b: Builder,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: number,
  n = 2,
) {
  b.box(x, y, z, w, h, d, c)
  for (let i = 0; i < n; i++) {
    const len = b.r.between(0.1, 0.53)
    if (w > h && w > d)
      b.box(
        x + b.r.between(-0.5 + len * 0.5, 0.5 - len * 0.5) * w,
        y + h * b.r.between(-0.34, 0.34),
        z + d * 0.5,
        w * len,
        0.018,
        0.009,
        tint(c, b.r.between(0.54, 1.3)),
      )
    else if (d > h)
      b.box(
        x + w * b.r.between(-0.36, 0.36),
        y + h * 0.5,
        z + b.r.between(-0.5 + len * 0.5, 0.5 - len * 0.5) * d,
        0.018,
        0.014,
        d * len,
        tint(c, b.r.between(0.54, 1.3)),
      )
    else
      b.box(
        x + w * b.r.between(-0.34, 0.34),
        y + h * b.r.between(-0.5 + len * 0.5, 0.5 - len * 0.5),
        z + d * 0.5,
        0.018,
        h * len,
        0.013,
        tint(c, b.r.between(0.5, 1.33)),
      )
  }
}
export function barrel(b: Builder, x: number, z: number, scale = 1, y = 0, water = false) {
  b.at(
    x,
    y,
    z,
    b.r.angle(),
    () => {
      for (let i = 0; i < 12; i++) {
        const a = (i * TAU) / 12
        b.at(Math.sin(a) * 0.38, 0.54, Math.cos(a) * 0.38, a, () => {
          const c = b.r.one(walnut)
          board(b, 0, 0, 0.026, 0.211, 0.68, 0.083, c)
          for (let j of [-1, 1]) {
            b.box(0, 0.387 * j, -0.015, 0.198, 0.26, 0.09, c, 0, 0, -0.17 * j)
            b.box(0, 0.302 * j, 0.06, 0.24, 0.093, 0.045, b.r.shade(iron))
            b.box(0, 0.482 * j, 0.015, 0.227, 0.05, 0.036, b.r.shade(iron))
            if (i % 2 === 0) b.box(0, 0.306 * j, 0.088, 0.035, 0.037, 0.021, 0x9a8b76)
          }
        })
      }
      for (let i = -2; i <= 2; i++)
        b.box(
          i * 0.139,
          0.987,
          0,
          0.136,
          0.045,
          2 * Math.sqrt(0.34 ** 2 - (i * 0.139) ** 2),
          water ? 0x3e8793 : b.r.one(oakWood),
        )
    },
    scale,
  )
}
export function crate(b: Builder, x: number, y: number, z: number, sz = 0.9, a = 0) {
  b.at(
    x,
    y,
    z,
    a,
    () => {
      b.box(0, 0.5, 0, 0.97, 0.96, 0.96, 0x59351e)
      for (let i = -2; i <= 2; i++) board(b, i * 0.18, 0.985, 0, 0.175, 0.032, 0.88, b.r.one(walnut))
      for (let i = 0; i < 4; i++) {
        b.at(0, 0, 0, i * PI * 0.5, () => {
          for (let j = 0; j < 4; j++) board(b, 0, 0.24 + j * 0.18, 0.494, 0.91, 0.172, 0.028, b.r.one(walnut))
          for (let j of [-1, 1]) {
            board(b, 0, 0.5 + 0.435 * j, 0.498, 1.04, 0.138, 0.07, b.r.one(oakWood))
            board(b, 0.435 * j, 0.5, 0.5, 0.133, 0.73, 0.067, b.r.one(oakWood))
            for (const k of [0.075, 0.92]) b.box(j * 0.44, k, 0.545, 0.04, 0.04, 0.019, iron)
          }
          b.box(0, 0.5, 0.529, 0.11, 1.03, 0.045, b.r.one(oakWood), 0, 0.785)
        })
      }
    },
    sz,
  )
}
export function lamp(s: Stage, x: number, y: number, z: number, scale = 1) {
  const b = s.b
  b.at(
    x,
    y,
    z,
    0,
    () => {
      s.glow(s.zone === 'mine' ? 1.91 : s.zone === 'snow' ? 1.12 : 0.535)
      b.box(0, 0, 0, 0.29, 0.43, 0.29, 0xffca53, 0, 0, 0, LIGHT)
      b.box(0, 0.018, 0, 0.302, 0.29, 0.302, 0xffed94, 0, 0, 0, LIGHT)
      for (const i of [-1, 1]) {
        b.box(0, i * 0.241, 0, 0.405, 0.071, 0.405, 0x3a2f28)
        b.box(0, i * 0.286, 0, 0.353, 0.04, 0.353, 0x94613a)
        for (const j of [-1, 1]) b.box(i * 0.166, 0, j * 0.166, 0.044, 0.466, 0.044, 0x3a2a1c)
      }
      b.box(0, 0.333, 0, 0.297, 0.073, 0.297, 0x533926)
      b.box(0, 0.406, 0, 0.144, 0.097, 0.142, 0x372e29)
      b.box(0, 0.484, 0, 0.052, 0.177, 0.045, 0x2d2726)
    },
    scale,
  )
}
export function lampPost(s: Stage, x: number, z: number, angle = 0, scale = 1, y = 0) {
  const b = s.b
  b.at(
    x,
    y,
    z,
    angle,
    () => {
      board(b, 0, 1.19, 0, 0.204, 2.4, 0.202, 0x9a6337, 5)
      b.box(0, 0.24, 0, 0.28, 0.46, 0.28, 0x674225)
      for (let h of [0.46, 1.89, 2.33]) b.box(0, h, 0, 0.24, 0.082, 0.241, iron)
      board(b, 0.286, 2.18, 0, 1.09, 0.164, 0.247, 0x94572a)
      b.box(0.74, 2.18, 0, 0.092, 0.183, 0.265, iron)
      b.box(0.168, 1.943, 0, 0.109, 0.523, 0.107, 0x724121, 0, -0.81)
      b.box(0.596, 2.015, 0, 0.048, 0.329, 0.057, 0x393136)
      lamp(s, 0.596, 1.568, 0, 1.04)
      b.box(0, 2.123, 0.133, 0.058, 0.053, 0.04, 0x393431)
    },
    scale,
  )
  s.ao.stamp(x, z, 0.49 * scale, 0.45)
}
export function fence(s: Stage, start: P2, end: P2, count: number, scale = 1, y = 0) {
  const b = s.b
  const dx = end[0] - start[0],
    dz = end[1] - start[1],
    a = -Math.atan2(dz, dx),
    w = Math.hypot(dx, dz) / count
  for (let i = 0; i <= count; i++) {
    const x = start[0] + (i * dx) / count,
      z = start[1] + (i * dz) / count
    s.ao.stamp(x, z, 0.42, 0.45)
    b.at(
      x,
      y,
      z,
      a,
      () => {
        const h = b.r.between(1.05, 1.23)
        board(b, 0, h * 0.5, 0, 0.21, h, 0.228, b.r.one(walnut), 4)
        b.box(0, h - 0.021, 0, 0.219, 0.058, 0.239, b.r.one(oakWood))
        b.box(0.043, h + 0.013, 0.018, 0.053, 0.015, 0.168, 0xa56a37)
        for (const q of [0.32, 0.81]) {
          if (i !== count) {
            board(b, (w * 0.5) / scale, q, -0.042, w / scale, 0.17, 0.129, b.r.one(oakWood))
            b.box((w * 0.36) / scale, q + 0.08, -0.041, (w * 0.67) / scale, 0.026, 0.11, 0xd39852)
          }
          b.box(0, q, 0.121, 0.046, 0.048, 0.02, iron)
        }
      },
      scale,
      b.r.between(-0.035, 0.035),
    )
  }
}
export function woodShed(s: Stage, x: number, z: number, angle: number) {
  const b = s.b
  b.at(x, 0, z, angle, () => {
    for (let i = -6; i <= 6; i++) {
      board(b, i * 0.219, 1.035, -0.78, 0.212, 2.09, 0.104, b.r.one(walnut))
      board(b, i * 0.22, 0.12, 0, 0.217, 0.13, 1.86, b.r.one(oakWood))
    }
    for (let i of [-1, 1]) {
      for (let j of [-1, 1]) {
        const u = i * 1.29,
          v = j * 0.72
        board(b, u, 1.13, v, 0.201, 2.28, 0.208, b.r.one(walnut), 5)
        b.box(u, 0.194, v, 0.257, 0.338, 0.261, 0x5d452f)
        b.box(u, 0.36, v, 0.27, 0.078, 0.277, iron)
        b.box(u - i * 0.18, 1.96, v, 0.118, 0.616, 0.178, b.r.one(walnut), 0, i * 0.73)
      }
      for (let j = 0; j < 5; j++) board(b, i * 1.265, 0.28 + j * 0.339, 0, 0.119, 0.315, 1.48, b.r.one(walnut))
      b.box(0, 2.113, 0.79 * i, 3.01, 0.231, 0.16, 0x90512b)
      b.box(i * 1.27, 2.11, 0.89, 0.075, 0.08, 0.062, iron)
    }
    // Offset split shingles. A raised lip on each board casts a thin dark seam.
    for (const side of [-1, 1]) {
      b.at(
        0,
        2.91,
        0,
        0,
        () => {
          b.box(0, -0.098, 0.721 * side, 3.49, 0.117, 1.59, 0x673618)
          for (let r = 0; r < 4; r++)
            for (let i = -5; i <= 5; i++) {
              const u = i * 0.309 + (r % 2 ? -0.052 : 0.017),
                v = (0.197 + r * 0.365) * side
              const c = b.r.one([0x87532a, 0xb57736, 0xbb8549, 0x9a612e, 0x985e32, 0x81502b])
              board(b, u, 0.055 - r * 0.027, v, 0.304, b.r.between(0.072, 0.093), b.r.between(0.448, 0.496), c, 3)
              b.box(u, 0.108 - r * 0.027, v - 0.121 * side, 0.028, 0.02, 0.026, 0x66442a)
            }
          for (const i of [-1, 1]) b.box(i * 1.704, -0.102, 0.72 * side, 0.14, 0.164, 1.61, 0x744224)
        },
        1,
        0,
        side * 0.553,
      )
    }
    b.box(0, 3.013, 0, 3.61, 0.14, 0.162, 0x89502b)
    b.box(0, 3.084, 0, 3.56, 0.046, 0.161, 0xcf8c48)
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 5 - Math.floor(j * 0.5); i++) {
        log(
          b,
          -0.94 + i * 0.445 + (j % 2 ? 0.089 : 0),
          0.384 + j * 0.384,
          b.r.between(0.065, 0.19),
          0.205,
          b.r.between(1.46, 1.71),
          b.r.between(-0.021, 0.022),
        )
      }
    lamp(s, 1.25, 1.614, 1.003, 0.8)
    barrel(b, 1.97, 0.436, 1.04)
    log(b, -0.21, 0.222, 1.362, 0.22, 1.38, 1.29)
    log(b, -0.61, 0.183, 1.842, 0.178, 1.49, 1.18)
    b.box(-1.6, 0.47, 0.38, 0.3, 0.86, 0.27, bark, 0, -0.18)
  })
  s.ao.stamp(x, z, 3.31, 0.75, 2.26, angle)
  s.ao.stamp(x + 1.6, z + 0.23, 0.92, 0.4)
}
export function wheel(b: Builder, x: number, y: number, z: number, r: number, metal = false) {
  b.at(
    x,
    y,
    z,
    0,
    () => {
      const c = metal ? iron : 0x744021
      b.box(0.021, 0, 0, 0.282, 0.242, 0.24, 0x624932)
      b.box(0.16, 0, 0, 0.047, 0.142, 0.133, iron)
      for (let i = 0; i < 12; i++) {
        const a = (TAU * i) / 12
        b.box(0, Math.cos(a) * 0.424, Math.sin(a) * 0.424, 0.142, 0.118, 0.244, b.r.shade(c), 0, 0, a)
        b.box(0, Math.cos(a) * 0.483, Math.sin(a) * 0.483, 0.153, 0.045, 0.268, b.r.shade(iron), 0, 0, a)
        if (i % 2 === 0) b.box(0, 0, 0, 0.073, 0.839, 0.069, c, 0, 0, a)
      }
    },
    r * 2,
  )
}
export function cart(s: Stage, x: number, z: number, a: number, ore = false, wheat = false, y = 0) {
  const b = s.b
  b.at(x, y, z, a, () => {
    b.box(0, 0.529, 0, 1.24, 0.162, 1.63, 0x613a27)
    for (const j of [-1, 1]) {
      for (const i of [0, 1, 2]) {
        const col = ore ? 0x634733 : b.r.one(oakWood)
        b.box(j * (0.578 + i * 0.034), 0.708 + i * 0.194, 0, 0.105, 0.18, 1.58, col, 0, -0.18 * j)
        board(b, 0, 0.709 + i * 0.194, j * 0.79, 1.19 + i * 0.069, 0.176, 0.107, col)
        b.box(j * (0.632 + i * 0.034), 0.705 + i * 0.194, j * 0.816, 0.128, 0.203, 0.146, iron)
      }
      if (!ore) b.box(j * 0.483, 0.44, 1.472, 0.082, 0.093, 2.172, 0xa46c39, 0, 0, 0.18)
      for (const k of [-1, 1]) {
        if (ore || k === 1) wheel(b, j * 0.719, 0.452, ore ? k * 0.574 : 0.026, ore ? 0.316 : 0.447, ore)
        b.box(j * 0.48, 0.862, k * 0.876, 0.109, 0.74, 0.075, ore ? iron : 0x774425)
      }
    }
    if (ore)
      for (let i = 0; i < 35; i++) {
        b.box(
          b.r.between(-0.41, 0.41),
          b.r.between(1.07, 1.325),
          b.r.between(-0.57, 0.57),
          0.309,
          0.27,
          0.347,
          b.r.one([0x585558, 0x3e3a3b, 0x534a48, 0xce7532]),
          b.r.angle(),
          0.3,
          0.12,
        )
      }
    else if (!wheat) {
      for (let i = 0; i < 5; i++)
        log(b, ((i % 3) - 1) * 0.433 + (i >= 3 ? 0.22 : 0), 1.37 + Math.floor(i / 3) * 0.361, 0, 0.216, 1.97)
    }
  })
  s.ao.stamp(x, z, 1.56, 0.45)
}
