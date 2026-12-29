import * as T from 'three'
import type { Zone } from '../sim/contract'
import { Builder, LIGHT } from './model'
import { mix, type P3 } from './math'
import type { Glimmers } from './weather'

// Each pair of attachment points belongs to actual posts, doorways, or new
// flagstaffs. The extras don't change scene collisions or the harvest area.
type Rope = [start: P3, end: P3, lights: number, sag: number, posts?: 'both' | 'start' | 'end']
const ropes: Record<Zone, Rope[]> = {
  forest: [
    [[-7.17, 2.08, -2.247], [-4.868, 2.08, -3.491], 7, 0.245],
    [[-4.66, 2.216, 3.52], [-2.384, 1.772, 5.384], 5, 0.352, 'end'],
    [[3.055, 1.94, 4.547], [7.43, 2.32, 1.04], 11, 0.477, 'both'],
  ],
  mine: [
    [[-7.692, 3.367, -3.361], [-4.082, 3.367, -4.827], 9, 0.461],
    [[-4.082, 3.367, -4.827], [3.36, 2.247, -3.96], 15, 0.763],
    [[4.13, 3.698, -4.301], [6.457, 3.698, -3.232], 5, 0.319],
    [[3.25, 2.05, 5.113], [6.085, 2.226, 2.854], 7, 0.418, 'start'],
  ],
  meadow: [
    [[1.11, 2.02, -7.553], [5.843, 2.103, -4.587], 11, 0.434, 'both'],
    [[2.52, 1.804, 5.12], [7.484, 2.273, 2.049], 11, 0.49, 'both'],
    [[-8.733, 2.051, 1.075], [-4.16, 2.367, 4.418], 11, 0.51, 'start'],
  ],
  river: [
    [[-6.304, 2.185, -0.275], [-2.916, 1.907, -1.34], 7, 0.39, 'end'],
    [[3.507, 1.904, 5.932], [6.168, 2.33, 2.453], 9, 0.41, 'start'],
  ],
  snow: [
    [[-7.55, 3.114, -1.823], [-3.636, 2.581, -4.917], 9, 0.43, 'end'],
    [[-3.636, 2.581, -4.917], [1.605, 2.237, -6.265], 11, 0.442, 'end'],
    [[-7.116, 2.025, 1.218], [-4.41, 2.289, 2.352], 7, 0.284, 'start'],
    [[3.47, 2.19, 3.759], [6.943, 2.36, 1.62], 9, 0.485, 'end'],
  ],
}
const fabrics: Record<Zone, number[]> = {
  forest: [0xd53221, 0xffc42c, 0x68a945, 0xffedb5],
  mine: [0xc84322, 0x4ababa, 0xed8d1b, 0x1d8d94],
  meadow: [0xf18a16, 0xcd2e21, 0xf5ebbc, 0xfabe21],
  river: [0x1587a4, 0xffefc7, 0xec562b, 0x68c8bf],
  snow: [0xdd3434, 0xfcd658, 0x2ba6a2, 0xfdeec4],
}
const paper = [0xff9931, 0xffcf56, 0xff6a38, 0xffe691]

export class Festival {
  private current?: Zone
  private mesh?: T.Mesh
  private lights: { p: P3; c: number }[] = []
  constructor(
    private scene: T.Scene,
    private material: T.Material,
  ) {}
  get visible() {
    return !!this.mesh
  }
  set(zone?: Zone) {
    if (this.current === zone) return
    this.current = zone
    if (this.mesh) {
      this.mesh.geometry.dispose()
      this.mesh.removeFromParent()
      this.mesh = undefined
      this.lights = []
    }
    if (!zone) return
    const b = new Builder(1746, 2800)
    const post = ([x, h, z]: P3) => {
      b.box(x, h * 0.5, z, 0.123, h + 0.1, 0.134, 0x825131)
      b.box(x, 0.223, z, 0.188, 0.449, 0.19, 0x573925)
      b.box(x, h - 0.056, z, 0.144, 0.071, 0.151, 0x633f29)
      b.box(x, h + 0.064, z, 0.19, 0.09, 0.19, 0x41332c)
      b.box(x, h + 0.132, z, 0.124, 0.091, 0.125, 0xd18c35)
      b.box(x, h + 0.191, z, 0.066, 0.052, 0.061, 0xffdb72, 0, 0, 0, LIGHT)
    }
    for (const [a, d, n, dip, posts] of ropes[zone]) {
      if (posts === 'start' || posts === 'both') post(a)
      if (posts === 'end' || posts === 'both') post(d)
      const yaw = Math.atan2(a[2] - d[2], d[0] - a[0])
      const width = Math.min(0.323, (Math.hypot(a[0] - d[0], a[2] - d[2]) / (n + 1)) * 0.774)
      let prev = a
      for (let i = 1; i <= n + 1; i++) {
        const q = i / (n + 1)
        const p: P3 = [mix(a[0], d[0], q), mix(a[1], d[1], q) - dip * q * (1 - q) * 4, mix(a[2], d[2], q)]
        b.beam(prev, p, 0.027, 0x7d5530)
        prev = p
        if (i > n) break
        b.at(...p, yaw, () => {
          const light = i % 2 !== 0
          if (light) {
            const c = paper[(i >> 1) % 4]
            const h = b.r.between(0.167, 0.248)
            b.box(0, -h * 0.5, 0, 0.026, h, 0.027, 0xac6927)
            b.box(0, -h + 0.073, 0, 0.137, 0.04, 0.133, 0x58372d)
            b.box(0, -h - 0.008, 0, 0.161, 0.14, 0.161, c, 0, 0, 0, LIGHT)
            b.box(0, -h - 0.008, 0, 0.148, 0.209, 0.144, c, 0.76, 0, 0, LIGHT)
            b.box(0, -h - 0.103, 0, 0.102, 0.049, 0.107, 0xa54a2b)
            b.box(0, -h - 0.138, 0, 0.05, 0.077, 0.047, 0xed6324, 0, 0, 0, 208)
            this.lights.push({ p: b.xyz(0, -h, 0.081), c })
          } else {
            const color = fabrics[zone][((i >> 1) - 1) % 4]
            for (let j = 0; j < 7; j++) {
              b.box(
                0,
                -0.044 - j * 0.048,
                Math.sin(j * 0.6) * 0.024,
                width * (1 - j * 0.129),
                0.054,
                0.031,
                j === 1 ? 0xffdda3 : color,
                0,
                0,
                0,
                3 + j * 5,
              )
            }
          }
        })
      }
    }
    if (zone === 'river') {
      // Small floating candle boats amongst the lily pads.
      for (const [x, z] of [
        [-2.42, -3.484],
        [-2.761, -3.04],
        [2.67, 3.47],
        [3.18, 3.129],
        [2.415, 4.244],
      ]) {
        b.at(x, -0.025, z, b.r.angle(), () => {
          b.box(0, 0, 0, 0.346, 0.092, 0.273, 0x874325)
          b.box(0, 0.134, 0, 0.213, 0.232, 0.183, 0xff9834, 0, 0, 0, LIGHT)
          b.box(0, 0.167, 0, 0.223, 0.126, 0.19, 0xffed85, 0, 0, 0, LIGHT)
          b.box(0, 0.257, 0, 0.247, 0.043, 0.223, 0xb63b23)
          this.lights.push({ p: b.xyz(0, 0.139, 0.034), c: 0xff9a26 })
        })
      }
    }
    this.mesh = new T.Mesh(b.finish(), this.material)
    this.scene.add(this.mesh)
  }
  update(dots: Glimmers, t: number, night: number) {
    for (const {
      p: [x, y, z],
      c,
    } of this.lights) {
      const flicker = 0.78 + 0.22 * Math.sin(t * 2.37 + x * 1.6 - z * 3)
      dots.add(x, y + 0.05, z + 0.126, 1.07, c, (0.29 + 0.37 * night) * flicker)
      dots.add(x, y + 0.03, z + 0.121, 0.32, 0xffedaa, 0.68 * flicker)
    }
  }
}
