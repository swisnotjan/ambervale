import * as T from 'three'
import { Builder } from './model'
import { contactShadow } from './loot'
import { clamp, mix, smooth, TAU, type P2 } from './math'
import type { Zone } from '../sim'
import type { Lighting } from './light'

/** One small, unrigged statuette in each clearing. Coordinates face local +X. */
function fieldVisitor(b: Builder, zone: Zone) {
  const cream = 0xffefca,
    black = 0x291e26,
    snow = 0xfffdf1
  const ochre = 0xf5a01d
  const sides = [-1, 1]
  function gaze(x: number, y: number, d: number, r = 0.065) {
    for (const s of sides) {
      b.box(x, y, s * d, r, r * 1.14, 0.039, 0x211423)
      b.box(x + 0.008, y + 0.017, s * (d + 0.023), r * 0.335, r * 0.325, 0.008, snow)
    }
  }
  if (zone === 'forest') {
    const fur = 0xc45219,
      russet = 0x8e3617,
      gold = 0xef8124
    // Large curving brush with a light fringe.
    for (const [x, y, w, h, d, c] of [
      [-0.263, 0.187, 0.269, 0.18, 0.222, russet],
      [-0.373, 0.319, 0.242, 0.312, 0.291, 0xc45c1a],
      [-0.421, 0.494, 0.272, 0.24, 0.317, 0xe47219],
      [-0.396, 0.649, 0.31, 0.217, 0.275, 0xf6851c],
      [-0.32, 0.759, 0.292, 0.118, 0.218, 0xff9832],
      [-0.209, 0.713, 0.139, 0.166, 0.201, 0xf78e28],
      [-0.154, 0.66, 0.095, 0.114, 0.169, 0xffbc60],
      [-0.405, 0.787, 0.165, 0.074, 0.144, 0xffb345],
    ])
      b.box(x, y, 0, w, h, d, c)
    for (const s of sides) {
      b.box(-0.45, 0.54, s * 0.145, 0.111, 0.237, 0.044, gold)
      b.box(-0.403, 0.679, s * 0.142, 0.165, 0.111, 0.033, 0xff9534)
    }
    b.box(-0.077, 0.226, 0, 0.373, 0.344, 0.32, fur)
    b.box(0.013, 0.371, 0, 0.291, 0.299, 0.319, 0xe26113, 0, -0.17)
    b.box(0.126, 0.314, 0, 0.165, 0.304, 0.256, cream, 0, -0.23)
    b.box(0.116, 0.544, 0, 0.349, 0.251, 0.348, 0xe16a16)
    b.box(0.098, 0.664, 0, 0.26, 0.091, 0.293, gold)
    b.box(0.272, 0.509, 0, 0.197, 0.129, 0.247, cream)
    b.box(0.363, 0.561, 0, 0.082, 0.056, 0.082, black)
    for (const s of sides) {
      b.box(0.057, 0.723, 0.112 * s, 0.12, 0.17, 0.086, fur, 0, 0.16)
      b.box(0.026, 0.827, 0.112 * s, 0.091, 0.068, 0.064, russet)
      b.box(0.119, 0.731, 0.112 * s, 0.041, 0.099, 0.063, 0xffbe70)
      b.box(-0.082, 0.182, 0.148 * s, 0.222, 0.213, 0.148, 0xe47118)
      b.box(0.058, 0.071, 0.156 * s, 0.237, 0.09, 0.116, 0x8f3818)
      b.box(0.181, 0.354, 0.151 * s, 0.2, 0.093, 0.083, fur, 0, 0.27)
      b.box(0.286, 0.372, 0.087 * s, 0.084, 0.085, 0.081, russet)
    }
    gaze(0.211, 0.579, 0.173)
    b.box(0.27, 0.382, 0, 0.108, 0.163, 0.119, 0xb77942, 0, -0.299)
    b.box(0.247, 0.444, 0, 0.135, 0.062, 0.141, 0x654120, 0, -0.299)
    b.box(0.225, 0.494, 0, 0.036, 0.056, 0.032, 0x573a21)
  } else if (zone === 'mine') {
    const pearl = 0xb3a99a,
      warm = 0x968880,
      blush = 0xf5938c
    b.box(-0.097, 0.198, 0, 0.483, 0.295, 0.332, warm)
    b.box(-0.152, 0.332, 0, 0.294, 0.118, 0.261, pearl)
    b.box(-0.004, 0.127, 0, 0.378, 0.128, 0.346, 0xe5ccab)
    b.box(0.164, 0.276, 0, 0.308, 0.231, 0.352, pearl)
    b.box(0.284, 0.245, 0, 0.19, 0.164, 0.251, 0xd3c0ae)
    b.box(0.368, 0.218, 0, 0.116, 0.11, 0.159, 0xffe6c6)
    b.box(0.434, 0.236, 0, 0.061, 0.061, 0.067, blush)
    for (const s of sides) {
      b.box(0.102, 0.407, 0.161 * s, 0.115, 0.209, 0.198, warm)
      b.box(0.111, 0.501, 0.16 * s, 0.091, 0.069, 0.123, pearl)
      b.box(0.162, 0.44, 0.176 * s, 0.036, 0.119, 0.133, 0xef918a)
      b.box(0.153, 0.067, 0.113 * s, 0.156, 0.073, 0.092, blush)
      b.box(-0.162, 0.069, 0.147 * s, 0.171, 0.072, 0.126, blush)
      b.box(0.36, 0.242, 0.154 * s, 0.017, 0.017, 0.184, 0xf5e4d7, s * 0.25)
    }
    gaze(0.253, 0.29, 0.173)
    for (let i = 0; i < 14; i++) {
      const a = i / 13
      b.box(
        -0.311 - 0.283 * Math.sin(a * 2.15),
        0.139 - 0.094 * Math.sin(a * 2.728),
        -0.236 * a * a,
        0.071 - a * 0.026,
        0.042 - a * 0.015,
        0.056,
        0xe29887,
      )
    }
  } else if (zone === 'meadow') {
    for (const s of sides) {
      b.box(0.046, 0.117, s * 0.114, 0.061, 0.201, 0.066, ochre)
      b.box(0.102, 0.036, s * 0.114, 0.143, 0.044, 0.101, 0xe58b21)
    }
    b.box(-0.025, 0.322, 0, 0.498, 0.354, 0.38, cream)
    b.box(-0.121, 0.47, 0, 0.342, 0.146, 0.304, 0xfff2d5)
    b.box(-0.291, 0.459, 0, 0.194, 0.117, 0.26, 0xead8b4, 0, -0.63)
    b.box(-0.398, 0.517, 0, 0.108, 0.133, 0.182, 0xfff4db, 0, -0.63)
    for (const s of sides) {
      b.box(-0.068, 0.357, s * 0.184, 0.324, 0.219, 0.119, 0xe8c98e)
      b.box(-0.055, 0.401, s * 0.212, 0.276, 0.163, 0.072, 0xffebb2)
      b.box(-0.082, 0.441, s * 0.183, 0.228, 0.11, 0.107, snow)
    }
    b.box(0.192, 0.512, 0, 0.221, 0.329, 0.301, snow)
    b.box(0.219, 0.631, 0, 0.246, 0.227, 0.284, snow)
    b.box(0.371, 0.597, 0, 0.137, 0.085, 0.115, ochre)
    b.box(0.33, 0.502, 0, 0.094, 0.143, 0.088, 0xd53313)
    for (let i = 0; i < 3; i++) b.box(0.137 + 0.074 * i, 0.759, 0, 0.078, i === 1 ? 0.176 : 0.118, 0.108, 0xe53e11)
    gaze(0.267, 0.644, 0.146, 0.055)
  } else if (zone === 'river') {
    b.box(-0.062, 0.129, 0, 0.708, 0.241, 0.383, 0xb8ab94)
    b.box(-0.163, 0.23, 0, 0.432, 0.151, 0.322, 0x866044)
    b.box(0.177, 0.159, 0, 0.25, 0.222, 0.395, 0x884527)
    b.box(0.207, 0.314, 0, 0.213, 0.112, 0.23, 0x7d361c)
    b.box(0.216, 0.375, 0, 0.221, 0.072, 0.235, cream)
    b.box(0.212, 0.461, 0, 0.233, 0.148, 0.24, 0x095546)
    b.box(0.249, 0.548, 0, 0.283, 0.226, 0.286, 0x137964)
    b.box(0.246, 0.658, 0, 0.19, 0.058, 0.222, 0x299878)
    b.box(0.435, 0.513, 0, 0.197, 0.073, 0.168, 0xffbf22)
    b.box(0.53, 0.493, 0, 0.041, 0.052, 0.109, ochre)
    b.box(-0.392, 0.227, 0, 0.211, 0.123, 0.193, 0x392c31, 0, -0.263)
    b.box(-0.452, 0.271, 0, 0.118, 0.068, 0.127, 0xf8e8ce)
    for (const s of sides) {
      b.box(-0.127, 0.211, s * 0.176, 0.441, 0.136, 0.103, 0xd5d3b6)
      b.box(-0.217, 0.27, s * 0.161, 0.183, 0.059, 0.127, 0x33569c)
      b.box(-0.206, 0.299, s * 0.162, 0.175, 0.038, 0.108, 0x676772)
    }
    gaze(0.299, 0.575, 0.145, 0.058)
  } else {
    const pale = 0xd4e6f4,
      fur = 0xf4f8ff
    b.box(-0.11, 0.232, 0, 0.493, 0.385, 0.407, pale)
    b.box(-0.175, 0.408, 0, 0.292, 0.132, 0.332, fur)
    b.box(0.105, 0.314, 0, 0.277, 0.266, 0.333, fur)
    b.box(0.208, 0.465, 0, 0.334, 0.296, 0.356, snow)
    b.box(0.346, 0.416, 0, 0.179, 0.149, 0.245, 0xf3eff1)
    b.box(0.448, 0.438, 0, 0.039, 0.046, 0.069, 0xaf606b)
    b.box(-0.396, 0.338, 0, 0.15, 0.166, 0.198, snow)
    for (const s of sides) {
      b.box(-0.117, 0.181, s * 0.173, 0.241, 0.249, 0.14, fur)
      b.box(-0.046, 0.057, s * 0.17, 0.307, 0.106, 0.145, 0xdce9f8)
      b.box(0.215, 0.118, s * 0.099, 0.102, 0.164, 0.106, 0xcbdcee)
      b.box(0.253, 0.059, s * 0.095, 0.156, 0.093, 0.123, snow)
      b.at(
        0.139,
        0.58,
        s * 0.106,
        0,
        () => {
          b.box(0, 0.162, 0, 0.112, 0.39, 0.09, fur)
          b.box(0.057, 0.172, 0, 0.024, 0.262, 0.064, 0xf3a4b0)
          b.box(0, 0.385, 0, 0.089, 0.079, 0.084, 0x4d5161)
        },
        1,
        s === 1 ? 0.641 : 0.247,
        0.077 * s,
      )
    }
    gaze(0.3, 0.491, 0.179, 0.066)
  }
}

const routes: Record<Zone, P2[]> = {
  forest: [
    [-3.99, 0.16],
    [-3.16, -0.95],
    [-4.71, -1.03],
    [-4.34, 0.83],
  ],
  mine: [
    [-3.67, -0.23],
    [-4.12, -0.81],
    [-4.93, -1.13],
    [-5.36, -0.17],
  ],
  meadow: [
    [-4.71, 0.292],
    [-3.79, -0.938],
    [-4.82, -0.216],
    [-4.34, 1.22],
  ],
  river: [[0, 0]],
  snow: [
    [-3.77, -0.508],
    [-4.17, -1.824],
    [-4.95, -0.743],
    [-3.71, 0.222],
  ],
}

export class Visitor {
  private body = new T.Mesh()
  private shade = contactShadow()
  private wake = new T.Mesh(
    new T.RingGeometry(0.963, 1, 44),
    new T.MeshBasicMaterial({
      color: 0xb1ebe2,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  private greeting = 0
  private start = 0
  private zone: Zone = 'forest'
  private offset = 0
  private facing = 1
  private excitement = 0
  constructor(scene: T.Scene, light: Lighting) {
    this.body.material = light.fx
    this.wake.rotation.x = -Math.PI / 2
    scene.add(this.body, this.shade, this.wake)
  }
  load(z: Zone, now: number) {
    this.zone = z
    this.start = now
    const b = new Builder(5524, 256)
    fieldVisitor(b, z)
    this.body.geometry.dispose()
    this.body.geometry = b.finish()
    this.wake.visible = z === 'river'
    this.greeting = this.excitement = 0
    this.offset = 0
    this.facing = 1
  }
  get position() {
    return this.body.position
  }
  get lift() {
    return this.zone === 'mine' ? 0.211 : 0.363
  }
  greet() {
    this.greeting = 1.1
  }
  startled() {
    if (!this.greeting && !this.excitement && Math.random() < 0.287) this.excitement = 0.45
  }
  update(now: number, dt: number, motion: boolean, usableWidth: number) {
    const t = now - this.start
    const z = this.zone,
      m = this.body
    const wave = motion ? Math.sin(t * 4.76) : 0
    let x,
      y = 0.037,
      depth,
      yaw = 0,
      tilt = 0,
      leap = 0
    this.greeting = Math.max(0, this.greeting - dt)
    this.excitement = Math.max(0, this.excitement - dt)
    if (z === 'river') {
      const a = t * 0.358 + 2.03
      const rx = Math.min(1.235, usableWidth * 0.118)
      x = Math.min(2.58, usableWidth * 0.262) + rx * Math.cos(a)
      depth = -2.56 + 0.657 * Math.sin(a)
      yaw = Math.atan2(-0.657 * Math.cos(a), -rx * Math.sin(a))
      y = 0.054 + wave * 0.018
      tilt = 0.028 * Math.sin(t * 2.68)
      const u = (t * 0.822) % 1
      this.wake.scale.setScalar(0.446 + u * 0.44)
      this.wake.material.opacity = 0.35 * (1 - u * u)
      this.wake.position.set(x - 0.12 * Math.cos(yaw), 0.082, depth + 0.12 * Math.sin(yaw))
    } else {
      const mouse = z === 'mine',
        hen = z === 'meadow'
      const path = routes[z],
        beat = mouse ? 4.95 : hen ? 6.2 : 5.7
      const i = Math.floor(t / beat) % path.length,
        phase = t % beat
      const from = path[i],
        to = path[(i + 1) % path.length]
      const u = clamp(1 + (phase - beat) / (hen ? 1.54 : mouse ? 0.659 : 1.034))
      const q = mouse ? smooth(u) : Math.floor(u * 3) / 3 + smooth((u * 3) % 1) / 3
      const narrow = smooth((12.28 - usableWidth) / 3.18)
      x = mix(from[0], to[0], q)
      x = mix(x, -Math.min(3.43, usableWidth * 0.376) + (x + 4.32) * 0.287, narrow)
      depth = mix(from[1], to[1], q) + narrow * (z === 'snow' ? 0.29 : 0.088)
      const hop = 1 - (((u * 3) % 1) * 2 - 1) ** 2
      leap = mouse ? 0.028 * Math.abs(Math.sin(u * 19)) : hop * (hen ? 0.061 : z === 'snow' ? 0.226 : 0.141)
      const facing = to[0] > from[0] ? 1 : -1
      this.facing = u > 0 ? facing : 1
      const peck = phase > 0.97 && phase < 2.114 ? Math.sin((phase - 0.97) * 5.5) ** 4 : 0
      tilt = -peck * (hen ? 0.886 : mouse ? 0.26 : 0.145) + leap * 0.34
      const turn = this.facing === 1 ? -0.53 : -2.6
      const speed = motion ? 1 - Math.exp(-dt * 12) : 1
      this.offset = mix(this.offset, turn, speed)
      yaw = this.offset + 0.142 * Math.sin(t * 2.05) + wave * 0.04
    }
    if (motion) {
      if (this.greeting) leap += 0.298 * Math.abs(Math.sin((this.greeting * TAU) / 1.1))
      else if (this.excitement) leap += 0.13 * Math.sin((this.excitement * Math.PI) / 0.45)
    }
    m.position.set(x, y + leap, depth)
    m.rotation.set(0, yaw, tilt, 'YXZ')
    const scale = z === 'mine' ? 1.04 : 0.943
    m.scale.set(scale, scale * (1 + 0.017 * wave), scale)
    this.shade.position.set(x, 0.071, depth)
    this.shade.scale.set(1.157, 0.863, 1).multiplyScalar(scale * (1 - leap * 0.67))
  }
}
