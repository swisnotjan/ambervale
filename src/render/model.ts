import * as T from 'three'
import { clamp, Dice, type P3 } from './math'

const v = new T.Vector3(),
  rot = new T.Euler(0, 0, 0, 'YXZ'),
  qu = new T.Quaternion(),
  sc = new T.Vector3(1, 1, 1)
const local = new T.Matrix4(),
  composed = new T.Matrix4(),
  v0 = new T.Vector3(),
  v1 = new T.Vector3(),
  up = new T.Vector3(0, 1, 0)
/** Orientation of two tangent axes on each face. u cross v faces out. */
const axes = [1, 2, 2, 1, 2, 0, 0, 2, 0, 1, 1, 0]
const corners = [-1, -1, 1, -1, 1, 1, -1, 1]
export const LIGHT = 255,
  LEAF = 44,
  STEM = 93
const cubeSides = [0, 1, 2, 3, 4, 5]
const all = [1, 1, 1, 1]

export function quadIndex(n: number) {
  const ind = n * 4 > 65535 ? new Uint32Array(6 * n) : new Uint16Array(6 * n)
  for (let i = 0; i < n; i++) {
    let m = i * 6,
      k = i * 4
    ind[m++] = k
    ind[m++] = k + 1
    ind[m++] = k + 2
    ind[m++] = k
    ind[m++] = k + 2
    ind[m] = k + 3
  }
  return new T.BufferAttribute(ind, 1)
}
/** Merges many timber pieces, plants, tiles and solid voxel shells into one indexed draw. */
export class Builder {
  private p: Float32Array
  private n: Int8Array
  private c: Uint8Array
  private count = 0
  private frame = new T.Matrix4()
  r: Dice
  constructor(seed = 517, expectedQuads = 8192) {
    this.r = new Dice(seed)
    this.p = new Float32Array(expectedQuads * 12)
    this.n = new Int8Array(expectedQuads * 12)
    this.c = new Uint8Array(expectedQuads * 16)
  }
  private grow() {
    const a = new Float32Array(this.p.length * 2),
      b = new Int8Array(this.n.length * 2),
      c = new Uint8Array(this.c.length * 2)
    a.set(this.p)
    b.set(this.n)
    c.set(this.c)
    this.p = a
    this.n = b
    this.c = c
  }
  at(x: number, y: number, z: number, angle: number, draw: () => void, size = 1, tilt = 0, pitch = 0) {
    const parent = this.frame
    const m = new T.Matrix4().compose(
      v.set(x, y, z),
      qu.setFromEuler(rot.set(pitch, angle, tilt)),
      sc.setScalar(size),
    )
    this.frame = m.premultiply(parent)
    draw()
    this.frame = parent
  }
  xyz(x = 0, y = 0, z = 0): P3 {
    return v.set(x, y, z).applyMatrix4(this.frame).toArray()
  }
  private face(
    m: T.Matrix4,
    f: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
    k: number,
    ao = all,
  ) {
    const a = m.elements
    if (this.count * 12 === this.p.length) this.grow()
    const side = f >> 1,
      s = 1 - 2 * (f & 1),
      u = axes[f * 2]
    const nx = a[side * 4] * s,
      ny = a[side * 4 + 1] * s,
      nz = a[side * 4 + 2] * s
    const il = 127 / Math.sqrt(nx * nx + ny * ny + nz * nz)
    const r = col >> 16,
      g = (col >> 8) & 255,
      b = col & 255
    let j = this.count * 12,
      ci = this.count++ * 16
    for (let i = 0; i < 4; i++) {
      const su = corners[i * 2],
        sv = corners[i * 2 + 1]
      const X = x + (side === 0 ? s : u === 0 ? su : sv) * w * 0.5
      const Y = y + (side === 1 ? s : u === 1 ? su : sv) * h * 0.5
      const Z = z + (side === 2 ? s : u === 2 ? su : sv) * d * 0.5
      const light = ao[i]
      this.n[j] = nx * il
      this.p[j++] = a[0] * X + a[4] * Y + a[8] * Z + a[12]
      this.n[j] = ny * il
      this.p[j++] = a[1] * X + a[5] * Y + a[9] * Z + a[13]
      this.n[j] = nz * il
      this.p[j++] = a[2] * X + a[6] * Y + a[10] * Z + a[14]
      this.c[ci++] = Math.min(255, r * light)
      this.c[ci++] = Math.min(255, g * light)
      this.c[ci++] = Math.min(255, b * light)
      this.c[ci++] = k
    }
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
    angle = 0,
    tilt = 0,
    pitch = 0,
    k = 0,
  ) {
    let m = this.frame
    if (angle || tilt || pitch) {
      local.makeRotationFromEuler(rot.set(pitch, angle, tilt))
      local.setPosition(x, y, z)
      m = composed.multiplyMatrices(m, local)
      x = y = z = 0
    }
    for (const f of cubeSides) this.face(m, f, x, y, z, w, h, d, col, k)
  }
  tile(x: number, y: number, z: number, w: number, d: number, col: number, k = 0) {
    this.face(this.frame, 2, x, y, z, w, 0, d, col, k)
  }
  /** A spray of leaves, modelled as two crossed strips with square tips. */
  leaf(
    x: number,
    y: number,
    z: number,
    size: number,
    col: number,
    yaw: number,
    tilt: number,
    pitch: number,
    k = LEAF,
  ) {
    local.makeRotationFromEuler(rot.set(pitch, yaw, tilt))
    local.setPosition(x, y, z)
    const m = composed.multiplyMatrices(this.frame, local)
    this.face(m, 2, 0, 0, 0, size * 2.85, 0, size, col, k)
    this.face(m, 2, 0, 0.002, 0, size, 0, size * 2.91, col, k)
  }
  /** Square beam joining arbitrary points, for struts, twigs and shafts. */
  beam(a: P3, b: P3, width: number, col: number, depth = width, k = 0) {
    v0.fromArray(a)
    v1.fromArray(b).sub(v0)
    const len = v1.length()
    if (len < 0.00001) return
    v0.addScaledVector(v1, 0.5)
    local.makeRotationFromQuaternion(qu.setFromUnitVectors(up, v1.multiplyScalar(1 / len))).setPosition(v0)
    const m = composed.multiplyMatrices(this.frame, local)
    for (const f of cubeSides) this.face(m, f, 0, 0, 0, width, len + 0.003, depth, col, k)
  }
  /** Only exposed faces. AO comes from the three neighbouring cells at each corner. */
  voxels(grid: Solid, ox = 0, oy = 0, oz = 0, aoStrength = 0.088) {
    const { data, tag, size, plane, width, x0, y0, z0 } = grid
    const inc = [1, width, plane],
      ao = [1, 1, 1, 1]
    for (let i = 0; i < data.length; i++) {
      const col = data[i]
      if (!col) continue
      const x = ((i % width) - x0) * size + ox,
        y = (Math.floor((i % plane) / width) - y0) * size + oy,
        z = (Math.floor(i / plane) - z0) * size + oz
      for (let f = 0; f < 6; f++) {
        const adjacent = i + (1 - 2 * (f & 1)) * inc[f >> 1]
        if (data[adjacent]) continue
        const u = inc[axes[2 * f]],
          t = inc[axes[2 * f + 1]]
        for (let j = 0; j < 4; j++) {
          const a = u * corners[2 * j],
            b = t * corners[2 * j + 1]
          const one = data[adjacent + a] ? 1 : 0,
            two = data[adjacent + b] ? 1 : 0
          ao[j] = 1 - aoStrength * (one && two ? 3 : one + two + (data[adjacent + a + b] ? 1 : 0))
        }
        this.face(this.frame, f, x, y, z, size, size, size, col, tag[i], ao)
      }
    }
  }
  finish(frontOnly = false) {
    // In the fixed software view only visible faces and a small margin for tool recoil are needed.
    if (frontOnly) {
      let out = 0
      for (let f = 0; f < this.count; f++) {
        const p = f * 12
        if (this.n[p + 1] * 0.617 + this.n[p + 2] * 0.787 < -7.11) continue
        if (out !== f) {
          this.p.copyWithin(out * 12, p, p + 12)
          this.n.copyWithin(out * 12, p, p + 12)
          this.c.copyWithin(out * 16, f * 16, f * 16 + 16)
        }
        out++
      }
      this.count = out
    }
    return this.assemble(false)
  }
  finishTerrain() {
    return this.assemble(true)
  }
  private assemble(terrain: boolean) {
    const g = new T.BufferGeometry(),
      n = this.count
    // Terrain already fills its preallocated arrays. Transfer their views directly,
    // but trim spare capacity if the builder had to grow to accommodate a new prop.
    const keep = terrain && n * 12 >= this.p.length * 0.94
    const attr = (name: string, data: Float32Array | Uint8Array | Int8Array, len: number, norm = false) => {
      const end = n * 4 * len
      g.setAttribute(name, new T.BufferAttribute(keep ? data.subarray(0, end) : data.slice(0, end), len, norm))
    }
    attr('position', this.p, 3)
    attr('normal', this.n, 3, true)
    attr('paint', this.c, 4, true)
    g.setIndex(quadIndex(n))
    if (terrain) {
      // The ground always surrounds the origin. One pass gives a conservative
      // radius, even with a restored landmark or an outlying piece of scenery.
      let r2 = 0
      const p = this.p
      for (let i = 0; i < n * 12; i += 3) r2 = Math.max(r2, p[i] ** 2 + p[i + 1] ** 2 + p[i + 2] ** 2)
      g.boundingSphere = new T.Sphere(new T.Vector3(), Math.sqrt(r2))
    } else g.computeBoundingSphere()
    this.p = new Float32Array(0)
    this.n = new Int8Array(0)
    this.c = new Uint8Array(0)
    return g
  }
}
/** Sparse-content voxel sculpt on a padded grid. Grid origin is at the middle of its base. */
export class Solid {
  data: Uint32Array
  tag: Uint8Array
  width: number
  height: number
  depth: number
  plane: number
  x0: number
  y0: number
  z0: number
  constructor(
    public size: number,
    diameter: number,
    height: number,
    depth = diameter,
  ) {
    this.x0 = Math.ceil(diameter / size / 2) + 2
    this.y0 = 3
    this.z0 = Math.ceil(depth / size / 2) + 2
    this.width = this.x0 * 2 + 1
    this.height = Math.ceil(height / size) + 6
    this.depth = this.z0 * 2 + 1
    this.plane = this.width * this.height
    this.data = new Uint32Array(this.plane * this.depth)
    this.tag = new Uint8Array(this.data.length)
  }
  id(i: number, j: number, k: number) {
    return i + this.x0 + (j + this.y0) * this.width + (k + this.z0) * this.plane
  }
  cell(i: number, j: number, k: number, col: number, kind = 0) {
    if (Math.abs(i) >= this.x0 || j <= -this.y0 || j >= this.height - this.y0 - 1 || Math.abs(k) >= this.z0) return
    const id = this.id(i, j, k)
    this.data[id] = col
    this.tag[id] = kind
  }
  /** Fill an ellipsoid. draw() receives local metric coordinates, normalized distance squared, and grid indices. */
  lobe(
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    draw: (x: number, y: number, z: number, d: number, i: number, j: number, k: number) => number,
    kind = 0,
    edge = 1,
  ) {
    const s = this.size,
      range = Math.sqrt(edge)
    const l = Math.ceil((x - rx * range) / s),
      r = Math.floor((x + rx * range) / s)
    const b = Math.ceil((y - ry * range) / s),
      t = Math.floor((y + ry * range) / s)
    const n = Math.ceil((z - rz * range) / s),
      f = Math.floor((z + rz * range) / s)
    for (let k = n; k <= f; k++)
      for (let j = b; j <= t; j++)
        for (let i = l; i <= r; i++) {
          const a = i * s - x,
            h = j * s - y,
            c = k * s - z,
            rad = (a * a) / (rx * rx) + (h * h) / (ry * ry) + (c * c) / (rz * rz)
          if (rad > edge) continue
          const color = draw(i * s, j * s, k * s, rad, i, j, k)
          if (color) this.cell(i, j, k, color, kind)
        }
  }
  tube(
    from: P3,
    to: P3,
    r0: number,
    r1: number,
    draw: (x: number, y: number, z: number, d: number, i: number, j: number, k: number) => number,
    kind = 0,
  ) {
    const dx = to[0] - from[0],
      dy = to[1] - from[1],
      dz = to[2] - from[2]
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz)
    const steps = Math.ceil(len / (this.size * 0.65))
    for (let i = 0; i <= steps; i++) {
      const p = clamp(i / (steps || 1)),
        r = r0 + (r1 - r0) * p
      this.lobe(from[0] + dx * p, from[1] + dy * p, from[2] + dz * p, r, r, r, draw, kind)
    }
  }
}
