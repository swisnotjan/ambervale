import * as T from 'three'
import { type Outing, type Spot } from '../sim/outing'
import type { Zone } from '../sim/contract'
import { Builder, LIGHT, Solid } from './model'
import { type World } from './world'
import { crystal, fish, contactShadow } from './loot'
import { mix, PI, smooth, TAU, tint } from './math'
import { Glimmers } from './weather'

/** These are lit voxel props in the same scene as the visitor. The visible
 * controls use their projected footprints, including during a phone resize. */
function acorn(b: Builder) {
  const grid = new Solid(0.081, 1.31, 1.54)
  grid.lobe(0, 0.554, 0, 0.421, 0.538, 0.411, (_x, y, _z, _q, i) =>
    b.r.shade(i === -2 && y > 0.3 && y < 0.56 ? 0xffde81 : y < 0.24 ? 0xcb5626 : 0xf49432),
  )
  grid.lobe(0, 0.858, 0, 0.52, 0.248, 0.518, (_x, y, _z, _q, i, j, k) =>
    b.r.shade((i + j + k) % 2 ? tint(0x844428, 0.68 + y * 0.487) : 0x995222),
  )
  b.voxels(grid, 0, -0.565, 0)
  b.box(0.061, 0.592, 0.013, 0.126, 0.328, 0.126, 0x71412b, 0, -0.246)
  b.box(0.303, 0.613, 0.063, 0.389, 0.122, 0.221, 0x9ac943, 0, -0.28, -0.38)
  b.box(0.351, 0.571, 0.126, 0.251, 0.086, 0.129, 0x719f28, 0, -0.286)
  b.box(0.533, 0.531, 0.036, 0.158, 0.079, 0.119, 0xd3e646, 0, -0.28)
}
const hues = [0x3aa6ee, 0xf76f37, 0x9a57dc, 0x31c497],
  shine = [0xabffff, 0xffeb7a, 0xffb1ff, 0xd0ffc4]
function echo(b: Builder, i: number, lit: boolean) {
  for (let n = 0; n < 11; n++) {
    const a = (TAU * n) / 11
    b.box(
      0.39 * Math.sin(a),
      -0.381,
      0.324 * Math.cos(a),
      0.31,
      0.245,
      0.324,
      b.r.shade(n % 3 ? 0x695a61 : 0x958477),
      a,
      0,
      0.215,
    )
  }
  b.box(0, -0.414, 0, 0.811, 0.362, 0.765, 0x53434f)
  for (const j of [1, -1, 0]) {
    const f = j === 0 ? 1 : 0.56
    b.at(
      j * 0.231,
      -0.341,
      j * 0.037,
      0.31 * j,
      () => {
        crystal(b, lit ? shine[i] : hues[i], lit ? 0xffffff : shine[i], f * 1.182, f * 0.504)
      },
      1,
      -j * 0.461,
    )
  }
  if (lit) {
    b.box(0, 0.162, 0.237, 0.124, 0.193, 0.078, 0xffffff, 0, PI / 4, 0, LIGHT)
    b.box(0, 0.162, 0.262, 0.064, 0.369, 0.073, 0xffffff, 0, 0, 0, LIGHT)
  }
}
function sunflower(b: Builder, lit: boolean) {
  b.box(0, -0.371, -0.178, 0.08, 0.712, 0.086, 0x629838)
  for (const i of [-1, 1]) b.box(i * 0.177, -0.49, -0.148, 0.331, 0.089, 0.147, 0x79a937, 0, 0.51 * i)
  b.at(
    0,
    0,
    0,
    0,
    () => {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU
        b.box(
          Math.sin(a) * 0.321,
          Math.cos(a) * 0.321,
          0,
          0.139,
          0.341,
          0.111,
          b.r.shade(lit ? 0xffc124 : 0xfff1d2),
          0,
          -a,
          0.14,
          lit ? 207 : 0,
        )
        b.box(
          Math.sin(a) * 0.463,
          Math.cos(a) * 0.463,
          0,
          0.076,
          0.121,
          0.092,
          lit ? 0xffeb62 : 0xfff8de,
          0,
          -a,
          0.127,
          lit ? LIGHT : 0,
        )
      }
      b.box(0, 0, 0.036, 0.421, 0.421, 0.161, lit ? 0x973b17 : 0xd6741d)
      b.box(0, 0, 0.048, 0.367, 0.437, 0.163, lit ? 0xc6581c : 0xed871f, 0, PI / 4)
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          b.box(i * 0.104, j * 0.103, 0.139, 0.076, 0.08, 0.043, b.r.shade(lit ? 0xff981a : 0xffcb29))
        }
    },
    1,
    0,
    -0.726,
  )
}
function float(b: Builder) {
  b.box(0, 0, 0, 0.56, 0.47, 0.549, 0xd23e28)
  b.box(0, 0.202, 0, 0.463, 0.147, 0.468, 0xffefa8)
  b.box(0, 0.312, 0, 0.333, 0.097, 0.331, 0xc43720)
  b.box(0, 0.518, 0, 0.082, 0.384, 0.078, 0x472924)
  b.box(0, 0.641, 0, 0.132, 0.169, 0.138, 0xff7a19)
  b.box(0, -0.242, 0, 0.436, 0.148, 0.427, 0xfff2d5)
}
function tile(b: Builder, value: number, open: boolean) {
  b.at(
    0,
    0,
    0,
    0,
    () => {
      b.box(0, 0, -0.044, 0.904, 0.912, 0.167, 0x153753)
      b.box(0, 0, 0.026, 0.829, 0.824, 0.141, open ? 0xffd77e : 0x58a5d6)
      b.box(0, 0, 0.075, 0.765, 0.773, 0.111, open ? 0x673e2f : 0x1d5782)
      for (let i = 0; i < 4; i++)
        b.at(
          0,
          0,
          0,
          0,
          () => {
            b.box(0.389, 0.389, 0.115, 0.091, 0.092, 0.057, open ? 0xffad27 : 0xd3edfe, 0, PI / 4)
          },
          1,
          (i * PI) / 2,
        )
      if (!open) {
        for (let i = 0; i < 6; i++)
          b.at(
            0,
            0,
            0,
            0,
            () => {
              b.box(0, 0.148, 0.159, 0.039, 0.334, 0.052, 0xe7fbff)
              for (const a of [-1, 1]) b.box(a * 0.047, 0.194, 0.151, 0.034, 0.126, 0.048, 0xc8eeff, 0, -a * 0.735)
            },
            1,
            (i * PI) / 3,
          )
      } else {
        const c = [0xffbb25, 0xff4262, 0x47d5d1, 0xb281ff][value]
        if (value === 0) {
          for (let i = 0; i < 5; i++) {
            const a = (i * TAU) / 5
            b.box(Math.sin(a) * 0.133, Math.cos(a) * 0.133, 0.176, 0.144, 0.348, 0.079, c, 0, -a, 0, LIGHT)
          }
        } else if (value === 1) {
          for (const i of [-1, 1]) b.box(i * 0.093, 0, 0.179, 0.251, 0.467, 0.093, c, 0, -i * 0.768, 0, LIGHT)
        } else if (value === 2) {
          b.box(0, 0, 0.178, 0.376, 0.376, 0.073, c, 0, PI / 4, 0, LIGHT)
          b.box(0, 0, 0.229, 0.148, 0.168, 0.034, 0xe7fffd, 0, PI / 4, 0, LIGHT)
        } else
          for (const i of [-1, 1]) {
            for (const j of [-1, 1])
              b.box(i * 0.148, j * 0.107, 0.176, 0.153, 0.245, 0.073, c, 0, -i * j * 0.536, 0, LIGHT)
            b.box(0, 0, 0.218, 0.048, 0.365, 0.035, 0xffddaa)
          }
      }
    },
    1,
    0,
    -0.744,
  )
}
export function activityMesh(z: Zone, v: number, highlight: boolean) {
  const b = new Builder(1161 + v * 1531, 2048)
  if (z === 'forest') acorn(b)
  else if (z === 'mine') echo(b, v, highlight)
  else if (z === 'meadow') sunflower(b, highlight)
  else if (z === 'river') {
    if (highlight) fish(b, 0x47b9d1, 0xff8941)
    else float(b)
  } else tile(b, v, highlight)
  return b.finish()
}

export type Board = { x: number; y: number; span: number }
export class OutingModels {
  private gleam: Glimmers
  private meshes = new Map<string, T.BufferGeometry>()
  private releaseGraphics = () => {
    for (const geo of this.meshes.values()) geo.dispose()
  }
  private props: { mesh: T.Mesh; shadow: T.Mesh; size: number; opened: number; beat: number }[]
  private time = 0
  private center = new T.Vector3()
  private look = new T.Vector3()
  private get(q: Spot, lit: boolean) {
    const z = this.round.z
    const id = z === 'mine' || z === 'snow' ? q.value : 0
    const key = id + ':' + Number(lit)
    let geo = this.meshes.get(key)
    if (!geo) {
      geo = activityMesh(z, id, lit)
      this.meshes.set(key, geo)
    }
    return geo
  }
  constructor(
    private world: World,
    private round: Outing,
  ) {
    const w = world
    this.gleam = new Glimmers(w.scene)
    w.canvas.addEventListener('webglcontextlost', this.releaseGraphics)
    this.props = round.spots.map((q) => {
      const mesh = new T.Mesh(this.get(q, false), w.light.fx),
        shadow = contactShadow()
      mesh.rotation.order = 'YXZ'
      w.scene.add(mesh, shadow)
      return { mesh, shadow, size: 0, opened: q.open ? 1 : 0, beat: 0 }
    })
  }
  pulse(id: number) {
    this.props[id].beat = 1
  }
  update(view: Board, dt: number) {
    const w = this.world,
      r = this.round,
      z = r.z,
      motion = w.motion
    const scale = view.span / w.scale
    if (motion) this.time += dt
    const t = this.time
    w.camera.getWorldDirection(this.look)
    this.gleam.begin(w.gl.getPixelRatio() * w.scale)
    for (const q of r.spots) {
      const o = this.props[q.id]
      const { mesh: m, shadow: h } = o
      const exposed = q.open || q.lit
      const visible = q.show && (!q.matched || z === 'snow') && !(z === 'river' && q.open && !q.lit)
      const k = z === 'forest' || !motion ? 1 : 1 - Math.exp(-dt * 24.5)
      o.size = mix(o.size, visible ? 1 : 0, k)
      o.opened = mix(o.opened, exposed ? 1 : 0, k)
      o.beat = Math.max(0, o.beat - dt * 3.1)
      if (o.size < 0.01) {
        m.visible = h.visible = false
        continue
      }
      m.visible = true
      m.geometry = this.get(q, z === 'snow' ? o.opened > 0.5 : q.lit)
      const pulse = motion ? Math.sin(o.beat * PI) : 0
      const base =
        scale *
        { forest: 0.157, mine: 0.23, meadow: q.lit ? 0.192 : 0.155, river: q.lit ? 0.259 : 0.117, snow: 0.224 }[z]
      const size = base * o.size * (1 + 0.178 * pulse)
      const p = w.toWorld({ x: view.x + q.x * view.span, y: view.y + q.y * view.span }, 0)
      const y =
        z === 'meadow' ? 1.973 + size * 0.22 : z === 'river' ? 0.142 * size : z === 'mine' ? size * 0.477 : 0.858
      const v = this.look
      const dist = (y - p.y) / v.y
      this.center.copy(v).multiplyScalar(dist).add(p)
      if (z === 'forest') {
        // Keep the catchable acorns in front of this particular canopy.
        const depth = Math.max(4.22, this.center.z)
        this.center.copy(w.toWorld({ x: view.x + q.x * view.span, y: view.y + q.y * view.span }, depth))
      }
      const c = this.center
      m.position.copy(c)
      m.scale.setScalar(size)
      m.rotation.set(0, 0, 0, 'YXZ')
      if (z === 'forest') {
        m.rotation.set(-0.413, Math.sin(t * 2.39 + q.id) * 0.426, Math.cos(t * 2.49 + q.id) * 0.314)
      } else if (z === 'mine') {
        m.rotation.y = 0.071 * Math.sin(t * 1.24 + q.id)
        if (q.lit) m.scale.multiplyScalar(1.115)
      } else if (z === 'meadow') {
        m.quaternion.setFromAxisAngle(v, Math.sin(t * 1.262 + q.id) * 0.064)
      } else if (z === 'river') {
        m.rotation.y = 0.313
        m.rotation.z = q.lit ? 0.306 + Math.sin(t * 10) * 0.367 : 0.092 * Math.cos(t * 3)
        if (q.lit) m.position.y += size * 0.356 * Math.sin(smooth(1 - o.beat) * PI)
      } else if (z === 'snow') {
        m.position.addScaledVector(v, -3.15)
        m.scale.x *= Math.max(0.06, Math.abs(1 - 2 * o.opened))
        if (q.matched) m.scale.multiplyScalar(0.834)
      }
      if (z !== 'river' && z !== 'meadow') {
        h.visible = true
        h.position.set(c.x, 0.021, c.z)
        h.scale.setScalar(size * (z === 'forest' ? 0.635 : 1.161))
      } else h.visible = false
      if (q.lit || q.matched || z === 'forest') {
        const glow = z === 'meadow' || z === 'mine' ? 0xffd45c : 0xfff6bd
        this.gleam.add(c.x, c.y + 0.174 * size, c.z + 0.17 * size, size * 1.88, glow, q.lit ? 0.626 : 0.231)
        for (let j = 0; j < 6; j++) {
          const a = (j * TAU) / 6 + t * 1.121 + q.id
          this.gleam.add(
            c.x + size * 0.58 * Math.sin(a),
            c.y + size * 0.579 * Math.cos(a),
            c.z + size * 0.196,
            size * 0.185,
            glow,
            0.641 + 0.31 * Math.sin(t * 5 + j * 3.547),
            true,
          )
        }
      }
    }
    this.gleam.end()
  }
  dispose() {
    this.world.canvas.removeEventListener('webglcontextlost', this.releaseGraphics)
    this.gleam.dispose()
    for (const { mesh, shadow } of this.props) {
      mesh.removeFromParent()
      shadow.removeFromParent()
    }
    this.releaseGraphics()
    this.meshes.clear()
  }
}
