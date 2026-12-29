import { Stage } from './set'
import { terrain } from './land'
import { pine, boulder, tuft } from './nature'
import { crag } from './mine'
import { lampPost, board, fence, crate, barrel, lamp, walnut } from './timber'
import { Builder, LIGHT } from './model'
import { PI, TAU, hash, tint, clamp, blend } from './math'

const shades = [
  [0x2d6aaa, 0x39c2ed, 0xa9faff, 0xd4fcff],
  [0x5a6caa, 0x92afd3, 0xe5f4ff, 0xfffffd],
  [0x4d429e, 0x9e62d7, 0xf2abff, 0xe7d6fe],
  [0x3c788d, 0x38cdbf, 0xaca8ff, 0xe6fcff],
]
function prism(b: Builder, variant: number, h: number, w: number) {
  const r = b.r,
    p = shades[variant]
  const n = Math.max(9, Math.ceil(h / 0.088)),
    shift = r.int(1, 113)
  for (let i = 0; i < n; i++) {
    const u = i / n,
      sz = w * (u < 0.8 ? 0.94 + 0.05 * u : clamp((1 - u) * 5, 0.064, 1))
    const noise = hash(shift, i, 32)
    const col = blend(p[0], p[1], clamp(0.238 + u * 0.88))
    const side = blend(p[1], p[2], 0.371 + u * 0.59)
    const y = (h * (i + 0.5)) / n
    const l = h / n
    b.box(0, y, 0, sz, l + 0.002, sz, tint(col, 0.956 + 0.092 * noise))
    b.box(0, y, 0, sz * 0.935, l + 0.002, sz * 0.935, tint(side, 0.88 + 0.12 * noise), PI / 4, 0, 0, 202)
    if (u > 0.39) b.box(-sz * 0.46, y, sz * 0.507, sz * 0.074, l, 0.035, p[3], 0, 0, 0, LIGHT)
    if (noise > 0.83) b.box(sz * 0.065, y, sz * 0.51, sz * 0.539, l, 0.03, tint(p[2], 0.916))
    if (u > 0.73) b.box(0, y, sz * 0.512, sz * 0.46, l, 0.033, blend(p[2], p[3], 0.612), PI / 4, 0, 0, 221)
  }
}
export function cluster(b: Builder, variant: number) {
  const r = b.r
  for (let i = 0; i < 32; i++) {
    const a = (TAU * i) / 32,
      rad = r.between(1.48, 2.1)
    boulder(
      b,
      Math.cos(a) * rad,
      Math.sin(a) * rad,
      r.between(0.31, 0.622),
      false,
      undefined,
      0.012,
      r.one([0xb4dcff, 0x8795ba, 0x97bdd3]),
    )
  }
  for (const [x, z, h, w, a] of [
    [-0.36, -0.63, 4.355, 1.05, 0.11],
    [0.88, -0.512, 3.376, 0.799, -0.37],
    [-1.11, -0.068, 2.95, 0.693, 0.481],
    [0.083, 0.511, 2.978, 0.91, -0.139],
    [-0.73, 0.67, 2.387, 0.664, 0.196],
    [1.314, 0.084, 2.18, 0.697, -0.534],
    [0.811, 0.918, 1.714, 0.566, -0.231],
    [-0.138, 1.313, 1.277, 0.52, 0.314],
  ]) {
    b.at(x, -0.097, z, r.between(-0.29, 0.43), () => prism(b, variant, h, w), 1, a, -z * 0.036)
  }
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * TAU
    b.at(
      1.52 * Math.cos(a),
      0.118,
      1.51 * Math.sin(a),
      -a,
      () => prism(b, variant, r.between(0.39, 1.296), r.between(0.14, 0.364)),
      1,
      r.between(-0.801, 0.16),
    )
  }
}

function lighthouse(s: Stage, x: number, z: number) {
  const b = s.b,
    r = b.r
  b.at(x, 0, z, -0.514, () => {
    for (let i = 0; i < 22; i++) {
      const radius = 1.135 - 0.017 * i
      const color = i < 3 ? 0x93898c : i >= 8 && i < 12 ? 0xbf4324 : 0xf9dfaa
      const h = i * 0.174 + 0.087
      for (let j = 0; j < 12; j++) {
        const a = (j * TAU) / 12
        b.box(
          Math.sin(a) * radius,
          h,
          Math.cos(a) * radius,
          radius * 0.549,
          0.176,
          0.162,
          r.shade(color, 0.924, 1.063),
          a,
        )
        if (r.chance(0.44))
          b.box(
            Math.sin(a) * (radius + 0.091),
            h + 0.035,
            Math.cos(a) * (radius + 0.091),
            0.166,
            0.036,
            0.027,
            r.shade(color, 0.68, 0.94),
            a,
          )
      }
    }
    for (let i = -2; i <= 2; i++) board(b, i * 0.147, 0.856, 1.139, 0.143, 1.572, 0.189, b.r.one(walnut))
    for (const i of [-1, 1]) {
      b.box(i * 0.432, 0.903, 1.212, 0.159, 1.71, 0.288, 0x5e4433)
      b.box(0, 1.723, 1.252, 1.143, 0.164, 0.292, 0x56372e)
      b.box(0.21, 1.035, 1.272, 0.099, 0.098, 0.101, 0xfab630)
      for (let j = 0; j < 4; j++)
        b.box(0, 0.274 - j * 0.066, 1.461 + j * 0.244, 1.224, 0.139, 0.283, i === 1 ? 0x888092 : 0xc2e7fa)
    }
    lamp(s, -0.654, 1.491, 1.018, 0.667)
    for (const a of [-PI * 0.5, 0, PI * 0.5]) {
      b.at(Math.sin(a) * 0.987, 2.716, Math.cos(a) * 0.987, a, () => {
        b.box(0, 0, 0, 0.406, 0.576, 0.117, 0x594337)
        b.box(0, 0, 0.067, 0.289, 0.469, 0.074, 0xffbc41, 0, 0, 0, LIGHT)
        b.box(0, 0, 0.122, 0.058, 0.489, 0.073, 0x704232)
        b.box(0, 0, 0.122, 0.332, 0.063, 0.078, 0x704232)
      })
    }
    b.box(0, 3.861, 0, 2.141, 0.163, 2.134, 0x744539)
    b.box(0, 3.87, 0, 2.129, 0.151, 2.126, 0x734438, 0.785)
    b.box(0, 3.989, 0, 2.164, 0.106, 2.169, 0xd4f7ff)
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8
      b.box(Math.sin(a) * 0.756, 4.526, Math.cos(a) * 0.756, 0.073, 1.087, 0.078, 0x352a29, a)
      b.box(Math.sin(a) * 1.149, 4.176, Math.cos(a) * 1.149, 0.049, 0.46, 0.046, 0x534245)
      b.box(
        Math.sin(a + PI / 8) * 1.061,
        4.375,
        Math.cos(a + PI / 8) * 1.061,
        0.958,
        0.053,
        0.061,
        0x4b3b39,
        a + PI / 8,
      )
    }
    if (s.restored) {
      b.box(0, 4.547, 0, 0.891, 0.89, 0.837, 0xffc12e, PI / 4, 0, 0, LIGHT)
      b.box(0, 4.601, 0, 0.897, 0.797, 0.883, 0xffedab, 0, 0, 0, LIGHT)
      b.at(0, 4.55, 0, 0, () => s.glow(3.1, 0xffd871))
    } else {
      b.box(0, 4.42, 0, 0.741, 0.74, 0.744, 0x314264, 0.456)
      b.box(0, 4.539, 0, 0.73, 0.407, 0.734, 0x5e86a7, 0.102)
    }
    for (let i = 0; i < 8; i++) {
      const sz = 1.914 - i * 0.216,
        c = i === 6 || i === 0 ? 0x71322c : 0xcc3a22
      b.box(0, 5.08 + i * 0.105, 0, sz, 0.114, sz, c)
      b.box(0, 5.082 + i * 0.105, 0, sz * 0.959, 0.114, sz * 0.966, c, 0.785)
      b.box(-sz * 0.13, 5.141 + i * 0.105, 0, sz * 0.731, 0.059, sz, 0xeaf9ff, 0.785)
    }
    b.box(0, 6.015, 0, 0.171, 0.41, 0.178, 0xe7ae34)
  })
  s.ao.stamp(x, z, 2.64, 0.58)
}
export function ridge(s: Stage) {
  const b = s.b,
    r = b.r
  terrain(s)
  for (let i = -6; i <= 6; i++) {
    crag(s, i * 2.091, r.between(-11.56, -8.81), r.between(1.25, 2.74), r.between(2.712, 5.771), true)
  }
  for (let i of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const z = j * 1.63 - 8.079
      crag(s, i * r.between(8.86, 11.38), z, r.between(0.94, 2.014), r.between(1.011, 3.921), true)
    }
    for (let j = 0; j < 16; j++) {
      const x = r.between(1.241, 9.731) * i,
        z = r.between(-9.162, -6.14)
      pine(b, x, z, r.between(1.5, 4.83), true)
      s.ao.stamp(x, z, 1.632, 0.38)
    }
  }
  for (const [x, z, sc] of [
    [-5.06, -3.12, 4.91],
    [-3.4, -5.412, 3.78],
    [-6.43, -1.77, 3.58],
    [-8.671, -3.64, 4.78],
    [-7.35, 3.141, 4.92],
    [-8.41, 1.01, 3.162],
    [-5.21, 6.835, 3.88],
    [7.851, -2.36, 3.222],
    [7.13, 3.571, 4.34],
    [6.06, 5.13, 3.373],
    [4.662, 6.489, 2.73],
    [8.679, 7.13, 4.72],
  ]) {
    pine(b, x, z, sc, true)
    s.ao.stamp(x, z, sc * 0.499, 0.426)
  }
  lighthouse(s, 5.386, -1.388)
  lampPost(s, -4.41, 2.352, -0.626)
  lampPost(s, 3.47, 3.759, 2.656)
  fence(s, [-7.116, 1.218], [-3.514, 4.023], 3)
  fence(s, [6.943, 1.62], [3.772, 4.892], 4)
  fence(s, [-3.636, -4.917], [1.605, -6.265], 5)
  crate(b, 6.944, 0, 0.293, 0.918, -0.371)
  barrel(b, 6.311, 0.81, 0.799)
  for (let i = 0; i < 108; i++) {
    const x = r.between(-10, 10),
      z = r.between(-7.459, 6.983)
    if (Math.hypot(x, z) < 3.184 || Math.hypot(x - 4.817, z) < 1.405) continue
    const sc = r.between(0.123, 0.826)
    boulder(b, x, z, sc, false, s.ao, 0, r.one([0xa3bad8, 0xc0e7f2, 0xdfebf5, 0xb3bdd7]))
    if (i % 3 === 0)
      for (let k = 0; k < 6; k++)
        tuft(
          b,
          x + r.between(-0.468, 0.448),
          0,
          z + sc,
          r.between(0.135, 0.325),
          r.one([0x8292bb, 0x638d93, 0x98b28e]),
          4,
        )
    if (i % 5 === 0) b.at(x, 0, z, -0.362, () => prism(b, 2, sc + r.between(0.113, 0.59), sc * 0.51))
  }
  s.ao.stamp(0, 0, 3.42, 0.605)
}
