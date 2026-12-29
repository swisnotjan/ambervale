/** Small deterministic helpers for authored scenery. Colour math stays in the game's painted palette. */
export const PI = Math.PI,
  TAU = 2 * PI
export type P3 = [number, number, number]
export type P2 = [number, number]
export const clamp = (a: number, l = 0, h = 1) => (a < l ? l : a > h ? h : a)
export const mix = (a: number, b: number, q: number) => a + (b - a) * q
export const smooth = (x: number) => {
  const a = clamp(x)
  return a * a * (3 - 2 * a)
}
export const range = (l: number, h: number, x: number) => smooth((x - l) / (h - l))
export function rgb(r: number, g: number, b: number) {
  return (clamp(r, 0, 255) << 16) | (clamp(g, 0, 255) << 8) | clamp(b, 0, 255)
}
export function tint(a: number, t: number) {
  return rgb((a >> 16) * t, ((a >> 8) & 255) * t, (a & 255) * t)
}
export function blend(a: number, b: number, q: number) {
  return rgb(mix(a >> 16, b >> 16, q), mix((a >> 8) & 255, (b >> 8) & 255, q), mix(a & 255, b & 255, q))
}
export function hash(x: number, y: number, z = 0) {
  let a = Math.imul(x, 0x1f1f1f1f) ^ Math.imul(y, 0x2cab3127) ^ Math.imul(z, 0x79826311)
  a = Math.imul(a ^ (a >>> 16), 0x7feb352d)
  a = Math.imul(a ^ (a >>> 15), 0x846ca68b)
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296
}
export function noise(x: number, z: number, seed = 5) {
  const i = Math.floor(x),
    j = Math.floor(z),
    px = smooth(x - i),
    pz = smooth(z - j)
  return mix(
    mix(hash(i, j, seed), hash(i + 1, j, seed), px),
    mix(hash(i, j + 1, seed), hash(i + 1, j + 1, seed), px),
    pz,
  )
}
export function fbm(x: number, z: number, seed = 1) {
  return (
    noise(x, z, seed) * 0.54 +
    noise(x * 2.35, z * 2.35, seed + 1) * 0.28 +
    noise(x * 5.29, z * 5.29, seed + 2) * 0.18
  )
}
export class Dice {
  constructor(public seed = 3939) {}
  value() {
    let t = (this.seed = (this.seed + 0x6d2b79f5) | 0)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  between(a: number, b: number) {
    return mix(a, b, this.value())
  }
  sign() {
    return this.value() > 0.5 ? 1 : -1
  }
  int(a: number, b: number) {
    return Math.floor(this.between(a, b + 1))
  }
  one<T>(a: readonly T[]): T {
    return a[Math.floor(this.value() * a.length)]
  }
  chance(q: number) {
    return this.value() < q
  }
  angle() {
    return TAU * this.value()
  }
  shade(a: number, l = 0.88, h = 1.1) {
    return tint(a, this.between(l, h))
  }
}
