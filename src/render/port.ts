import * as T from 'three'
import { zones, lenses, type Lens, type State, type Zone } from '../sim'
import { SkyEffects } from './sky-effects'
import { radiance, timeShift } from './sky'
import type { World } from './world'
import { clamp, mix, PI, TAU } from './math'
import { Stage, type Actor } from './set'
import { district, hull, lighthouse } from './buildings'
import { headland, plots, tide } from './coast'
import { Glimmers } from './weather'

type Figure = { mesh: T.Mesh; actor: Actor }
type Diorama = { root: T.Mesh; figures: Figure[]; stage: Stage }
const start = 0.214
const spin = (x: number) => Math.atan2(Math.sin(x), Math.cos(x))
const near = (x: number, to: number, k: number) => (Math.abs(x - to) < 0.00015 ? to : mix(x, to, k))

/** Shares the field renderer and shadow atlas. Construction and repainting
 * replace only the chosen district. No second WebGL context is allocated. */
export class PortScene {
  private scene = new T.Scene()
  private skyFx = new SkyEffects(this.scene, true)
  private lens: Lens = 'day'
  inspecting = false
  private water = tide()
  private stage = new Stage('river', true, 105351, 196608)
  private district = new Map<Zone, Diorama>()
  private coast: Diorama
  private sparkles = new Glimmers(this.scene)
  private camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  private focus = new T.Vector3(0, 1.05, -0.647)
  private focusAt = new T.Vector3()
  private reusable = new T.Vector3()
  private mainBoat: T.Mesh
  private gliding: T.Mesh[] = []
  private direction = start
  private target = start
  private lift = 0.68
  private tilt = 0.68
  private time = 4.5
  hover?: Zone
  private scale = 1
  private size = 0
  private inset = 0
  private toastTime = 0
  private celebration?: Zone
  selected?: Zone
  constructor(
    private world: World,
    private state: State,
  ) {
    const s = this.stage
    this.lens = state.harbor.lens
    headland(s)
    lighthouse(s)
    for (const z of zones) {
      const p = plots[z]
      s.ao.stamp(p.x, p.z, 1.86, 0.42, 1.66)
    }
    const sail = s.actor('boat', [0, 0, 0], 0.07, 1.122)
    hull(sail, 0xcf3625, true)
    this.coast = this.mount(s)
    this.mainBoat = this.coast.figures.find((f) => f.actor.model === sail)!.mesh
    this.scene.add(this.water.mesh)
    for (const z of zones) this.district.set(z, this.mount(district(this.state, z)))
    // White sea birds with dark tips around the lighthouse.
    for (let i = 0; i < 4; i++) {
      const p = new Stage('river', true, 12 + i, 64).b
      p.box(0, 0, 0, 0.066, 0.059, 0.197, 0xfffcf4)
      p.box(0, 0.01, -0.109, 0.04, 0.034, 0.05, 0xffb846)
      for (const a of [-1, 1]) {
        p.box(a * 0.084, 0.024, 0, 0.163, 0.036, 0.094, 0xfff9f2, 0, a * 0.33)
        p.box(a * 0.205, 0.038, 0.023, 0.109, 0.029, 0.067, 0x464151, a * -0.27, a * -0.276)
      }
      const m = new T.Mesh(p.finish(), world.light.piece)
      this.scene.add(m)
      this.gliding.push(m)
    }
    this.atmosphere()
    world.canvas.addEventListener('webglcontextlost', this.releaseGraphics)
  }
  private mount(stage: Stage): Diorama {
    const root = new T.Mesh(stage.b.finish(), this.world.light.world)
    root.layers.enable(2)
    root.layers.enable(1)
    this.scene.add(root)
    const figures = stage.actors.map((actor) => {
      const mesh = new T.Mesh(actor.model.finish(), this.world.light.piece)
      mesh.rotation.order = 'YXZ'
      mesh.position.set(...actor.p)
      mesh.rotation.y = actor.yaw
      mesh.scale.setScalar(actor.scale)
      this.scene.add(mesh)
      return { actor, mesh }
    })
    return { root, figures, stage }
  }
  private remove(asset: Diorama) {
    asset.root.removeFromParent()
    asset.root.geometry.dispose()
    for (const { mesh } of asset.figures) {
      mesh.removeFromParent()
      mesh.geometry.dispose()
    }
  }
  private atmosphere() {
    const lights = [...this.stage.lamps]
    for (const asset of this.district.values()) lights.push(...asset.stage.lamps)
    this.world.light.atmosphere('river', this.stage.ao, lights, this.lens)
  }
  viewLight(id: Lens, inspecting = true) {
    this.inspecting = inspecting
    if (this.lens === id) return
    this.lens = id
    this.world.light.illuminate('river', this.lens)
  }
  repaint(z: Zone) {
    this.remove(this.district.get(z)!)
    this.district.set(z, this.mount(district(this.state, z)))
    this.atmosphere()
  }
  select(z?: Zone, celebrate = false) {
    this.selected = z
    this.scale = 1
    this.target =
      this.direction +
      spin(
        (z ? { forest: 0.917, mine: 0.097, snow: 0.346, meadow: -0.193, river: 0.316 }[z] : start) -
          this.direction,
      )
    this.tilt = z ? 0.49 : 0.68
    if (celebrate && z) {
      this.celebration = z
      this.toastTime = 3.25
    }
  }
  orbit(dx: number, dy: number) {
    this.target -= dx * 0.006
    this.tilt = clamp(this.tilt + dy * 0.004, 0.405, 1.053)
  }
  zoom(ratio: number) {
    this.scale = clamp(this.scale * ratio, 0.8, this.selected ? 2.16 : 1.425)
  }
  private cameraUpdate(dt: number) {
    const { width: w, height: h, motion } = this.world
    const aspect = w / h
    const z = this.selected
    const goal = this.focusAt
    const k = motion && this.size > 0 ? 1 - Math.exp(-dt * 7.9) : 1
    const cam = this.camera
    let span = 0
    if (z) {
      const plot = plots[z]
      const focusHeight = z === 'river' ? 1.027 : z === 'meadow' ? 1.746 : z === 'snow' ? 1.358 : 1.119
      goal.set(plot.x, plot.y + focusHeight, plot.z + (z === 'river' ? 1.043 : 0.18))
      span = Math.max(
        z === 'river' ? 8.157 : z === 'meadow' ? 7.864 : 6.967,
        (z === 'river' ? 7.176 : 6.53) / aspect,
      )
    } else {
      goal.set(-0.206, 1.158, -0.712)
      span = Math.max(16.861, (aspect < 0.75 ? 21.127 : 22.276) / aspect)
    }
    if (this.inspecting) span *= 1 + 0.067 * clamp((aspect - 0.7) * 2) + 0.246 * clamp((590 - h) / 276)
    this.size = near(this.size, span / this.scale, k)
    this.lift = near(this.lift, this.tilt + (z ? 0 : 0.257 * clamp((1.21 - aspect) * 1.3)), k)
    this.direction = near(this.direction, this.target, k)
    this.focus.lerp(goal, k)
    if (this.focus.distanceToSquared(goal) < 0.000001) this.focus.copy(goal)
    const focus = this.focus,
      r = Math.cos(this.lift) * 36
    cam.position.set(
      focus.x + Math.sin(this.direction) * r,
      focus.y + Math.sin(this.lift) * 36,
      focus.z + Math.cos(this.direction) * r,
    )
    cam.lookAt(focus)
    // Keep the 3D focus just above the action strip on a narrow phone.
    const inset = this.inspecting
      ? clamp(66 / h, 0.042, 0.107)
      : z
        ? clamp((57 - 21 * aspect) / h, 0.004, 0.046)
        : clamp(0.015 + (aspect - 1) * 0.032, 0.0, 0.047)
    cam.left = -this.size * aspect * 0.5
    cam.right = -cam.left
    this.inset = near(this.inset, inset, k)
    cam.top = this.size * (0.5 - this.inset)
    cam.bottom = cam.top - this.size
    cam.zoom = 1.001
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
  }
  marker(z: Zone) {
    const p = plots[z]
    const { width, height } = this.world
    const t = this.reusable
      .set(p.x, p.y + (this.state.harbor.docks[z].loads ? 1.086 : 0.425), p.z + 0.235)
      .project(this.camera)
    return { x: ((1 + t.x) * width) / 2, y: ((1 - t.y) * height) / 2 }
  }
  beacon() {
    const { width, height } = this.world
    const a = this.reusable.set(-0.735, 4.59, 0).project(this.camera)
    const x = ((1 + a.x) * width) / 2,
      y = ((1 - a.y) * height) / 2
    const b = this.reusable.set(-0.735, 1.135, 0).project(this.camera)
    return { x, y, base: ((1 - b.y) * height) / 2, r: clamp((height / this.size) * 0.83, 12, 100) }
  }
  private animate(asset: Diorama, t: number) {
    const dots = this.sparkles
    if (this.world.light.cached) asset.root.layers.disable(0)
    else asset.root.layers.enable(0)
    for (const { mesh, actor } of asset.figures) {
      const [x, y, z] = actor.p
      const w = t + actor.phase
      switch (actor.kind) {
        case 'beacon': {
          mesh.rotation.y = t * 0.851
          const glow = 0.5 + 0.5 * Math.cos((this.direction - mesh.rotation.y) * 2)
          const strength = 0.28 + 0.64 * Math.pow(glow, 11)
          dots.add(x, y, z, 1.953, radiance[this.lens], 0.349 + strength * 0.41)
          dots.add(x, y, z, 1.092, 0xffde74, strength, true)
          for (let i = 0; i < 14; i++) {
            const l = 0.47 + i * 0.175
            dots.add(
              x + Math.sin(mesh.rotation.y) * l,
              y,
              z + Math.cos(mesh.rotation.y) * l,
              0.453 + i * 0.084,
              radiance[this.lens],
              0.194 * (1 - i / 14),
            )
          }
          break
        }
        case 'sails':
          mesh.rotation.z = t * -0.603
          break
        case 'waterwheel':
          mesh.rotation.y = t * 1.27
          break
        case 'smoke': {
          const q = (w * 0.514) % 1
          mesh.position.set(x + q * 0.449, y + q * 1.294, z + 0.106 * Math.sin(w * 4.44))
          mesh.rotation.y = t
          mesh.scale.setScalar(0.961 * Math.sin(q * PI))
          dots.add(x + 0.275 * q, y + q * 1.228, z, 0.753, 0xffeddb, 0.177 * Math.sin(q * PI))
          break
        }
        case 'boat': {
          if (mesh === this.mainBoat) {
            const a = t * 0.074 + 0.268
            const d = 12.456 * Math.sin(a),
              l = 10.914 * Math.cos(a) - 0.236
            const yaw = Math.atan2(-12.456 * Math.cos(a), 10.914 * Math.sin(a))
            mesh.position.set(d, 0.023 + Math.sin(t * 2.821) * 0.036, l)
            mesh.rotation.y = yaw
            this.water.mesh.material.uniforms.boat.value.set(d, l, yaw)
          } else {
            mesh.position.y = y + 0.054 * Math.sin(w * 1.516)
            mesh.rotation.y = actor.yaw + 0.078 * Math.sin(w * 0.83)
          }
          mesh.rotation.x = Math.sin(w * 1.433) * 0.06
          mesh.rotation.z = Math.sin(w * 1.87) * 0.069
          break
        }
      }
    }
  }
  private glints(t: number) {
    const f = this.sparkles
    for (const lamp of this.stage.lamps) f.add(...lamp.p, 0.933, 0xffab37, 0.548)
    for (let i = 0; i < 87; i++) {
      const x = Math.sin(81 * i) * 13.893,
        z = Math.cos(5.383 * i) * 10.61
      const hot = Math.sin(i * 18.72 + t * (0.74 + 0.145 * (i % 7)))
      if (hot > 0.71) f.add(x, 0.035, z, 0.26 + (i % 6) * 0.035, 0xfffdd5, (hot - 0.71) * 2.832, true)
    }
    if (this.hover && !this.selected) {
      const p = plots[this.hover]
      for (let i = 0; i < 39; i++) {
        const a = t * 0.541 + 2.39 * i,
          h = (i * 0.572 + t * 0.34) % 1,
          r = 1.793 + 0.211 * Math.sin(t + i)
        f.add(
          p.x + r * Math.sin(a),
          p.y + 0.096 + h * 1.743,
          p.z + r * Math.cos(a),
          0.141 + h * 0.148,
          0xffda73,
          0.997 * Math.sin(PI * h),
          true,
        )
      }
    }
    const celebrate = this.celebration
    if (!celebrate || this.toastTime <= 0 || !this.world.motion) return
    const p = plots[celebrate]
    for (let i = 0; i < 61; i++) {
      const a = i * 2.392 + t * 0.536
      const part = (3.25 - this.toastTime - 0.316 - (i % 10) * 0.121) / 1.676
      if (part < 0 || part > 1) continue
      const r = 1.13 + part * (1 + (i % 6) / 9)
      const y = p.y + 0.17 + part * (3.624 + Math.sin(i))
      f.add(
        p.x + r * Math.sin(a),
        y,
        p.z + r * Math.cos(a),
        0.178 + 0.24 * Math.sin(PI * part),
        i % 4 ? 0xffec74 : 0xffffff,
        0.986 * Math.sin(PI * part),
        true,
      )
    }
  }
  render(dt: number) {
    const motion = Number(this.world.motion)
    this.time += dt * motion
    const t = this.time
    this.toastTime = Math.max(0, this.toastTime - dt)
    this.cameraUpdate(dt)
    this.sparkles.begin(this.world.canvas.height / this.size)
    this.animate(this.coast, t)
    for (const q of this.district.values()) this.animate(q, t)
    this.glints(t)
    for (let i = 0; i < this.gliding.length; i++) {
      const a = t * (0.294 + i * 0.012) + i * 0.354,
        r = 6 + i * 0.92
      const m = this.gliding[i]
      m.position.set(Math.sin(a) * r, 4.935 + 0.327 * Math.sin(3 * t + i) + i * 0.218, Math.cos(a) * r * 0.759)
      m.rotation.set(0.046 * Math.sin(t * 4.2), a - PI / 2, -0.25 + 0.125 * Math.sin(t * 2 + i))
    }
    this.skyFx.draw(this.lens, t, this.sparkles)
    this.sparkles.end()
    const evening = timeShift(this.lens, 0.823 * (0.5 - 0.5 * Math.cos((t * TAU) / 104)) ** 3)
    const uniforms = this.water.mesh.material.uniforms
    uniforms.time.value = t
    uniforms.glassIndex.value = lenses.indexOf(this.lens)
    uniforms.evening.value = evening
    this.world.light.draw(this.scene, this.camera, t, motion, 0, evening)
  }
  private releaseGraphics = () => {
    this.world.light.releaseScene(this.scene)
    this.water.dispose()
  }
  dispose() {
    const w = this.world
    w.canvas.removeEventListener('webglcontextlost', this.releaseGraphics)
    this.remove(this.coast)
    for (const asset of this.district.values()) this.remove(asset)
    for (const bird of this.gliding) bird.geometry.dispose()
    this.water.dispose()
    this.sparkles.dispose()
    this.skyFx.dispose()
    w.lens = this.state.harbor.lens
    w.light.atmosphere(w.zone, w.stage.ao, w.stage.lamps, w.lens)
    this.scene.clear()
  }
}
