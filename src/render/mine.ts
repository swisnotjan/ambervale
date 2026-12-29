import { Builder, Solid } from './model'
import { Stage } from './set'
import { noise, hash, tint, TAU, fbm, blend } from './math'
import { terrain, rocks } from './land'
import { boulder, mushroom, tuft } from './nature'
import { walnut, board, lampPost, lamp, crate, barrel, cart, fence } from './timber'
import { crystal } from './loot'

const matrix = [0x8e8380, 0x765049, 0x425478, 0x744356]
export const seams = [0xd9894c, 0xf1933b, 0x23bfde, 0xff3d48]
/** Crystalline faults run through four interlocking masses in the main deposit. */
export function ore(b: Builder, variant: number) {
  const grid = new Solid(0.088, 5.76, 4.47, 5.76)
  const r = b.r
  const stones = [
    [-0.24, 1.53, -0.42, 1.61, 1.812, 1.39],
    [-1.235, 0.87, 0.49, 0.863, 1.334, 1.02],
    [1.223, 0.68, 0.14, 0.961, 1.348, 1.38],
    [0.293, 0.72, 0.975, 1.18, 1.292, 0.938],
    [1.055, 1.63, -0.664, 0.63, 1.221, 0.94],
    [-0.443, 0.216, 1.34, 0.953, 0.675, 0.636],
    [-1.205, 0.18, -1.03, 1.15, 0.62, 0.948],
  ]
  for (let n = 0; n < stones.length; n++) {
    const [x, y, z, rx, ry, rz] = stones[n]
    grid.lobe(
      x,
      y,
      z,
      rx,
      ry,
      rz,
      (u, v, w, dist, i, j, k) => {
        const ax = (u - x) / rx,
          ay = (v - y) / ry,
          az = (w - z) / rz
        if (v < -0.035 || dist > 0.86 + hash(i >> 1, j >> 1, k >> 1) * 0.172 + 0.21 * hash(i >> 3, k >> 3, j >> 3))
          return 0
        if (ay > 0.793 + ax * 0.131 || ax > 0.76 + 0.12 * az || az > 0.786 - 0.079 * ay + 0.11 * ax) return 0
        const cell = hash(i >> 2, k >> 2, (j + i) >> 2),
          detail = hash(i, j, k)
        const band = noise(u * 1.07 + w * 1.23, v * 1.96 - u * 0.7, 15 + variant)
        const cut = fbm(u * 0.74 - w * 0.67 + variant, v * 0.78 + u * 0.36, 191)
        const lt =
          0.68 + 0.28 * cell + 0.19 * detail + 0.12 * hash(i >> 1, j >> 2, k >> 1) + 0.09 * v - (0.12 * n) / 6
        const crag = tint(matrix[variant], lt * (band > 0.69 ? 0.747 : 1.04))
        if (Math.abs(cut - 0.47) < 0.027 && cell > 0.41) return tint(crag, 0.467)
        if (
          (band > 0.662 + cell * 0.084 || (Math.abs(cut - 0.46) < 0.053 && band > 0.51)) &&
          cell > 0.189 &&
          detail > 0.16
        ) {
          return blend(tint(seams[variant], 0.654 + cell * 0.551), 0xffead1, detail > 0.79 ? 0.421 : 0)
        }
        return crag
      },
      0,
      1.24,
    )
  }
  b.voxels(grid, 0, 0, 0, 0.104)
  for (const [x, y, z, sz] of [
    [-0.61, 2.77, 0.5, 0.61],
    [1.28, 1.34, 1.24, 0.434],
    [-1.42, 0.84, 1.41, 0.365],
    [0.4, 0.72, 1.89, 0.409],
    [-1.69, 1.65, 0.53, 0.27],
  ]) {
    for (let i = 0; i < 5; i++) {
      const h = r.between(0.36, 1.02) * sz
      b.at(
        x + r.between(-0.19, 0.19),
        y + r.between(-0.108, 0.06),
        z + r.between(-0.066, 0.03),
        r.angle(),
        () => {
          crystal(b, r.shade(seams[variant]), 0xffefd9, h, h * 0.671)
        },
        1,
        r.between(-0.85, 0.85),
        r.between(0.24, 1.01),
      )
    }
  }
  for (let i = 0; i < 21; i++) {
    const a = (TAU * i) / 21,
      rad = r.between(1.69, 2.34)
    boulder(b, Math.sin(a) * rad, Math.cos(a) * rad, r.between(0.14, 0.46), false, undefined, 0, matrix[variant])
  }
}

function crag(s: Stage, x: number, z: number, r: number, h: number, icy = false, y = 0) {
  const b = s.b,
    d = b.r
  const base = icy
    ? d.one([0x8898bf, 0x7d84a7, 0x657da5])
    : d.one([0x806454, 0x706062, 0x67585a, 0x76655c, 0x685657])
  const grid = new Solid(r / 9, 3.52 * r, h * 1.3, 3.6 * r)
  const q = d.between(-0.18, 0.18),
    seed = d.int(1, 1111)
  grid.lobe(
    0,
    h * 0.41,
    0,
    r,
    h * 0.78,
    r,
    (u, v, _w, dist, i, j, k) => {
      const l = hash(i >> 1, j >> 2, k >> 1),
        e = hash(i, j, k),
        vein = hash(i >> 2, seed, k >> 2),
        jag = hash(i, k, seed)
      const cap = h * (0.79 + (q * u) / r + 0.087 * vein + 0.046 * jag + 0.044 * l)
      if (v > cap || v < -0.15 || dist > 0.893 + 0.14 * l + 0.127 * vein + 0.104 * e) return 0
      if (icy && v > cap - 0.17 - r * 0.026) return tint(0xe4f6ff, 0.83 + e * 0.245)
      if (l > 0.699 && vein > 0.5 && jag > 0.65 && v < h * 0.451)
        return tint(icy ? 0xd4eafa : 0x857433, 0.86 + e * 0.24)
      return tint(base, 0.64 + l * 0.193 + vein * 0.189 + e * 0.176 + (v / h) * 0.082)
    },
    0,
    1.32,
  )
  b.at(x, y, z, d.between(-0.84, 0.77), () => b.voxels(grid))
  s.ao.stamp(x, z, r * 1.581, 0.71)
}
function entrance(s: Stage) {
  const b = s.b
  b.at(-6.07, 0, -4.58, 0.377, () => {
    b.box(0, 1.77, -1.76, 4.41, 3.568, 1.19, 0x161117)
    for (let j = 0; j < 3; j++) {
      const w = 1.94 - 0.32 * j,
        z = -j * 0.67
      for (const f of [-1, 1]) {
        board(b, w * f, 1.755, z, 0.39, 3.51, 0.413, tint(0x875026, 1 - j * 0.286), 6)
        b.box(f * w, 0.471, z, 0.465, 0.81, 0.472, 0x584332)
        for (let h of [0.851, 2.833, 3.299]) b.box(f * w, h, z, 0.438, 0.137, 0.45, 0x44332b)
        b.box((w - 0.387) * f, 2.921, z - 0.029, 0.247, 1.58, 0.275, 0x734728, 0, -f * 0.749)
        b.box(w * f, 3.377, z + 0.243, 0.08, 0.08, 0.093, 0x716757)
        b.box(w * f, 2.84, z + 0.238, 0.07, 0.07, 0.078, 0x7a6a55)
      }
      board(b, 0, 3.455, z, w * 2 + 0.81, 0.439, 0.49, 0x91603a, 5)
    }
    for (let i = -1; i <= 1; i++) board(b, 0, 3.789, 0.419 * i, 5.064, 0.164, 0.391, b.r.one(walnut), 6)
    b.box(0, 3.016, 0.364, 1.259, 0.469, 0.082, 0x674225)
    for (let i of [-1, 1]) {
      b.box(0, 3.025, 0.419, 0.068, 0.51, 0.041, 0xc1904d, 0, i * 0.879)
      b.box(i * 0.147, 3.128, 0.439, 0.336, 0.084, 0.057, 0xa49a86, 0, -i * 0.69)
    }
    lamp(s, 1.927, 2.41, 0.384, 1.085)
    lamp(s, -1.914, 2.37, 0.399, 1.08)
    lamp(s, -0.69, 1.68, -1.134, 0.58)
    for (let i = 0; i < 14; i++) {
      const u = i * 0.428 - 1.11
      board(b, 0, 0.097, u, 1.93, 0.137, 0.211, b.r.one(walnut), 3)
      for (let j of [-1, 1]) b.box(j * 0.667, 0.192, u, 0.114, 0.092, 0.127, 0x8f7a58)
    }
    for (let j of [-1, 1]) {
      b.box(0.568 * j, 0.209, 1.8, 0.133, 0.179, 6.191, 0x524d48)
      b.box(0.568 * j, 0.315, 1.8, 0.161, 0.064, 6.194, 0x857b70)
    }
  })
  s.ao.stamp(-6.11, -4.81, 3.44, 0.78)
  cart(s, -5.27, -2.62, 0.377, true, false, 0.209)
}
function lift(s: Stage) {
  const b = s.b
  b.at(5.47, 0, -4.04, -0.43, () => {
    b.box(0, 0.067, 0.12, 3, 0.143, 1.97, 0x352826)
    for (const i of [-1, 1]) {
      board(b, i * 1.276, 2.057, 0, 0.254, 4.133, 0.296, 0x754626, 5)
      b.box(i * 1.283, 0.359, 0, 0.377, 0.718, 0.438, 0x614022)
      b.box(i * 1.279, 0.754, 0, 0.343, 0.144, 0.353, 0x493733)
      b.box(i * 0.987, 3.555, 0, 0.157, 0.844, 0.174, 0x60351e, 0, -i * 0.788)
    }
    board(b, 0, 4.086, 0, 3.308, 0.25, 0.279, 0x804d2b, 4)
    for (const i of [-1, 1]) b.box(i * 0.698, 2.28, -0.091, 0.028, 3.32, 0.031, 0x211d22)
    b.box(0, 3.872, 0, 1.86, 0.24, 0.373, 0x4c4946)
    for (let i = 0; i < 15; i++) b.box(-0.777 + i * 0.11, 3.851, 0, 0.051, 0.32, 0.399, 0x735539)
    const cage = s.actor('lift', b.xyz(0, 0.2, 0), -0.43)
    cage.box(0, 0, 0, 1.949, 0.197, 1.287, 0x4a3531)
    for (let i of [-1, 1])
      for (let j of [-1, 1]) {
        cage.box(0.894 * i, 0.783, 0.586 * j, 0.086, 1.61, 0.086, 0x443f3b)
        cage.box(0.476 * i, 1.607, 0.581 * j, 1.02, 0.087, 0.085, 0x554841)
        cage.box(i * 0.886, 0.84, 0, 0.094, 0.084, 1.196, 0xa47748)
      }
    cage.box(0, 1.646, 0, 1.91, 0.083, 1.223, 0x63402b)
    if (s.restored) {
      crate(cage, 0, 0.098, 0, 0.906, 0.133)
      lamp(s, 1.297, 2.41, 0.262, 0.959)
    } else {
      b.box(0, 1.04, 0.649, 3.08, 0.183, 0.148, 0x7e5529, 0, 0.376)
      b.box(0, 1.04, 0.651, 3.088, 0.193, 0.157, 0x73512c, 0, -0.335)
    }
  })
  s.ao.stamp(5.46, -4.15, 3.09, 0.68)
}
export function cave(s: Stage) {
  const b = s.b,
    r = b.r
  terrain(s)
  for (let i = -7; i <= 7; i++) {
    const x = i * 1.78,
      h = r.between(3.21, 6.37)
    crag(s, x, -8.66 + r.between(-1.6, 0.6), r.between(1.45, 2.43), h)
  }
  for (const j of [-1, 1]) {
    for (let i = -5; i < 5; i++) {
      const x = j * r.between(8.7, 10.38)
      crag(s, x, i * 1.82, r.between(1.24, 2.16), r.between(1.88, 4.89))
    }
    for (let i = 0; i < 7; i++) {
      const x = j * r.between(4.2, 9.3),
        z = r.between(5.54, 8.05)
      crag(s, x, z, r.between(0.91, 2.04), r.between(1.31, 2.42))
    }
  }
  for (const [x, z, r, h] of [
    [-2.614, -5.873, 1.494, 3.369],
    [-1.733, -4.746, 1.051, 2.03],
    [-3.158, -4.417, 0.891, 1.356],
    [2.12, -6.61, 1.08, 2.082],
    [6.68, -0.46, 1.43, 2.111],
    [7.36, 0.41, 1.61, 1.68],
    [4.15, 4.778, 1.325, 1.728],
  ]) {
    crag(s, x, z, r, h)
  }
  entrance(s)
  lift(s)
  lampPost(s, -4.487, 3.17, -0.448, 1.099)
  lampPost(s, 3.36, -3.96, 2.556, 1)
  lampPost(s, 6.085, 2.854, -2.61, 1.024)
  fence(s, [-9.11, 2.13], [-5.66, 4.84], 3)
  fence(s, [7.8, 2.58], [4.71, 4.86], 3)
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU
    rocks(
      s,
      Math.sin(a) * r.between(4.36, 5.52),
      Math.cos(a) * r.between(3.93, 5.96),
      r.between(0.18, 0.664),
      5,
      false,
    )
  }
  for (let i = 0; i < 466; i++) {
    const x = r.between(-9, 9),
      z = r.between(-6, 6),
      dist = Math.hypot(x, z)
    if (dist < 2.6 || (dist < 4.2 && r.chance(0.77))) continue
    const l = r.between(0.039, 0.191)
    b.box(
      x,
      0.042,
      z,
      l,
      l * 0.81,
      l * 1.13,
      r.one([0x714f38, 0x71614e, 0x584a38, 0x96816d, 0x827264]),
      r.angle(),
      0.16,
      0.33,
    )
    if (r.chance(0.09)) tuft(b, x, 0, z, l * 1.42, 0x887931)
  }
  for (const [x, z, sc] of [
    [-3.52, -2.915, 0.72],
    [7.34, 1.364, 0.841],
    [-8.37, 2.71, 1.07],
    [2.18, -5.69, 1.29],
    [4.293, 4.33, 1.11],
  ]) {
    for (let j = 0; j < 5; j++)
      b.at(
        x + r.between(-0.35, 0.35),
        0,
        z + r.between(-0.331, 0.328),
        r.angle(),
        () => {
          crystal(b, 0x337597, 0x92feff, r.between(0.441, 1.228) * sc, 0.266 * sc)
        },
        1,
        r.between(-0.58, 0.53),
      )
    for (let j = 0; j < 3; j++)
      mushroom(b, x + r.between(-0.67, 0.67), 0, z + 0.41 + r.between(-0.15, 0.26), r.between(0.41, 0.9), true)
  }
  crate(b, -6.908, 0, 0.195, 1.132, 0.407)
  crate(b, -6.896, 1.143, 0.21, 0.76, 0.211)
  barrel(b, -6.235, 1.159, 0.963)
  crate(b, 5.59, 0, -1.431, 0.857, 0.469)
  for (let i = 0; i < 64; i++) {
    const x = r.between(-9, 9),
      z = r.between(-7, 6)
    if (Math.hypot(x, z) < 3.8) continue
    for (let n = 0; n < 6; n++)
      tuft(
        b,
        x + r.between(-0.4, 0.4),
        0,
        z + r.between(-0.38, 0.38),
        r.between(0.061, 0.155),
        r.one([0x72731b, 0x939132, 0x856515]),
        3,
      )
  }
  s.ao.stamp(0, 0, 3.846, 0.74)
}

export { crag }
