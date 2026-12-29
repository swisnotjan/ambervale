import { Stage } from './set'
import { clamp, hash, fbm, range, tint, blend, PI } from './math'
import { boulder, daisy, tuft, flowers, mushroom, oak, shrub } from './nature'
import { woodShed, lampPost, fence, cart, crate, barrel, log } from './timber'
import type { Zone } from '../sim/contract'

/** Negative distance is underwater. The forest only shows a small reach of the same stream. */
export function bank(zone: Zone, x: number, z: number) {
  const cut = (fbm(x * 1.6, z * 1.25, 109) - 0.5) * 0.51
  if (zone === 'forest') return 7.7 + 0.35 * z + 0.64 * Math.cos(z * 0.75) - x + cut
  if (zone === 'river') {
    const center = -0.39 * z + 0.56 * Math.sin(z * 0.61)
    return Math.abs(x - center) - 4.5 - 1.09 * Math.cos(z * 0.45) + cut * 1.16
  }
  return 45
}
function soil(zone: Zone, x: number, z: number) {
  const edge = (fbm(x * 1.21, z * 1.09, 45) - 0.5) * 0.75
  if (zone === 'forest') {
    const curve = Math.abs(x + z * 0.6 + 2.65 * Math.cos(z * 0.37) + 0.15)
    const lane = z > 1.3 ? 7 : Math.abs(z + 1.49 - 0.051 * x)
    return Math.min(curve - 0.86, x < -1.6 ? lane - 0.64 : 5, Math.hypot((x + 6) * 0.68, z + 2.7) - 1.73) + edge
  }
  if (zone === 'meadow')
    return Math.min(Math.abs(x - 0.42 * z + 5.25) - 0.9, Math.abs(z + 0.38 * x - 4.9) - 0.65) + edge
  if (zone === 'river') return Math.abs(x + z * 0.42 + 7.13) - 0.82 + edge
  if (zone === 'snow') return Math.abs(x - z * 0.84 + 1.19) - 0.92 + edge
  return 100
}

type Ground = [number, number, number, number, number]
const colors: Record<Zone, Ground> = {
  forest: [0x5c742b, 0x929e42, 0xcbbb55, 0xb78a52, 0xeccd8a],
  meadow: [0x72812b, 0xabb031, 0xd6c749, 0xb87939, 0xeac079],
  river: [0x63832e, 0x98b538, 0xbac748, 0xd09d55, 0xf2d88a],
  mine: [0x52453c, 0x806454, 0xaf9270, 0x967763, 0x665144],
  snow: [0x93b4db, 0xd2e5f7, 0xf5f9ff, 0xa9b8cb, 0xdad7e7],
}
export function terrain(s: Stage) {
  const b = s.b,
    { zone } = s,
    pal = colors[zone],
    d = b.r
  // Lower, coarser ground extends behind the detailed set for very tall phones and ultrawide monitors.
  for (let i = -56; i <= 56; i++)
    for (let j = -38; j <= 38; j++) {
      const x = i * 0.651,
        z = j * 0.651
      if (Math.abs(x) < 15.8 && z > -16.8 && z < 14.56) continue
      const under = bank(zone, x, z) < 0.06
      const tone = fbm(x * 0.71, z * 0.71, 48)
      b.tile(
        x,
        under ? -0.76 : -0.036,
        z,
        0.663,
        0.663,
        under ? 0x346168 : tint(blend(pal[0], pal[1], tone), 0.641 + hash(i, j) * 0.15),
      )
    }
  const side = 0.143,
    a = 0.517,
    co = Math.cos(a),
    si = Math.sin(a)
  b.at(0, 0, 0, a, () => {
    for (let i = -175; i <= 175; i++)
      for (let j = -150; j <= 150; j++) {
        const u = i * side,
          w = j * side,
          x = u * co + w * si,
          z = -u * si + w * co
        if (x < -16.3 || x > 16.3 || z < -17.5 || z > 15) continue
        const water = bank(zone, x, z)
        const n = fbm(x * 0.55, z * 0.55),
          l = fbm(x * 0.24, z * 0.24, 74),
          tile = hash(i, j, 7)
        const high = hash(i >> 1, j >> 1, 103)
        let soilType = n * 0.58 + l * 0.45 + (high - 0.5) * 0.22
        let col =
          soilType < 0.48 ? blend(pal[0], pal[1], soilType * 2.08) : blend(pal[1], pal[2], clamp(soilType * 2 - 1))
        const trail = soil(zone, x, z)
        const road = Math.min(trail, water - 0.48)
        const dirt = blend(pal[3], pal[4], clamp(high * 0.34 + n * 0.52 + tile * 0.16))
        const t = range(-0.34, 0.4, road + (tile - 0.5) * 0.33)
        col = blend(dirt, col, t)
        if (zone === 'meadow') {
          const patch = Math.max(Math.abs(x * 0.893 - z * 0.45), Math.abs(z * 0.893 + x * 0.45))
          if (patch + tile * 0.17 < 2.6)
            col = blend(0x714225, 0xb86c32, tile * 0.4 + (Math.cos(22 * u) * 0.5 + 0.5) * 0.48)
        }
        if (water < 0.04) {
          col = blend(0x548781, 0xdfb767, range(-1.6, 0.07, water) * (0.8 + 0.2 * tile))
          b.tile(u, -0.75 - 0.018 * tile, w, side * 1.06, side * 1.06, tint(col, 0.82 + 0.33 * tile))
          if (water > -0.26) b.box(u, -0.167, w, side, 0.225, side, 0x9a7744)
          continue
        }
        col = tint(col, 0.928 + tile * 0.143)
        if (road < 0.1 && tile < 0.26) col = tint(col, 0.91 + high * 0.18)
        if (zone === 'mine' && high < 0.08) col = blend(col, 0x86813e, tile * 0.43)
        b.tile(u, 0, w, side * 1.004, side * 1.004, col)
        if (water < 0.37) b.box(u, -0.12, w, side, 0.24, side, 0xaa7937)
        if (d.chance(road > 0 ? 0.127 : 0.184)) {
          const sz = d.between(0.025, 0.109)
          b.box(u, 0.007, w, sz, d.between(0.019, 0.046), sz * d.between(0.47, 1.81), d.shade(col, 0.76, 1.22))
        }
      }
  })
}
export function scatter(s: Stage) {
  const b = s.b,
    r = b.r,
    zid = s.zone
  if (zid === 'mine' || zid === 'snow') return
  // Distinct layers of vegetation, with short grass in the harvesting circle.
  for (let i = 0; i < 3000; i++) {
    const x = r.between(-12, 12),
      z = r.between(-13.1, 8.35),
      delta = bank(zid, x, z)
    if (delta < 0 || soil(zid, x, z) < -0.08 || Math.hypot(x, z) < 1.07) continue
    if (zid === 'meadow' && Math.hypot(x, z) < 3.17) continue
    const density = fbm(x * 0.79, z * 0.83, 24)
    if (density < 0.35) continue
    if (i < 1550) {
      const size = r.between(0.058, 0.17) * (density + 0.22) * 1.32
      tuft(b, x, 0, z, size, r.one([0x8da629, 0x93b62d, 0xc3ca41, 0x647f25, 0x88aa33, 0x9aab27]), r.int(2, 5))
    } else {
      const c = r.one([0xeee248, 0xefbf21, 0xedd73f, 0xede36c, 0xf1df58, 0xffeca1, 0xacc431])
      for (let j = 0; j < r.int(2, 5); j++) {
        const size = r.between(0.025, 0.07)
        b.box(x + r.between(-0.13, 0.13), 0.04, z + r.between(-0.16, 0.16), size, 0.04, size, c, 0.5)
      }
    }
  }
  for (let i = 0; i < 134; i++) {
    const x = r.between(-12, 12),
      z = r.between(-11, 7.8)
    if (soil(zid, x, z) < -0.12 || bank(zid, x, z) < 0.06 || Math.hypot(x, z) < (zid === 'meadow' ? 3.74 : 2.84))
      continue
    blooms(s, x, z, r.one(flowers), r.int(2, 7))
  }
}
export function blooms(s: Stage, x: number, z: number, c = 0xfff9da, amount = 4) {
  const b = s.b
  for (let j = 0; j < amount; j++) {
    const h = b.r.between(0.19, 0.39),
      dx = x + b.r.between(-0.33, 0.33),
      dz = z + b.r.between(-0.33, 0.33)
    daisy(b, dx, 0, dz, h, c)
    tuft(b, dx, 0, dz, h * 0.66, b.r.one([0x608529, 0x7d9a21, 0x93af2f]), 3)
  }
  s.ao.stamp(x, z, 0.6, 0.18)
}
export function rocks(s: Stage, x: number, z: number, r = 0.74, amount = 5, moss = true) {
  const b = s.b
  boulder(b, x, z, r, moss, s.ao)
  for (let j = 0; j < amount; j++) {
    const a = b.r.angle(),
      dist = b.r.between(0.6, 1.28) * r
    boulder(b, x + Math.cos(a) * dist, z + Math.sin(a) * dist, b.r.between(0.09, 0.46) * r, moss, s.ao)
  }
}
export function forest(s: Stage) {
  const b = s.b,
    r = b.r
  terrain(s)
  scatter(s)
  woodShed(s, -6.47, -3.76, 0.49)
  fence(s, [-5.58, -4.88], [-2.2, -7.12], 3)
  fence(s, [3.98, 3.8], [7.43, 1.04], 3, 0.93)
  fence(s, [-10.6, 1.13], [-6.3, 4.82], 4, 1.03)
  lampPost(s, -4.66, 3.52, -0.65, 1.04)
  lampPost(s, 4.87, -4.95, 2.59, 0.97)
  if (s.restored) cart(s, -6.82, 0.52, 0.89)
  else {
    crate(b, -7.84, 0.02, 0.165, 0.81, 0.39)
    barrel(b, -7.03, 0.403, 0.861)
    s.ao.stamp(-7.495, 0.26, 1.177, 0.39)
  }
  // Old sawing block beside the winding path.
  b.at(5.43, 0.41, 0.88, 0.57, () => {
    log(b, 0, 0, 0, 0.49, 0.79, 0, PI / 2)
    b.box(0.124, 0.981, 0, 0.075, 0.841, 0.083, 0xb67936, 0.066, -0.45)
    b.box(-0.05, 0.562, 0, 0.398, 0.21, 0.091, 0x7b838d, 0.03, -0.39)
    b.box(-0.05, 0.461, 0, 0.421, 0.095, 0.086, 0xd4d3bd, 0.03, -0.39)
  })
  s.ao.stamp(5.43, 0.88, 1.15, 0.42)
  for (let i = 0; i < 5; i++) {
    log(b, 6.32 + (i % 3) * 0.381, 0.195 + Math.floor(i / 3) * 0.338, 1.49 - (i % 3) * 0.22, 0.178, 1.44, 0.646)
  }
  for (let n = 0; n < 30; n++) {
    const x = r.between(4.79, 6.18),
      z = r.between(0.05, 1.97)
    b.box(x, 0.042, z, 0.065, 0.037, 0.157, r.one([0xc37d37, 0xf7cb79, 0xab621e]), r.angle(), 0.3)
  }
  for (const [x, z, r] of [
    [-4.42, -0.57, 0.44],
    [-5.77, 2.75, 0.65],
    [-8.75, 2.09, 1.19],
    [-6.89, -7.54, 0.99],
    [-4.22, -9.6, 1.32],
    [3.86, -2.61, 0.91],
    [5.81, -2.59, 0.35],
    [4.16, 4.71, 0.65],
    [7.56, 2.76, 0.97],
    [9.65, 1.38, 0.71],
    [2.67, -6.44, 0.68],
    [2.63, 2.25, 0.25],
    [-3.13, 4.44, 0.29],
    [-1.85, -1.62, 0.26],
  ]) {
    rocks(s, x, z, r)
  }
  for (const [x, z, r] of [
    [-4.26, -6.73, 0.91],
    [-6.56, -8.32, 1.55],
    [-8.67, -2.48, 1.01],
    [-8.09, -1.37, 0.64],
    [-6.34, 3.5, 1.04],
    [-7.66, 3.53, 0.81],
    [-4.748, 5.63, 1.1],
    [4.47, -3.68, 0.74],
    [5.22, -3.54, 0.84],
    [7.61, -0.3, 0.91],
    [6.62, 3.32, 1.09],
    [5.1, 4.29, 0.94],
    [1.68, -7.72, 0.87],
    [3.37, -7.58, 0.8],
    [8.99, 1.94, 0.97],
    [6.22, -6.37, 1.12],
    [-2.62, -9.85, 1.45],
  ]) {
    shrub(b, x, z, r, b.r.one([4, 5, 4, 0]), b.r.chance(0.51), s.ao)
  }
  for (let j = 0; j < 24; j++) {
    const x = r.between(-13, 12),
      z = j < 12 ? r.between(-13, -10) : r.between(6.6, 9.3)
    if (bank(s.zone, x, z) > 0.05) shrub(b, x, z, r.between(0.83, 1.61), 4, r.chance(0.3), s.ao)
  }
  // Distant wood and foreground silhouettes crop the frame.
  for (const [x, z, h] of [
    [-11.6, -6.8, 0.85],
    [-8.58, -10.51, 0.92],
    [-4.06, -13, 0.8],
    [2.87, -11.99, 0.81],
    [11.24, -6.27, 0.69],
    [-11.87, 2.94, 1.074],
    [11.92, 2.14, 0.89],
    [-9.42, 8.8, 0.87],
    [8.43, 9.31, 0.91],
  ]) {
    b.at(x, -0.1, z, r.angle(), () => oak(b, r.one([4, 5, 4]), false), h)
    s.ao.stamp(x, z, 3.58, 0.53)
  }
  for (const [x, z] of [
    [-4.9, 0.55],
    [-2.07, 0.62],
    [-1.45, 1.08],
    [1.39, 0.93],
    [1.97, 0.78],
    [0.72, -1.53],
    [3.25, -2.17],
    [4.74, 0.56],
    [5.68, 3.225],
    [-5.55, 3.52],
    [-4.01, -3.53],
    [5.41, -5.12],
  ]) {
    blooms(s, x, z, b.r.one([0xfffaf0, 0xfff6ce, 0xffd028]), b.r.int(3, 6))
  }
  for (const [x, z, sc] of [
    [-1.24, 0.671, 1.19],
    [-0.985, 0.878, 0.82],
    [1.38, 0.18, 0.79],
    [-4.08, 3.05, 0.84],
    [-4.19, 3.15, 0.59],
    [3.3, -1.84, 0.84],
    [-6.29, -1.91, 0.73],
  ]) {
    mushroom(b, x, 0, z, sc)
    s.ao.stamp(x, z, 0.39, 0.31)
  }
  s.ao.stamp(0, 0, 2.72, 0.51)
  s.ao.stamp(0, 0.18, 1.207, 0.42)
}
