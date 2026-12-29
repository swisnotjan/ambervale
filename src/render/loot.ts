import * as T from 'three'
import { raw, type Zone, type Drop, type Item } from '../sim/contract'
import { log } from './timber'
import { mushroom } from './nature'
import { Builder, LIGHT } from './model'
import { type Lighting } from './light'
import { lotus } from './water'
import { type Weather, type ScreenPoint } from './weather'
import { PI, TAU, Dice, clamp, type P3 } from './math'

export function crystal(b: Builder, color: number, shine: number, h = 1, w = 0.35) {
  b.box(0, h * 0.4, 0, w, h * 0.79, w, color, 0.12)
  b.box(0, h * 0.44, 0, w * 0.9, h * 0.82, w * 0.91, color, 0.89)
  for (let i = 0; i < 4; i++) {
    const s = w * (1 - i * 0.177)
    b.box(0, h * (0.8 + 0.053 * i), 0, s, h * 0.067, s, i < 3 ? color : shine, 0.33)
  }
  b.box(-w * 0.269, h * 0.59, w * 0.506, w * 0.125, h * 0.41, w * 0.077, shine, 0.12)
  b.box(-w * 0.254, h * 0.815, w * 0.43, w * 0.107, h * 0.07, w * 0.096, shine, 0.21)
}
export function fish(b: Builder, color: number, tail: number) {
  b.box(0.017, 0, 0, 0.593, 0.276, 0.181, color)
  b.box(0.027, 0.051, 0, 0.359, 0.278, 0.154, color)
  b.box(0.05, 0.009, 0, 0.413, 0.18, 0.226, 0x8bc4ce)
  b.box(0.016, -0.11, 0, 0.423, 0.081, 0.162, 0xe5eddd)
  b.box(-0.09, 0.205, 0, 0.193, 0.094, 0.069, tail, 0, 0.33)
  b.box(-0.322, 0.003, 0, 0.153, 0.132, 0.107, color)
  for (let i of [-1, 1]) {
    b.box(-0.436, i * 0.081, 0, 0.228, 0.106, 0.08, tail, 0, -0.55 * i)
    b.box(0.105, 0.001, i * 0.126, 0.122, 0.098, 0.056, tail, 0, 0.26)
    b.box(0.208, 0.068, i * 0.114, 0.095, 0.086, 0.055, 0xfef5d6)
    b.box(0.216, 0.076, i * 0.138, 0.048, 0.048, 0.028, 0x10232f)
  }
}
function itemMesh(id: Item) {
  const b = new Builder(521, 512)
  switch (id) {
    case 'wood':
      log(b, 0, 0, 0, 0.147, 0.74)
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU
        b.box(
          Math.sin(a) * 0.151,
          Math.cos(a) * 0.151,
          b.r.between(-0.15, 0.18),
          0.041,
          0.033,
          0.315,
          b.r.one([0x713619, 0x934a22, 0xbb6d30]),
          0,
          -a,
        )
      }
      break
    case 'mushroom':
      mushroom(b, 0, -0.19, 0, 1.56, true)
      break
    case 'wheat':
    case 'flax':
    case 'reed':
      for (let i = 0; i < 10; i++) {
        const a = (TAU * i) / 10
        b.at(
          Math.sin(a) * 0.071,
          Math.cos(a) * 0.081,
          0,
          0,
          () => {
            b.box(0, 0, 0, 0.063, 0.06, b.r.between(0.595, 0.82), id === 'wheat' ? 0xe5aa28 : 0x91a437)
            b.box(
              0,
              0,
              0.341,
              0.074,
              0.076,
              0.25,
              id === 'wheat' ? b.r.one([0xffdb64, 0xffcb37, 0xfede77]) : id === 'reed' ? 0x974919 : 0x628bff,
            )
          },
          1,
          0.03,
          b.r.between(-0.23, 0.23),
        )
      }
      b.box(0, 0, -0.029, 0.251, 0.26, 0.107, 0x9d5423)
      b.box(0, 0, -0.029, 0.26, 0.26, 0.043, 0x753120)
      break
    case 'stone':
    case 'ore':
    case 'silver':
      b.box(0, 0, 0, 0.43, 0.392, 0.412, 0x847b76, 0.63, 0.24, 0.21)
      for (let i = 0; i < 9; i++) {
        const a = i * 0.738,
          v = i % 2 === 0
        b.box(
          Math.sin(a) * 0.18,
          b.r.between(-0.1, 0.14),
          Math.cos(a) * 0.18,
          0.198,
          0.21,
          0.23,
          id === 'stone' || v ? b.r.one([0x978f87, 0xb0a9a4, 0x766761]) : id === 'ore' ? 0xff973f : 0xf0f0ee,
          0.67,
          b.r.angle(),
          0.33,
        )
      }
      break
    case 'berry':
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4
        b.box(
          Math.sin(a) * 0.126,
          Math.cos(a) * 0.126,
          (i % 2) * 0.132,
          0.195,
          0.181,
          0.196,
          b.r.one([0xbe1234, 0xf53644, 0xc71826]),
          a,
        )
      }
      b.box(-0.087, 0.216, 0, 0.31, 0.09, 0.158, 0x83a51c, 0.51, -0.47)
      break
    case 'fish':
      fish(b, 0x397baf, 0xe58839)
      break
    case 'ice':
      b.at(0, -0.28, 0, 0.17, () => crystal(b, 0x55ccee, 0xd4fcff, 0.67, 0.294))
      break
    case 'clover':
      for (let i = 0; i < 4; i++) {
        const a = i * PI * 0.5
        b.box(Math.sin(a) * 0.159, 0.04, Math.cos(a) * 0.159, 0.23, 0.112, 0.23, 0x8bd224, a + 0.78)
      }
      break
    case 'lotus':
    case 'frost':
      lotus(b, 0, -0.077, 0, 0.99, id === 'lotus')
      break
    case 'honey':
      b.box(0, -0.036, 0, 0.39, 0.383, 0.38, 0xc87528, 0.7)
      b.box(0, 0.154, 0, 0.34, 0.17, 0.34, 0xffbd30)
      b.box(0, 0.233, 0, 0.384, 0.095, 0.389, 0xffec94)
      break
    default: {
      const c =
        id === 'resin'
          ? 0xff8a0a
          : id === 'ruby'
            ? 0xee142d
            : id === 'amber'
              ? 0xffaf08
              : id === 'opal'
                ? 0xc887ed
                : 0xfffaeb
      for (let i = 0; i < 3; i++) b.box(0, 0, 0, 0.316, 0.375, 0.31, c, i * 0.6, 0.81 * i, 0.3, 195)
      b.box(-0.077, 0.16, 0.087, 0.089, 0.056, 0.073, 0xfffcd3, 0, 0.44, 0, LIGHT)
      break
    }
  }
  return b.finish()
}
const blobMat = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader: `varying vec2 v;void main(){float a=max(1.-length(v-.5)*2.,0.);gl_FragColor=vec4(.051,.038,.019,a*a*.84);}`,
})
const shadowGeo = new T.PlaneGeometry(1, 1)
export function contactShadow() {
  const shade = new T.Mesh(shadowGeo, blobMat)
  shade.rotation.x = -PI / 2
  return shade
}
type Mote = {
  mesh: T.Mesh
  shade: T.Mesh
  drop: Drop
  rare: boolean
  life: number
  duration: number
  start: T.Vector3
  dest: T.Vector3
  spin: number
  angle: number
  h: number
  auto: number
  grab: number
  origin: T.Vector3
  radius: number
  screen: ScreenPoint
}
type CameraRig = {
  scene: T.Scene
  light: Lighting
  weather: Weather
  scale: number
  motion: boolean
  height: number
  width: number
  project(x: number, y: number, z: number): ScreenPoint
  toWorld(p: ScreenPoint, depth: number): T.Vector3
}
export class Loot {
  all: Mote[] = []
  private geo = new Map<Item, T.BufferGeometry>()
  private r = new Dice(1003)
  constructor(
    private rig: CameraRig,
    private onPickup: (drop: Drop, p: ScreenPoint, rare: boolean) => void,
  ) {}
  releaseGraphics() {
    for (const geo of this.geo.values()) geo.dispose()
  }
  get pending() {
    return this.all.map((v) => v.drop)
  }
  launch(zone: Zone, origin: P3, drops: Drop[], auto: number, bonus = false, broken = false) {
    const v = this.r,
      rig = this.rig,
      point = new T.Vector3(...origin)
    const parts: Drop[] = []
    for (const d of drops) {
      const n = d.id === raw[zone][0] && broken ? Math.min(d.count, 4) : 1
      for (let i = 0; i < n; i++)
        parts.push({ id: d.id, count: Math.floor(d.count / n) + (i < d.count % n ? 1 : 0) })
    }
    const turn = v.angle()
    parts.forEach((drop, i) => {
      let model = this.geo.get(drop.id)
      if (!model) {
        model = itemMesh(drop.id)
        this.geo.set(drop.id, model)
      }
      const mesh = new T.Mesh(model, rig.light.piece),
        shade = contactShadow()
      mesh.position.copy(point)
      rig.scene.add(mesh, shade)
      const rare = drop.id === raw[zone][2] || drop.id === raw[zone][3]
      const angle0 = turn + (TAU * i) / parts.length + v.between(-0.21, 0.21)
      const dest = this.landing(zone, point, angle0, bonus)
      const angle = v.sign() * v.between(0.65, 1.33)
      this.all.push({
        mesh,
        shade,
        drop,
        rare,
        life: 0,
        start: point.clone(),
        dest,
        spin: v.between(3, 8) * v.sign(),
        angle,
        h: v.between(0.81, 1.76),
        duration: rig.motion ? v.between(0.42, 0.64) : 0.22,
        auto: auto / 1000 + v.between(0.02, 0.27),
        grab: -1,
        origin: new T.Vector3(),
        radius: rare ? 1.27 : 1,
        screen: { x: 0, y: 0 },
      })
    })
  }
  private landing(zone: Zone, origin: T.Vector3, turn: number, bonus: boolean) {
    // Try several arcs. Prefer clear ground in front of tall deposits and space between the piles.
    const r = this.r,
      rig = this.rig,
      limit = (rig.width * 0.431) / rig.scale
    const target = new T.Vector3()
    let best = -Infinity
    for (let j = 0; j < 12; j++) {
      const a = turn + j * 2.39996
      const mine = zone === 'mine' || zone === 'snow',
        forest = zone === 'forest',
        field = zone === 'meadow'
      const radius = mine ? r.between(2.81, 3.54) : forest ? r.between(1.62, 3.29) : r.between(2.018, 3.548)
      let x = Math.cos(a) * radius,
        z = Math.sin(a) * radius
      if (bonus) {
        x = origin.x + x * 0.51
        z = origin.z + z * 0.5
      }
      if (field) {
        const d = 3.092 / Math.max(0.83, Math.abs(x * 0.893 - z * 0.45), Math.abs(z * 0.893 + x * 0.45))
        x *= d
        z *= d
      } else if (mine || forest) {
        z = Math.abs(z) * (mine ? 0.92 : 0.731) + 0.12
        if (mine && Math.abs(x) < 2.57) z = Math.max(z, 2.403)
        if (forest && Math.abs(x) < 1.17) z = Math.max(z, 1.617)
      } else z *= 0.74
      x = clamp(x, -limit, limit)
      // Stay outside the central label and the part of the screen covered by the dock.
      const screen = rig.project(x, 0.18, z)
      let score = -j * 0.003
      if (mine && z < 1.46 && Math.abs(x) < 2.75) score -= 5
      if (field && z < -0.5 && Math.abs(x) < 2.84) score -= 2.2
      if (Math.abs(x) < 1.29 && (forest || mine)) score -= 2.8
      if (Math.abs(x) < 1.71 && z > 2.12) score -= 1.9
      if (bonus && Math.abs(x - origin.x) > 0.01) score += 0.187
      if (
        screen.y > rig.height * 0.819 ||
        screen.y < rig.height * 0.13 ||
        screen.x < 32 ||
        screen.x > rig.width - 32
      )
        score -= 4
      if (z > 0.545 && z < 2.1 && Math.abs(x) > 2.72 && Math.abs(x) < 3.81) score -= 0.23
      for (const d of this.all) {
        if (d.grab >= 0) continue
        const dist = (x - d.dest.x) ** 2 + (0.71 * (z - d.dest.z)) ** 2
        if (dist < 1.21) score -= 2.21 * (1 - dist / 1.21)
      }
      if (score > best) {
        best = score
        target.set(x, zone === 'river' ? 0.113 : zone === 'mine' || zone === 'snow' ? 0.244 : 0.194, z)
      }
      if (score > -0.001) break
    }
    return target
  }
  catchAt(x: number, y: number, force = false) {
    let caught = false
    for (const d of this.all) {
      if (d.grab >= 0 || (!force && d.life < 0.12)) continue
      if (force || Math.hypot(x - d.screen.x, y - d.screen.y) < Math.max(34, this.rig.scale * 0.54)) {
        d.grab = 0
        d.origin.copy(d.mesh.position)
        caught = true
      }
    }
    return caught
  }
  flush() {
    for (const d of this.all) {
      this.rig.scene.remove(d.mesh, d.shade)
      this.onPickup(d.drop, d.screen, d.rare)
    }
    this.all.length = 0
  }
  discard() {
    for (const d of this.all) this.rig.scene.remove(d.mesh, d.shade)
    this.all.length = 0
  }
  update(dt: number, bag: ScreenPoint) {
    const rig = this.rig
    for (let i = this.all.length - 1; i >= 0; i--) {
      const d = this.all[i],
        p = d.mesh.position
      d.life += dt
      let size = 1
      if (d.life > d.auto && d.grab < 0) {
        d.grab = 0
        d.origin.copy(p)
      }
      if (d.grab >= 0) {
        d.grab += dt
        const u = clamp(d.grab / (rig.motion ? 0.31 : 0.1))
        const goal = rig.toWorld(bag, 7.5)
        p.lerpVectors(d.origin, goal, u * u)
        p.z += rig.motion ? Math.sin(u * PI) * 2.34 : 0
        p.y += rig.motion ? Math.sin(u * PI) * 3.24 : 0
        size = 1 - u ** 2
        if (rig.motion) d.mesh.rotation.y += dt * 8
        if (u >= 1) {
          rig.scene.remove(d.mesh, d.shade)
          this.all.splice(i, 1)
          this.onPickup(d.drop, d.screen, d.rare)
          continue
        }
      } else {
        const u = clamp(d.life / d.duration),
          e = d.life - d.duration
        p.lerpVectors(d.start, d.dest, u)
        p.y += (rig.motion ? 1 : 0.21) * 4 * u * (1 - u) * d.h
        if (e > 0) {
          p.y += Math.abs(Math.sin(e * 15)) * Math.exp(-e * 7) * (rig.motion ? 0.54 : 0) + 0.057
          p.y += rig.motion ? Math.sin(e * 4) * 0.035 : 0
          const roll = rig.motion ? 0.105 * (1 - Math.exp(-e * 13)) : 0
          p.z += roll * 0.683
          p.x += Math.sign(p.x) * roll
        }
        size = clamp(u * 4, 0.14, 1) * (1 + Math.sin(u * PI) * 0.21)
        d.mesh.rotation.set(
          0.091 + (rig.motion ? (1 - u) * d.spin : 0),
          d.angle + (rig.motion ? (1 - u) * d.spin * 0.77 : 0),
          0.1 + (rig.motion ? (1 - u) * d.spin * 0.58 : 0),
        )
        d.screen = rig.project(p.x, p.y, p.z)
      }
      d.mesh.scale.setScalar(size * d.radius * clamp(69 / rig.scale, 0.92, 1.78))
      d.shade.position.set(p.x, 0.057, p.z)
      d.shade.scale.set(1.56, 0.86, 1).multiplyScalar(size * clamp(1.36 - p.y * 0.46, 0.3, 1.2))
      const q = rig.weather.dots
      if (d.rare) q.add(p.x, p.y + 0.13, p.z + 0.22, 1.81, 0xffce34, 0.61 * size)
      if (d.grab >= 0 || d.rare || d.life > d.duration + 0.07) {
        const star = (1 + Math.sin(d.life * 7 + d.dest.x * 3)) * 0.5
        q.add(p.x + 0.246, p.y + 0.23, p.z + 0.149, d.rare ? 0.58 : 0.311, 0xffeb89, size * star, true)
        q.add(p.x - 0.225, p.y + 0.092, p.z + 0.122, 0.31, 0xffffea, size * (1 - star), true)
      }
    }
  }
}
