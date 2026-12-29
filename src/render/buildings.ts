import type { Zone, State } from '../sim/contract'
import { zones } from '../sim/contract'
import { colorways, built, finalLoad, project } from '../sim/harbor'
import { PI, TAU, tint, type P3 } from './math'
import { type Builder, LIGHT, LEAF } from './model'
import { daisy } from './nature'
import { Stage } from './set'
import { barrel, cart, crate, lampPost, log, oakWood, wheel } from './timber'
import { deciduous, plots } from './coast'

const dark = 0x5e3421,
  brown = 0x925332,
  pale = 0xebbc71,
  ivory = 0xffefc4,
  gold = 0xffb32a,
  iron = 0x383343
const hand = [-1, 1]
const light = (b: Builder, x: number, y: number, z: number, w: number, h: number, d: number, col: number) =>
  b.box(x, y, z, w, h, d, col, 0, 0, 0, LIGHT)
function disk(b: Builder, y: number, r: number, h: number, col: number, lit = false) {
  // Octagonal edges made of narrow, terraced courses.
  for (let i = -4; i <= 4; i++) {
    const a = (2 * r) / 9
    b.box(
      i * a,
      y,
      0,
      a + 0.0005,
      h,
      2 * r * Math.sqrt(1 - (i / 4.7) ** 2),
      i === 0 ? col : b.r.shade(col, 0.956, 1.04),
      0,
      0,
      0,
      lit ? LIGHT : 0,
    )
  }
}
function pennant(b: Builder, x: number, y: number, z: number, c: number, size = 1) {
  b.at(
    x,
    y,
    z,
    0,
    () => {
      b.box(0, 0.465, 0, 0.053, 0.98, 0.054, brown)
      b.box(0, 1.003, 0, 0.108, 0.107, 0.108, gold)
      for (let i = 0; i < 8; i++) {
        const l = i > 4 ? 0.42 - (i - 4) * 0.078 : 0.42
        b.box(
          -(i + 0.5) * 0.084,
          0.755 + 0.053 * Math.sin(i * 0.96),
          0.079 * Math.sin(i * 0.53),
          0.091,
          l,
          0.055,
          c,
          0,
          0,
          0,
          8 + i * 7,
        )
      }
      b.box(-0.243, 0.801, 0.106, 0.128, 0.131, 0.039, gold, 0, PI / 4, 0, 21)
    },
    size,
  )
}
function door(b: Builder, x: number, z: number, y = 0) {
  b.box(x, y + 0.46, z, 0.615, 0.96, 0.131, dark)
  for (let i = -2; i <= 2; i++) b.box(x + i * 0.09, y + 0.421, z + 0.064, 0.083, 0.786, 0.046, b.r.one(oakWood))
  for (const a of hand) b.box(x, y + 0.451 + a * 0.246, z + 0.087, 0.41, 0.054, 0.041, iron)
  b.box(x + 0.122, y + 0.416, z + 0.103, 0.064, 0.071, 0.061, gold)
  b.box(x, y + 0.056, z + 0.22, 0.78, 0.118, 0.472, 0xbfb099)
  b.box(x, y + 0.929, z + 0.008, 0.708, 0.125, 0.18, pale)
}
function glass(b: Builder, x: number, y: number, z: number, size = 0.5, color = 0xffda73) {
  b.at(
    x,
    y,
    z,
    0,
    () => {
      b.box(0, 0, 0, 1, 1.28, 0.13, dark)
      light(b, 0, 0, 0.08, 0.729, 1.03, 0.099, color)
      b.box(0, 0, 0.131, 0.079, 1.051, 0.051, brown)
      b.box(0, 0, 0.132, 0.739, 0.091, 0.052, brown)
      b.box(0, -0.644, 0.12, 1.175, 0.144, 0.352, pale)
      for (const a of hand) {
        b.box(a * 0.565, 0, 0.05, 0.22, 1.129, 0.105, brown)
        for (let j = 0; j < 4; j++) b.box(a * 0.565, j * 0.255 - 0.39, 0.112, 0.206, 0.214, 0.06, 0xb87939)
      }
    },
    size,
  )
}
function stovepipe(s: Stage, x: number, y: number, z: number, w: number, h: number) {
  const b = s.b,
    n = Math.ceil(h / 0.139)
  b.box(x, y + h / 2, z, w, h, w, 0x684433)
  for (let i = 0; i < n; i++) {
    const p = y + ((i + 0.5) * h) / n
    b.box(x, p, z, w + 0.023, h / n - 0.01, w + 0.021, b.r.shade(0x986247))
    b.box(x + 0.111 * ((i % 2) - 0.5), p, z + w * 0.519, 0.018, h / n, 0.016, 0x64382d)
  }
  b.box(x, y + h, z, w * 1.194, 0.127, w * 1.19, iron)
  b.box(x, y + h + 0.064, z, w * 0.761, 0.056, w * 0.762, 0x221820)
  const smoke = s.actor('smoke', b.xyz(x, y + h + 0.16, z), 0, 0.76)
  smoke.box(0, 0, 0, 0.238, 0.221, 0.214, 0xffefdb, 0.53, 0.31, 0.52)
  smoke.box(0.103, 0.109, -0.061, 0.152, 0.159, 0.158, 0xfff9f2, 0.73, 0.11, 0.13)
}
function roof(b: Builder, x: number, y: number, z: number, w: number, d: number, h: number, c: number) {
  const a = Math.atan2(h, w / 2)
  const length = Math.hypot(w / 2, h)
  const n = Math.ceil(length / 0.241),
    m = Math.ceil(d / 0.283)
  b.at(x, y, z, 0, () => {
    for (const f of hand) {
      b.at(
        (f * w) / 4,
        h * 0.5,
        0,
        0,
        () => {
          b.box(0, 0, 0, length + 0.013, 0.109, d, dark)
          for (let i = 0; i < n; i++)
            for (let j = 0; j < m; j++) {
              const dx = length / n,
                dz = d / m
              b.box(
                f * (length * 0.5 - dx * (i + 0.5)),
                0.084,
                (j + 0.5) * dz - d / 2,
                dx * 1.153,
                0.086,
                dz - 0.004,
                b.r.shade(c, 0.873, 1.165),
                0,
                -f * 0.132,
              )
            }
          for (const side of hand) {
            b.box(0, 0.033, side * (d / 2 - 0.022), length + 0.057, 0.176, 0.085, 0x66341f)
            b.box(0, 0.073, side * (d / 2 + 0.011), length + 0.03, 0.038, 0.023, pale)
          }
        },
        1,
        -f * a,
      )
      b.box(f * w * 0.5, 0.014, 0, 0.116, 0.147, d + 0.08, dark)
    }
    b.box(0, h + 0.075, 0, 0.177, 0.153, d + 0.122, tint(c, 0.73))
    for (let j = 0; j < m; j++)
      b.box(0, h + 0.144, ((j + 0.5) * d) / m - d / 2, 0.196, 0.075, d / m - 0.011, b.r.shade(c, 1.02, 1.31))
  })
}
function cottage(b: Builder, w: number, d: number, h: number, rise: number, paint: number, wall = ivory) {
  b.box(0, h * 0.5, 0, w, h, d, wall)
  b.box(0, 0.092, 0, w + 0.123, 0.211, d + 0.117, 0x89817a)
  for (let i = 0; i < 12; i++)
    b.box(0, h + (rise * (i + 0.39)) / 12, 0, w * (1 - i / 12), rise / 12 + 0.019, d, wall)
  for (const j of hand) {
    for (const i of hand) {
      b.box(j * w * 0.49, h * 0.51, i * d * 0.49, 0.118, h + 0.078, 0.117, dark)
      b.box(j * w * 0.49, 0.168, i * d * 0.49, 0.157, 0.239, 0.158, brown)
    }
    for (const y of [0.23, h - 0.04]) b.box(0, y, j * d * 0.51, w + 0.083, 0.088, 0.081, dark)
    b.box(0, h + rise * 0.44, j * d * 0.515, 0.079, rise * 0.89, 0.08, dark)
    for (const i of hand)
      b.beam([i * w * 0.372, h, j * d * 0.515], [0, h + rise * 0.774, j * d * 0.515], 0.063, brown)
    b.at(j * w * 0.51, 0, 0, (j * PI) / 2, () => {
      glass(b, 0, h * 0.586, 0, Math.min(0.46, h * 0.36))
      for (const y of [0.212, h - 0.038]) b.box(0, y, 0, d, 0.072, 0.077, dark)
    })
  }
  roof(b, 0, h - 0.038, 0, w + 0.48, d + 0.438, rise + 0.079, paint)
}
function awning(b: Builder, x: number, z: number, c: number, pies: boolean) {
  b.at(x, 0, z, 0, () => {
    b.box(0, 0.268, 0, 1.293, 0.513, 0.587, 0x985e31)
    for (let i = 0; i < 9; i++) {
      const p = (i - 4) * 0.157,
        col = i % 2 ? ivory : c
      b.box(p, 0.27, 0.246, 0.143, 0.463, 0.136, b.r.one(oakWood))
      b.box(p, 1.197, 0, 0.156, 0.085, 0.893, col, 0, 0, 0.296)
      b.box(p, 1.004, 0.426, 0.156, 0.178, 0.098, col)
      if (i < 7) b.box((i - 3) * 0.17, 0.588, 0.074, 0.154, 0.118, 0.323, pies ? 0xf9b345 : 0x9acdd1, 0, 0, 0.15)
    }
    for (const i of hand) b.box(i * 0.58, 0.741, -0.206, 0.078, 1.264, 0.078, dark)
    b.box(0, 0.509, 0, 1.399, 0.072, 0.66, pale)
  })
}
function crane(b: Builder, x: number, z: number, y: number, a: number) {
  b.at(x, y, z, a, () => {
    b.box(0, 0.192, 0, 0.48, 0.41, 0.48, iron)
    b.box(0, 0.974, 0, 0.193, 1.83, 0.183, brown)
    b.box(0.463, 1.822, 0, 1.652, 0.158, 0.185, brown, 0, 0.201)
    b.beam([0.012, 1.07, 0], [0.829, 1.857, 0], 0.109, pale)
    b.box(1.134, 1.5, 0, 0.034, 1.112, 0.034, iron)
    wheel(b, 1.132, 1.956, 0, 0.166, true)
    b.box(1.121, 0.97, 0, 0.239, 0.101, 0.092, gold)
    crate(b, 1.142, 0.414, 0, 0.483)
  })
}
function planter(b: Builder, x: number, z: number, y: number, c: number) {
  b.box(x, y, z, 0.657, 0.147, 0.283, 0x97502a)
  for (let i = 0; i < 8; i++) {
    daisy(
      b,
      x + b.r.between(-0.29, 0.29),
      y + 0.06,
      z + b.r.between(-0.09, 0.09),
      b.r.between(0.104, 0.266),
      i % 3 ? c : ivory,
    )
  }
}
export function lighthouse(s: Stage) {
  const b = s.b
  b.at(-0.735, 0.65, 0, 0.31, () => {
    disk(b, 0.091, 1.138, 0.19, 0xc0ad8e)
    for (let i = 0; i < 23; i++) {
      const r = 0.847 - i * 0.015
      disk(b, 0.249 + i * 0.142, r, 0.147, i < 2 ? 0x65554d : i % 10 < 5 ? 0xfff3d9 : 0xd63e26)
    }
    door(b, 0, 0.785, 0.16)
    for (let i = 0; i < 7; i++) {
      const y = 1.311 + i * 0.303
      b.at(0, y, 0, i * 1.249 + 0.87, () => glass(b, 0, 0, 0.719 - i * 0.034, 0.237))
    }
    disk(b, 3.407, 0.72, 0.193, dark)
    disk(b, 3.53, 0.825, 0.132, 0xe7be88)
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU
      b.at(0, 3.71, 0, a, () => {
        b.box(0, 0, 0.756, 0.029, 0.354, 0.031, iron)
        b.box(0, 0.158, 0.756, 0.327, 0.039, 0.037, iron)
        if (i % 2 === 0) b.box(0, 0.196, 0.484, 0.063, 0.812, 0.062, iron)
      })
    }
    disk(b, 3.946, 0.474, 0.71, 0xffbc2c, true)
    disk(b, 3.948, 0.485, 0.397, 0xffee8a, true)
    s.lamps.push({ p: b.xyz(0, 3.96, 0), strength: 1.75 })
    for (let i = 0; i < 6; i++) disk(b, 4.35 + i * 0.088, 0.736 - i * 0.101, 0.096, i ? 0xd43522 : dark)
    pennant(b, 0, 4.842, 0, 0xf03c26, 0.742)
    for (const i of hand) {
      planter(b, 0.691 * i, 0.737, 0.23, 0xee4e26)
      for (let j = 0; j < 3; j++)
        b.box(
          i * (1.042 + 0.084 * j),
          0.206 - j * 0.04,
          0.441 - j * 0.22,
          0.356,
          0.41 - j * 0.08,
          0.324,
          b.r.shade(0x97ac30),
          j * 3.124,
        )
    }
    const beacon = s.actor('beacon', b.xyz(0, 3.923, 0))
    light(beacon, 0, 0, 0.483, 0.319, 0.433, 0.079, 0xfff8c5)
    light(beacon, 0, 0, -0.483, 0.319, 0.433, 0.079, 0xfff8c5)
  })
  s.ao.stamp(-0.735, 0, 1.59, 0.48)
}
function lodge(s: Stage, n: number, paint: number) {
  const b = s.b
  const rise = n >= 2 ? 1.028 : 0.45
  b.at(-0.212, 0, -0.139, 0, () => {
    cottage(b, 2.218, 1.609, 1.472, rise, n >= 2 ? paint : tint(paint, 0.846), 0xffd49c)
    door(b, 0.037, 0.812)
    for (const a of hand) glass(b, 0.68 * a, 0.871, 0.816, 0.476)
    stovepipe(s, -0.683, 1.495, -0.16, 0.286, n >= 2 ? 1.21 : 0.827)
    if (n >= 7) glass(b, 0, 1.788, 0.826, 0.334)
    if (n >= 10) {
      pennant(b, 0.354, 2.46, 0, 0x378354)
      b.box(0, 1.237, 0.886, 0.884, 0.284, 0.221, 0x34604b)
      b.box(0, 1.221, 1.016, 0.226, 0.226, 0.028, gold, 0, PI / 4)
      for (const i of hand) b.box(0.28 * i, 1.22, 1.014, 0.147, 0.05, 0.028, pale)
    }
  })
  if (n >= 3)
    for (let y = 0; y < 3; y++)
      for (let i = 0; i < 4 - y; i++) log(b, 1.167 + i * 0.211 + y * 0.106, 0.131 + 0.186 * y, 0.13, 0.117, 1.12)
  if (n >= 4) {
    for (const x of [1.035, 1.967]) for (const z of [-0.665, 0.73]) b.box(x, 0.656, z, 0.086, 1.31, 0.102, brown)
    roof(b, 1.496, 1.28, 0, 1.397, 1.864, 0.437, paint)
    b.box(1.462, 0.31, -0.677, 0.78, 0.62, 0.086, brown)
  }
  if (n >= 5) {
    b.at(-0.892, 0, 1.039, -0.1, () => {
      for (const i of hand) for (const j of hand) b.box(i * 0.405, 0.25, j * 0.162, 0.087, 0.5, 0.095, dark)
      b.box(0, 0.492, 0, 1.069, 0.128, 0.507, pale)
      b.box(-0.25, 0.573, 0, 0.409, 0.081, 0.177, brown, 0.25)
      b.box(0.258, 0.607, 0, 0.073, 0.113, 0.369, 0x8c939b, 0.575)
    })
  }
  if (n >= 6) for (const i of hand) lampPost(s, i * 1.835, 1.191, i > 0 ? PI : 0, 0.51)
  if (n >= 8) {
    deciduous(b, -1.757, -0.686, 0, 1.955, true)
    deciduous(b, -1.714, 0.328, 0, 1.48, true)
  }
  if (n >= 9) b.at(1.047, 0, 1.353, 0, () => cart(s, 0, 0, -1.384), 0.468)
}
function foundry(s: Stage, n: number, paint: number) {
  const b = s.b
  b.box(-0.061, 0.781, -0.198, 1.876, 1.556, 1.172, 0x6e625d)
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * 0.38 - 0.061
      b.box(x, 0.127 + i * 0.22, 0.413, 0.363, 0.199, 0.126, b.r.shade(0x9d8b7e))
    }
  stovepipe(s, 0.437, 1.052, -0.311, 0.472, 1.774)
  b.box(-0.067, 0.573, 0.526, 1.098, 1.062, 0.22, iron)
  b.box(-0.067, 1.069, 0.518, 0.731, 0.301, 0.214, iron)
  for (let i = 0; i < 17; i++) {
    const x = (i - 8) * 0.052,
      h = b.r.between(0.276, 0.836) * (1 - Math.abs(x))
    light(b, x - 0.067, 0.219 + h * 0.46, 0.681, 0.068, h, 0.047, 0xff621d)
    light(b, x - 0.067, 0.211 + h * 0.28, 0.698, 0.054, h * 0.48, 0.062, 0xffca32)
  }
  for (const a of hand) {
    light(b, a * 0.752 - 0.069, 0.625, 0.502, 0.087, 0.344, 0.074, 0xffad39)
    b.box(a * 0.752 - 0.069, 0.418, 0.49, 0.226, 0.11, 0.16, paint)
  }
  s.lamps.push({ p: b.xyz(0, 0.573, 0.897), strength: 1.524 })
  if (n >= 2) {
    roof(b, -0.067, 1.5, -0.103, 2.516, 1.978, 0.758, paint)
    for (const i of hand) b.box(-0.059 + 0.95 * i, 0.772, 0.794, 0.126, 1.532, 0.117, brown)
    b.box(-0.053, 1.541, 0.797, 2.154, 0.128, 0.111, pale)
  }
  if (n >= 3) {
    b.box(-0.823, 0.221, 1.124, 0.403, 0.481, 0.434, brown)
    b.box(-0.823, 0.531, 1.124, 0.194, 0.211, 0.235, iron)
    b.box(-0.823, 0.701, 1.124, 0.681, 0.167, 0.32, iron)
    b.box(-0.823, 0.789, 1.124, 0.66, 0.041, 0.31, 0xb6b0a7)
    b.box(-1.215, 0.712, 1.123, 0.206, 0.081, 0.18, 0x605d6d)
  }
  if (n >= 4) {
    for (const a of hand)
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 4; j++)
          b.box(a * 1.027 - 0.057, 0.097 + 0.17 * i, (j - 1.6) * 0.456, 0.193, 0.159, 0.443, b.r.shade(0x8f8580))
      }
    b.box(-0.061, 1.723, 0.418, 1.448, 0.431, 0.41, 0xa29580)
    b.box(-0.061, 1.966, 0.416, 0.874, 0.269, 0.408, 0x8e8079)
  }
  if (n >= 5) crane(b, 1.479, -0.58, 0, -1.328)
  if (n >= 6) stovepipe(s, -0.643, 1.152, -0.557, 0.38, 1.622)
  if (n >= 7) {
    b.box(-1.48, 0.564, 0.033, 0.78, 1.107, 1.224, 0x885436)
    roof(b, -1.48, 1.084, 0.033, 1.099, 1.538, 0.412, paint)
    for (let i = 0; i < 3; i++) {
      const x = -1.674 + 0.208 * i
      b.box(x, 0.614, 0.688, 0.061, 0.678, 0.047, pale)
      b.box(x, 0.867, 0.704, 0.167, 0.139, 0.083, iron)
    }
  }
  if (n >= 8) {
    for (const i of hand) glass(b, -0.059 + i * 0.424, 1.821, 0.626, 0.302, 0xff4238)
  }
  if (n >= 9) {
    for (let i = 0; i < 9; i++) b.box(0.024 + i * 0.23, 0.064, 1.226, 0.112, 0.12, 0.799, brown)
    for (const i of hand) b.box(0.937, 0.112, 1.226 + 0.22 * i, 2.069, 0.097, 0.072, iron)
    b.at(1.069, 0.16, 1.242, PI / 2, () => cart(s, 0, 0, 0, true), 0.484)
  }
  if (n >= 10) {
    pennant(b, 0.183, 2.307, 0.109, 0xd13623, 0.876)
    b.box(-0.059, 1.54, 0.913, 0.353, 0.353, 0.118, 0xf5a123, 0, PI / 4)
    b.box(-0.059, 1.54, 0.989, 0.234, 0.236, 0.06, 0xb3341e, 0, PI / 4)
    light(b, -0.059, 1.54, 1.024, 0.118, 0.126, 0.032, 0xffda6c)
  }
}
function bakery(s: Stage, n: number, paint: number) {
  const b = s.b
  b.at(-0.104, 0, 0.24, 0, () => {
    cottage(b, 2.012, 1.237, 1.216, 0.646, paint)
    door(b, 0, 0.636)
    for (const i of hand) glass(b, 0.633 * i, 0.738, 0.626, 0.437)
    if (n >= 2) for (const i of hand) planter(b, 0.632 * i, 0.764, 0.447, 0xef3431)
  })
  stovepipe(s, -0.79, 1.144, -0.142, 0.232, 1.049)
  if (n >= 3) awning(b, 1.364, 0.871, paint, true)
  if (n >= 4) {
    b.at(0.326, 0, -0.464, 0, () => {
      for (let i = 0; i < 18; i++)
        disk(b, 0.103 + i * 0.185, 0.817 - i * 0.015, 0.189, i % 6 === 5 ? brown : i > 12 ? ivory : 0xffe6ac)
      for (let i = 0; i < 8; i++) disk(b, 3.396 + i * 0.105, 0.811 - 0.093 * i, 0.112, i ? paint : dark)
      for (const i of hand) glass(b, i * 0.258, 2.351, 0.55, 0.291)
      if (n >= 5) {
        b.box(0, 3.152, 0.757, 0.143, 0.152, 0.645, iron)
        const sails = s.actor('sails', b.xyz(0, 3.152, 1.075), plots.meadow.yaw)
        for (let i = 0; i < 4; i++)
          sails.at(
            0,
            0,
            0,
            0,
            () => {
              sails.box(0, 0.797, 0, 0.087, 1.644, 0.087, brown)
              sails.box(0.191, 1.05, 0, 0.338, 1.048, 0.058, ivory)
              for (let j = 0; j < 7; j++)
                sails.box(0.167, 0.543 + j * 0.176, 0.03, 0.398, 0.036, 0.059, j === 6 ? brown : 0xdda157)
              sails.box(0.322, 1.051, 0.021, 0.054, 1.093, 0.052, brown)
            },
            1,
            (i * PI) / 2,
          )
        sails.box(0, 0, 0, 0.335, 0.326, 0.192, dark)
        sails.box(0, 0, 0.101, 0.224, 0.219, 0.093, gold, 0, PI / 4)
      }
      if (n >= 10) {
        b.box(0, 4.323, 0, 0.047, 0.642, 0.05, iron)
        b.box(0, 4.515, 0, 0.783, 0.073, 0.076, gold)
        b.box(0.333, 4.514, 0, 0.234, 0.239, 0.088, gold, 0, PI / 4)
        b.box(-0.324, 4.511, 0, 0.181, 0.314, 0.065, gold)
        b.box(-0.061, 4.688, 0, 0.157, 0.149, 0.136, gold)
      }
    })
  }
  if (n >= 6) {
    b.at(1.372, 0, -0.486, 0, () => {
      cottage(b, 0.941, 1.131, 1.137, 0.386, paint, 0xffd59a)
      glass(b, 0, 0.573, 0.575, 0.389)
    })
  }
  if (n >= 7) {
    b.box(-1.589, 0.048, -0.19, 1.011, 0.089, 2.268, 0x984f22)
    for (let i = 0; i < 116; i++) {
      const x = -1.577 + b.r.between(-0.403, 0.398),
        z = -0.124 + b.r.between(-1.071, 0.879),
        h = b.r.between(0.373, 0.618)
      b.box(x, h * 0.5, z, 0.031, h, 0.029, 0xe29b38, 0, 0, 0, LEAF)
      b.box(x, h, z, 0.064, 0.186, 0.069, b.r.shade(0xffcc45), 0, -0.142, 0, LEAF)
    }
  }
  if (n >= 8)
    b.at(-1.622, 0, -0.134, 0.256, () => {
      b.box(0, 0.583, 0, 0.061, 1.161, 0.062, brown)
      b.box(0, 0.923, 0, 0.334, 0.437, 0.212, 0xc35324)
      b.box(0, 1.031, 0, 0.713, 0.129, 0.124, 0xe17546)
      b.box(0, 1.268, 0, 0.25, 0.264, 0.245, pale)
      b.box(0, 1.395, 0, 0.447, 0.072, 0.428, 0xefad35)
      b.box(0, 1.475, 0, 0.274, 0.137, 0.261, 0xe39932)
      for (const a of hand) b.box(0.061 * a, 1.298, 0.13, 0.033, 0.044, 0.02, iron)
    })
  if (n >= 9) b.at(-1.002, 0, 1.332, PI / 2, () => cart(s, 0, 0, 0, false, true), 0.432)
}
/** Clinker-built hull. The bow points down local -Z. */
export function hull(b: Builder, paint: number, rigging = false) {
  for (let i = -6; i <= 6; i++) {
    const z = i * 0.154,
      q = Math.abs(i / 7)
    const w = 1.006 - 0.79 * q ** 2
    b.box(0, 0.034 + q * 0.087, z, w * 0.881, 0.263, 0.165, tint(paint, 0.54))
    b.box(0, 0.178 + q * 0.089, z, w, 0.135, 0.158, paint)
    b.box(0, 0.251 + q * 0.089, z, w, 0.058, 0.158, pale)
    b.box(0, 0.275 + q * 0.089, z, w * 0.77, 0.062, 0.157, b.r.one(oakWood))
  }
  for (const a of hand) b.box(0, 0.377, a * 0.538, 0.76, 0.062, 0.127, brown)
  if (!rigging) return
  b.box(0, 1.176, 0.049, 0.062, 1.862, 0.069, dark)
  b.box(0, 1.81, 0.049, 1.342, 0.049, 0.064, dark)
  for (let i = 0; i < 10; i++) {
    const t = i / 9
    b.box(
      0,
      0.838 + t * 0.882,
      0.019 - 0.254 * Math.sin(t * PI),
      1.186 - 0.226 * t,
      0.128,
      0.129,
      i === 2 || i === 8 ? paint : ivory,
    )
  }
  for (const i of hand) b.beam([0.42 * i, 0.343, 0.193], [0, 1.944, 0.038], 0.017, 0x704123)
  pennant(b, 0, 1.768, 0.022, 0xd64626, 0.531)
}
function docks(s: Stage, n: number, paint: number) {
  const b = s.b
  for (let j = 0; j < 20; j++) {
    const z = j * 0.173 - 1.397
    const width = j < 14 ? 4.209 : 2.781
    b.box(0, -0.038, z, width, 0.121, 0.169, j === 19 || j === 1 ? paint : b.r.one(oakWood))
    for (const i of hand) b.box(i * (width / 2 - 0.122), 0.029, z, 0.032, 0.011, 0.036, iron)
  }
  for (const i of hand) {
    for (let k = 0; k < 4; k++) {
      const z = 1.74 - k * 1.061,
        x = i * (k ? 1.948 : 1.324)
      b.box(x, -0.39, z, 0.157, 0.879, 0.162, 0x573124)
      if (n >= 3) {
        b.box(x, 0.146, z, 0.206, 0.522, 0.212, brown)
        b.box(x, 0.393, z, 0.231, 0.067, 0.232, pale)
        b.box(x, 0.294, z, 0.218, 0.048, 0.224, iron)
        if (n >= 9) {
          light(b, x, 0.581, z, 0.142, 0.326, 0.146, 0xffcb43)
          b.box(x, 0.743, z, 0.259, 0.041, 0.262, iron)
          if (k === 0) s.lamps.push({ p: b.xyz(x, 0.64, z), strength: 0.719 })
        }
      }
    }
  }
  if (n >= 2)
    b.at(0.096, 0, -0.637, 0, () => {
      cottage(b, 1.832, 1.264, 1.339, 0.755, paint, 0xffefcf)
      door(b, 0, 0.643)
      for (const i of hand) {
        glass(b, i * 0.573, 0.826, 0.638, 0.404, 0xffd173)
        b.box(0.551 * i, 0.312, 0.687, 0.349, 0.089, 0.092, paint)
      }
      b.box(0, 1.55, 0.695, 0.374, 0.387, 0.085, 0xd13720, 0, 0.779)
      b.box(0, 1.55, 0.765, 0.205, 0.211, 0.073, ivory, 0, 0.779)
    })
  if (n >= 4) hull(s.actor('boat', b.xyz(-1.134, -0.462, 2.733), 1.786, 0.874), 0x2982cb)
  if (n >= 5) crane(b, -1.685, 0.293, 0, -1.634)
  if (n >= 6) awning(b, 1.036, 0.706, paint, false)
  if (n >= 7)
    for (let i = 0; i < 2; i++) {
      b.at(-1.538, 0, -0.88 + i * 0.403, 0.257, () => {
        for (const j of hand) b.box(j * 0.398, 0.642, 0, 0.052, 1.294, 0.047, brown)
        for (let j = -3; j <= 3; j++) b.box(j * 0.102, 0.697, 0, 0.024, 0.72, 0.041, pale)
        for (let j = 0; j < 6; j++) b.box(0, 0.327 + j * 0.14, 0, 0.736, 0.028, 0.026, ivory)
      })
    }
  if (n >= 8) {
    b.at(1.379, 0, -0.791, 0, () => {
      b.box(0, 1.352, 0, 0.729, 2.708, 0.747, ivory)
      b.box(0, 1.807, 0, 0.91, 0.146, 0.923, brown)
      for (let j = 0; j < 4; j++) b.at(0, 0, 0, (j * PI) / 2, () => glass(b, 0, 2.244, 0.387, 0.331))
      roof(b, 0, 2.674, 0, 1.112, 1.162, 0.612, paint)
      pennant(b, 0, 3.349, 0, 0xff4728, 0.673)
    })
  }
  if (n >= 10) hull(s.actor('boat', b.xyz(1.869, -0.461, 3.073), -0.81, 1.315), paint, true)
  crate(b, -0.833, 0.029, 0.613, 0.436, 0.165)
  barrel(b, 0.819, 1.431, 0.439, 0.017)
}
function observatory(s: Stage, n: number, paint: number) {
  const b = s.b
  b.at(0, 0, -0.369, 0, () => {
    for (let i = 0; i < 13; i++)
      disk(b, 0.09 + i * 0.154, 1.049, 0.155, i === 0 || i === 9 ? 0x796457 : b.r.shade(0xe4cdb0))
    disk(b, 2.067, 1.213, 0.171, paint)
    disk(b, 2.183, 1.185, 0.14, 0xffc15a)
    door(b, 0, 1.034)
    for (let j = 1; j < 8; j++) b.at(0, 1.038, 0, (j * PI) / 4, () => glass(b, 0, 0, 1.029, 0.412))
    if (n >= 2) {
      for (let i = 0; i < 10; i++) {
        const w = Math.sqrt(1 - (i / 10) ** 2)
        disk(b, 2.308 + i * 0.099, 1.121 * w, 0.118, i === 9 ? gold : paint)
      }
      for (let j = 0; j < 8; j++)
        for (let i = 0; i < 9; i++) {
          const a = (j * PI) / 4
          const part = (step: number): P3 => [
            1.13 * Math.cos(step * 0.164) * Math.sin(a),
            2.273 + 0.992 * Math.sin(step * 0.164),
            1.13 * Math.cos(step * 0.164) * Math.cos(a),
          ]
          b.beam(part(i), part(i + 1), 0.067, 0xffc66b)
        }
    }
    if (n >= 3) {
      b.at(
        0.565,
        2.857,
        0.623,
        0.872,
        () => {
          b.box(0, 0, 0.363, 0.36, 0.404, 1.163, iron)
          for (let i = 0; i < 3; i++) b.box(0, 0, i * 0.421, 0.437, 0.458, 0.11, gold)
          b.box(0, 0, 0.962, 0.332, 0.339, 0.087, 0x53c6ca)
          b.box(-0.065, 0.047, 1.009, 0.122, 0.128, 0.024, ivory)
        },
        1,
        0,
        -0.37,
      )
    }
  })
  if (n >= 4)
    for (let i = 0; i < 6; i++)
      b.box(i % 2 ? 0.052 : 0, 0.031, 1.013 + i * 0.193, 0.721, 0.078, 0.164, b.r.shade(0xc3b89e))
  if (n >= 5)
    b.at(-1.33, 0, 0.04, -0.125, () => {
      cottage(b, 1.069, 1.399, 1.177, 0.524, paint)
      glass(b, 0, 0.678, 0.711, 0.437)
    })
  if (n >= 6)
    for (const i of hand) {
      for (let j = 0; j < 3; j++) {
        const x = i * (0.671 + j * 0.364),
          y = 0.485 + j * 0.178,
          z = 1.377 - 0.072 * j
        b.box(x, y * 0.5, z, 0.04, y, 0.036, iron)
        light(b, x, y, z, 0.196, 0.183, 0.193, 0xffe57a)
        b.box(x, y + 0.107, z, 0.088, 0.061, 0.092, gold)
      }
    }
  if (n >= 7)
    for (let i = 0; i < 9; i++) {
      const y = -0.131 * i
      b.box(0.102, y - 0.083, 1.873 + i * 0.185, 0.967, 0.371, 0.214, 0xd5c0a3)
      for (const j of hand) b.box(0.096 + j * 0.579, y + 0.025, 1.853 + i * 0.185, 0.156, 0.614, 0.213, 0x9d8b7b)
    }
  if (n >= 8)
    for (const i of hand) {
      for (let j = 0; j < 30; j++)
        daisy(
          b,
          b.r.between(0.861, 1.982) * i,
          0.043,
          b.r.between(0.902, 1.712),
          b.r.between(0.221, 0.467),
          j % 3 ? 0xb7e8ff : 0x9d84fa,
        )
      b.box(1.36 * i, 0.076, 1.672, 1.223, 0.153, 0.102, 0xe9cb9d)
    }
  if (n >= 9)
    b.at(1.356, 0, -0.246, 0, () => {
      disk(b, 0.799, 0.573, 1.641, ivory)
      disk(b, 1.636, 0.642, 0.125, gold)
      for (let i = 0; i < 6; i++) disk(b, 1.748 + i * 0.097, 0.634 * Math.sqrt(1 - (i / 6) ** 2), 0.102, paint)
      glass(b, 0, 0.94, 0.561, 0.364)
      b.box(0, 2.192, 0.488, 0.218, 0.233, 0.686, iron, 0, 0, -0.496)
      b.box(0, 2.343, 0.768, 0.247, 0.257, 0.094, gold, 0, 0, -0.496)
    })
  if (n >= 10) {
    b.box(0, 3.442, -0.361, 0.07, 0.45, 0.071, brown)
    const planets = s.actor('waterwheel', b.xyz(0, 3.761, -0.361))
    light(planets, 0, 0, 0, 0.274, 0.271, 0.27, gold)
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3,
        y = 0.252 * (i - 1),
        x = 0.572 * Math.sin(a),
        z = 0.572 * Math.cos(a)
      planets.beam([0, 0, 0], [x, y, z], 0.042, 0xd18034)
      planets.box(x, y, z, 0.181, 0.18, 0.184, [0x39cabe, 0xf14c25, 0xfff9d1][i], a)
    }
  }
}
function foundation(b: Builder, z: Zone, paint: number) {
  // The waterfront starts on piles at the edge of the shore.
  if (z === 'river') {
    for (let j = 0; j < 10; j++) b.box(0, -0.027, -1.222 + j * 0.164, 1.862, 0.094, 0.155, b.r.one(oakWood))
  }
  for (const i of hand)
    for (const j of hand) {
      const x = i * (z === 'river' ? 0.846 : 1.287),
        q = z === 'river' ? j * 0.692 - 0.492 : j * 0.989
      b.box(x, -0.018, q, 0.147, 0.926, 0.161, brown)
      b.box(x, 0.44, q, 0.156, 0.073, 0.173, pale)
    }
  for (let i = 0; i < 3; i++) {
    b.box(0.32, 0.058 + 0.079 * i, -0.445, 1.102, 0.081, 0.529, b.r.one(oakWood), i * 0.105)
    b.box(-0.431, 0.061 + 0.11 * i, -0.387, 0.389, 0.121, 0.418, b.r.shade(0x9d8d79), -0.066 * i)
  }
  pennant(b, -0.631, 0.315, -0.531, paint, 1.178)
}
export function district(state: State, z: Zone) {
  const s = new Stage('river', true, 76471 + zones.indexOf(z) * 1161, 16384),
    b = s.b,
    q = plots[z]
  const dock = state.harbor.docks[z],
    n = built(state, z),
    paint = colorways[dock.color].color || q.paint
  b.at(q.x, q.y, q.z, q.yaw, () => {
    if (n === 0) foundation(b, z, paint)
    else ({ forest: lodge, mine: foundry, meadow: bakery, river: docks, snow: observatory })[z](s, n, paint)
    // Show partial shipment progress at the district itself.
    const count = dock.loads >= finalLoad ? 0 : project(state, z).project.load
    for (let i = 0; i < count; i++)
      crate(b, -0.436, 0.032 + 0.316 * (i === 2 ? 1 : 0), 1.277 + (i % 2) * 0.323, 0.304, i * 0.063)
  })
  return s
}
