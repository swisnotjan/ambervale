import * as T from 'three'
import { Lighting, type Quality } from './light'
import { Stage, type Actor } from './set'
import { TerrainCache, terrainBudget } from './terrain-cache'
import { forest } from './land'
import { cave, seams } from './mine'
import { ridge } from './ridge'
import { fields } from './farm'
import { Builder } from './model'
import { shrub, mushroom, tuft } from './nature'
import { clamp, mix, PI, TAU, smooth, type P3 } from './math'
import { Weather, type ScreenPoint } from './weather'
import { Water, shore, lotus } from './water'
import { Loot, fish } from './loot'
import { Visitor } from './visitors'
import { Festival } from './festival'
import { river, fishColors, fishFins } from './river'
import Sculptor from './sculpt.worker?worker&inline'
import { sculpt, unpackMesh, type Prepared } from './source'
import { zones, lenses, type Lens, type Zone, type Drop, type Strike } from '../sim/contract'
import { SkyEffects } from './sky-effects'
import { timeShift } from './sky'

export type Aim = 'source' | 'special' | 'empty' | 'visitor'
const metrics: Record<Zone, [number, number, number]> = {
  // local Y of impact, anchor from top, vertical span
  forest: [1.46, 0.648, 11.6],
  mine: [1.26, 0.604, 10.8],
  meadow: [0.77, 0.564, 10.9],
  river: [0.16, 0.518, 10.9],
  snow: [1.48, 0.61, 11],
}
const initialScale = (k: number) => 1 + Math.exp(-k * 6) * (-Math.cos(k * 6) - 0.4 * Math.sin(k * 6))
// [centre x, focal height, centre z, span]. These are the actual restored props.
const sights: Record<Zone, [number, number, number, number]> = {
  forest: [-6.82, 0.81, 0.52, 6.18],
  mine: [5.47, 1.98, -4.04, 7.27],
  meadow: [-6.38, 2.85, -3.39, 8.52],
  river: [-3.48, 1.17, 4.12, 6.32],
  snow: [5.386, 2.91, -1.388, 8.46],
}
export class World {
  gl: T.WebGLRenderer
  scene = new T.Scene()
  lens: Lens = 'day'
  private skyFx = new SkyEffects(this.scene)
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  light: Lighting
  stage!: Stage
  surface!: T.Mesh
  hero = new T.Mesh()
  private models = new Map<number, T.BufferGeometry>()
  readonly terrainCache = new TerrainCache(
    terrainBudget(
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
      matchMedia('(pointer:coarse)').matches,
    ),
  )
  private special = new T.Mesh()
  private actors: { a: Actor; m: T.Mesh }[] = []
  private tremor = 0
  private wobble = 0
  private wobbleV = 0
  private punch = 0
  private collapse = -1
  private incoming = -1
  private depletion = 0
  private gilded = false
  private planted = -1
  private hover = 0
  private screenShift = 0
  private origin = 0.648
  private anchorY = 0
  private targetOffset = 0
  private parallax = new T.Vector2()
  private pointer = new T.Vector2()
  private locations = new T.Vector3()
  private sculptor?: Worker | null
  private still = 0
  private water: Water
  weather: Weather
  loot: Loot
  visitor: Visitor
  festival: Festival
  aim: Aim = 'empty'
  bag: ScreenPoint = { x: 0, y: 0 }
  time = 0
  private software = false
  private economical = false
  private heavyTime = 0
  private fastTime = 0
  quality: Quality = 'auto'
  width = 0
  height = 0
  span = 11.6
  scale = 1
  motion = true
  flash = 0
  private timeOfDay = 0
  private sightseeing = false
  private focusTime = 0
  private celebration = false
  private atView = false
  private frameView?: { zoom: number; x: number; y: number }
  constructor(
    public canvas: HTMLCanvasElement,
    onCollect: (d: Drop, p: ScreenPoint, rare: boolean) => void,
  ) {
    this.gl = new T.WebGLRenderer({ canvas, alpha: false, antialias: false, powerPreference: 'high-performance' })
    const gl = this.gl.getContext()
    const debug = gl.getExtension('WEBGL_debug_renderer_info')
    const gpu = debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    this.software = /swiftshader|llvmpipe|softpipe|warp|basic render|software rasterizer/i.test(gpu)
    this.gl.setClearColor(0x465924)
    this.light = new Lighting(this.gl, this.software)
    this.weather = new Weather(this.scene, this.light)
    this.water = new Water(this.scene)
    this.loot = new Loot(this, onCollect)
    this.visitor = new Visitor(this.scene, this.light)
    this.festival = new Festival(this.scene, this.light.world)
    this.hero.material = this.light.hero
    this.hero.layers.enable(1)
    this.special.material = this.light.piece
    this.special.visible = false
    this.scene.add(this.hero, this.special)
    this.resize()
  }
  releaseGraphics() {
    this.terrainCache.clear()
    this.light.dispose()
    this.light.releaseScene(this.scene)
    // Drop buffers for pooled models that may be outside the scene graph.
    for (const geometry of this.models.values()) geometry.dispose()
    this.water.releaseGraphics()
    this.loot.releaseGraphics()
  }
  get zone() {
    return this.stage?.zone ?? 'forest'
  }
  get plant() {
    return this.special.visible
  }
  get yOffset() {
    return this.origin
  }
  get target() {
    return this.project(0, metrics[this.zone][0], 0)
  }
  get base() {
    return this.project(0, 0, 0)
  }
  get crop() {
    const { x, y, z } = this.special.position
    return this.project(x, y + 0.54, z)
  }
  get animal() {
    const { x, y, z } = this.visitor.position
    return this.project(x, y + this.visitor.lift, z)
  }
  get ready() {
    return this.collapse < 0
  }
  get viewing() {
    return this.sightseeing
  }
  framePhoto(zoom?: number, x = 0, y = 0) {
    this.frameView = zoom ? { zoom, x, y } : undefined
    this.screenShift = this.targetOffset = 0
    this.parallax.set(0, 0)
    this.pointer.set(0, 0)
    this.updateCamera()
  }
  view(enabled: boolean, celebrate = false) {
    if (this.sightseeing === enabled) return
    this.sightseeing = enabled
    this.focusTime = 0
    this.celebration = celebrate
    this.atView = false
    this.pointer.set(0, 0)
    this.parallax.set(0, 0)
    this.screenShift = 0
    this.targetOffset = 0
    this.resize()
  }
  isCurrent(z: Zone, restored: boolean) {
    return !!this.stage && z === this.stage.zone && restored === this.stage.restored
  }
  load(zone: Zone, variant: number, restored = false) {
    this.loot.flush()
    if (zone === 'river') this.water.prepare(this.light, this.camera)
    // Remove the destination before parking the current region, even on a one-entry phone cache.
    const reuse = this.terrainCache.take(zone, restored)
    if (this.surface) {
      this.scene.remove(this.surface)
      this.surface.geometry.dispose()
      this.actors.forEach(({ m }) => {
        m.geometry.dispose()
        this.scene.remove(m)
      })
      if (this.stage.zone !== zone) {
        this.terrainCache.keep({
          stage: this.stage,
          surface: this.surface.geometry,
          actors: this.actors.map(({ m }) => m.geometry),
          source: [...this.models].find(([, model]) => model === this.hero.geometry),
        })
      }
      this.actors = []
      this.models.forEach((g) => g.dispose())
      this.models.clear()
    }
    const s = reuse?.stage ?? new Stage(zone, restored, 610491 + zones.indexOf(zone) * 9567)
    this.stage = s
    this.visitor.load(zone, this.still)
    if (!reuse) {
      if (zone === 'mine') cave(s)
      else if (zone === 'meadow') fields(s)
      else if (zone === 'river') river(s)
      else if (zone === 'snow') ridge(s)
      else forest(s)
      if (zone === 'forest' || zone === 'river') shore(s)
    } else if (reuse.source?.[0] === variant) {
      this.models.set(variant, reuse.source[1])
    }
    this.water.show(s)
    this.weather.set(zone, s.lamps)
    this.light.atmosphere(zone, s.ao, s.lamps, this.lens)
    this.surface = new T.Mesh(reuse?.surface ?? s.b.finishTerrain(), this.light.world)
    this.surface.layers.enable(1)
    this.surface.layers.enable(2)
    this.scene.add(this.surface)
    for (const [i, a] of s.actors.entries()) {
      const m = new T.Mesh(reuse?.actors[i] ?? a.model.finish(), this.light.world)
      m.position.set(...a.p)
      m.rotation.y = a.yaw
      m.scale.setScalar(a.scale)
      this.actors.push({ a, m })
      this.scene.add(m)
    }
    this.collapse = this.incoming = this.planted = -1
    this.special.visible = false
    this.depletion = 0
    this.hero.scale.setScalar(1)
    this.wobble = this.wobbleV = this.punch = this.tremor = 0
    this.hero.rotation.set(0, 0, 0)
    this.hero.position.setScalar(0)
    this.source(variant)
    this.resize()
  }
  private geometry(variant: number) {
    const cached = this.models.get(variant)
    if (cached) return cached
    const g = sculpt({ zone: this.zone, variant, compact: this.software })
    this.models.set(variant, g)
    return g
  }
  private prepare(variant: number) {
    if (this.models.has(variant)) return
    // Generate the next harvest in the background. The first model and a miss
    // on a locked-down browser always have a synchronous path in geometry().
    if (this.sculptor === undefined) {
      try {
        const worker = (this.sculptor = new Sculptor())
        worker.onmessage = ({ data }: MessageEvent<Prepared>) => {
          if (data.zone === this.zone && !this.models.has(data.variant))
            this.models.set(data.variant, unpackMesh(data))
        }
        worker.onerror = (e) => {
          e.preventDefault()
          worker.terminate()
          this.sculptor = null
        }
      } catch {
        this.sculptor = null
      }
    }
    if (this.sculptor) {
      this.sculptor.postMessage({ zone: this.zone, variant, compact: this.software })
    } else {
      const stage = this.stage
      const prepare = () => {
        if (this.stage === stage) this.geometry(variant)
      }
      if ('requestIdleCallback' in window) window.requestIdleCallback(prepare, { timeout: 1300 })
      else setTimeout(prepare, 350)
    }
  }
  progress(hpRatio: number, gilded = false) {
    this.gilded = gilded
    if (this.incoming < 0) this.light.hero.uniforms.gild.value = gilded ? 1 : 0
    this.depletion = 1 - hpRatio
    this.paintDamage(this.incoming >= 0 ? 1 : this.depletion)
  }
  private paintDamage(damage: number) {
    const u = this.light.hero.uniforms
    u.wear.value = damage
    u.crumble.value = this.zone === 'meadow' ? damage * 0.77 : 0
  }
  private source(variant: number) {
    this.light.hero.uniforms.gild.value = this.gilded ? 1 : 0
    const c = seams[variant]
    this.light.hero.uniforms.mineral.value.set((c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255)
    this.paintDamage(this.depletion)
    if (this.zone === 'river') {
      for (const { a, m } of this.actors) {
        if (a.kind !== 'float') continue
        const b = new Builder(73, 132)
        fish(b, fishColors[variant], fishFins[variant])
        m.geometry.dispose()
        m.geometry = b.finish()
      }
    }
    this.weather.tint(variant)
    this.hero.geometry = this.geometry(variant)
    if (!this.light.cached) this.light.shadowDirty = true
    this.prepare((variant + 1) % 4)
  }
  observeFrame(dt: number) {
    if (this.quality !== 'auto' || this.software || this.economical || this.time < 1.6) return false
    this.heavyTime += Math.min(0.1, dt)
    if (dt < 0.035) this.fastTime += dt
    if (this.heavyTime > 2.65) {
      this.economical = this.fastTime / this.heavyTime < 0.32
      this.heavyTime = this.fastTime = 0
      if (this.economical) return true
    }
    return false
  }
  resize() {
    this.width = this.canvas.clientWidth || innerWidth
    this.height = this.canvas.clientHeight || innerHeight
    const mode = this.quality === 'auto' && (this.software || this.economical) ? 'low' : this.quality
    const scale = Math.sqrt((this.software ? 472000 : 1550000) / (this.width * this.height))
    const ratio =
      mode === 'low'
        ? Math.min(1.38, devicePixelRatio, scale)
        : mode === 'high'
          ? Math.min(devicePixelRatio, 2.4, Math.sqrt(8450000 / this.width / this.height))
          : Math.min(devicePixelRatio, 1.8, 2180 / this.width, Math.sqrt(4200000 / this.width / this.height))
    this.gl.setPixelRatio(ratio)
    this.gl.setSize(this.width, this.height, false)
    this.light.resize(this.canvas.width, this.canvas.height, mode)
    if (this.surface) {
      if (this.light.cached) this.surface.layers.disable(0)
      else this.surface.layers.enable(0)
    }
    if (this.light.cached) this.parallax.set(0, 0)
    const aspect = this.width / this.height
    const zone = this.zone
    const screenLimit = zone === 'forest' ? 8.41 : 8.77
    this.span = Math.max(metrics[zone][2], screenLimit / aspect)
    this.origin = mix(zone === 'forest' ? 0.581 : 0.551, metrics[zone][1], smooth((aspect - 0.6) / 0.45))
    if (zone === 'forest') {
      if (aspect < 0.91) {
        // Keep the crown out from under the objective on compact and tall displays.
        this.origin = Math.max(this.origin, 0.604)
        const headroom = Math.min(this.height * 0.21, 132)
        this.span = Math.max(this.span, 7.36 / (this.origin - headroom / this.height))
      } else if (this.height < 565) {
        this.origin = 0.596
        this.span = Math.max(12.94, this.span)
      }
    }
    this.span = Math.min(this.span, Math.max(11.45, 30 / aspect), 22.4, 65 / aspect)
    if (this.sightseeing) {
      const [, y, , span] = sights[zone]
      this.span = clamp(Math.max(span, 5.83 / aspect), 5.41, Math.min(14.86, 23 / aspect))
      this.origin = 0.459 + (0.787 * y) / this.span
    }
    this.scale = this.height / this.span
    this.bag = { x: this.width / 2 - 140, y: this.height - 55 }
    this.anchorY = this.span * (this.origin - 0.5)
    this.updateCamera()
  }
  panelWidth(width: number) {
    this.targetOffset = Math.min(this.width * 0.22, width * 0.48)
  }
  private updateCamera() {
    const pan = this.parallax
    const v = this.span * 0.5,
      h = (this.span * 0.5 * this.width) / this.height,
      cam = this.camera
    const frame = this.frameView
    const y =
      this.anchorY +
      (frame ? frame.y * 2 * v : this.light.cached ? 0 : this.tremor * 0.018 * Math.sin(this.time * 113))
    const x = frame
      ? frame.x * 2 * h
      : (this.screenShift / this.height) * this.span + this.tremor * 0.021 * Math.sin(this.time * 92)
    const [sx, , sz] = sights[this.zone]
    const px = this.sightseeing ? sx * (this.width > this.height * 1.15 ? 0.927 : 1) : 0
    const pz = this.sightseeing ? sz : 0
    cam.zoom =
      frame?.zoom ??
      (this.sightseeing && !this.light.cached && this.motion ? 1 + 0.085 * smooth(this.focusTime / 2.95) : 1)
    cam.position.set(px + pan.x * 1.03, 23.5 + pan.y * 0.68, pz + 30)
    cam.lookAt(px, 0, pz)
    cam.left = -h + x
    cam.right = h + x
    cam.top = v + y
    cam.bottom = -v + y
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
  }
  project(x: number, y: number, z: number) {
    const p = this.locations.set(x, y, z).project(this.camera)
    return { x: (1 + p.x) * 0.5 * this.width, y: (1 - p.y) * 0.5 * this.height }
  }
  toWorld(p: ScreenPoint, depth: number) {
    const t = this.locations.set((2 * p.x) / this.width - 1, 1 - (2 * p.y) / this.height, 0).unproject(this.camera)
    const forward = this.camera.getWorldDirection(new T.Vector3())
    const dist = (depth - t.z) / forward.z
    return t.addScaledVector(forward, dist)
  }
  probe(x: number, y: number): Aim {
    if (this.special.visible) {
      const p = this.crop
      if (Math.hypot(p.x - x, p.y - y) < Math.max(33, this.scale * 0.92)) return 'special'
    }
    if (this.parcel?.visible) {
      const gift = this.project(this.parcel.position.x, this.parcel.position.y, this.parcel.position.z)
      if (Math.hypot(gift.x - x, gift.y - y) < Math.max(19, this.scale * 0.274)) return 'visitor'
    }
    const friend = this.animal
    if (Math.hypot(friend.x - x, friend.y - y) < Math.max(22, this.scale * 0.531)) return 'visitor'
    const center = this.base,
      u = (x - center.x) / this.scale,
      w = (center.y - y) / this.scale
    let hit = false
    switch (this.zone) {
      case 'forest':
        hit =
          (u / 3.39) ** 2 + ((w - 3.93) / 2.92) ** 2 < 1.035 ||
          (Math.abs(u) < 1.17 && w >= -0.44 && w < 4) ||
          (Math.abs(u) < 1.67 && w > -0.69 && w < 0.46)
        break
      case 'mine':
        hit = (u / 2.54) ** 2 + ((w - 1.11) / 2.45) ** 2 < 1.1
        break
      case 'snow':
        hit = (u / 2.78) ** 2 + ((w - 1.51) / 2.94) ** 2 < 1.12
        break
      case 'meadow':
        hit = Math.abs(0.89 * u + 0.73 * w - 0.39) < 2.78 && Math.abs(0.45 * u - 1.45 * w + 0.64) < 3.15
        break
      case 'river':
        hit = (u / 2.71) ** 2 + (w / 1.82) ** 2 < 1.17
        break
    }
    return hit ? 'source' : 'empty'
  }
  move(x: number, y: number) {
    this.pointer.set(clamp((x / this.width - 0.5) * 2, -1, 1), clamp((y / this.height) * 2 - 1, -1, 1))
    this.aim = this.probe(x, y)
    this.canvas.classList.toggle('friendly', this.aim === 'visitor')
    if (this.loot.catchAt(x, y)) return 'loot'
    return this.aim
  }
  /** While the field slides back from the ledger, accept a press where the
   * source is heading, too. Resolve the visible plant, visitor and loot first. */
  returningSource(x: number, y: number) {
    return this.targetOffset === 0 && this.screenShift > 1 && this.probe(x - this.screenShift, y) === 'source'
  }
  leave() {
    this.aim = 'empty'
    this.canvas.classList.remove('friendly')
    this.pointer.set(0, 0)
  }
  bonus(show: boolean, side = -1) {
    this.special.visible = show
    if (!show) {
      if (this.aim === 'special') this.aim = 'empty'
      return
    }
    this.planted = 0
    const b = new Builder(4543, 1024)
    const z = this.zone
    if (z === 'forest') shrub(b, 0, 0, 0.81, 5, true)
    else if (z === 'mine') {
      mushroom(b, 0.03, 0, -0.08, 2.65, true)
      mushroom(b, 0.53, 0, 0.21, 1.62, true)
      mushroom(b, -0.39, 0, 0.28, 1.39, true)
    } else if (z === 'river' || z === 'snow') lotus(b, 0, 0.12, 0, 2.29, z === 'river')
    else {
      for (let j = 0; j < 20; j++)
        tuft(
          b,
          b.r.between(-0.45, 0.45),
          0,
          b.r.between(-0.41, 0.4),
          b.r.between(0.19, 0.48),
          b.r.one([0x316c27, 0x598916, 0x8dbd2d]),
        )
      for (let i = 0; i < 4; i++) {
        const a = (i * PI) / 2
        b.box(Math.sin(a) * 0.282, 0.61, Math.cos(a) * 0.282, 0.368, 0.165, 0.374, 0x74c50c, a + 0.76, 0, -0.32)
        b.box(Math.sin(a) * 0.369, 0.69, Math.cos(a) * 0.369, 0.29, 0.092, 0.23, 0xa9d91b, a)
      }
    }
    this.special.geometry.dispose()
    this.special.geometry = b.finish()
    const near = Math.min(z === 'meadow' ? 3.88 : 3.28, (this.width / this.scale) * 0.374)
    const depth = z === 'forest' ? 1.22 : z === 'meadow' ? 0.9 : 0.41
    // Keep the one-hit find and its label clear of the current visitor, especially in portrait mode.
    const next = this.project(side * near, 0.54, depth)
    const friend = this.animal
    if (Math.hypot(next.x - friend.x, next.y - friend.y) < Math.max(68, this.scale * 1.52)) side *= -1
    this.special.position.set(side * near, 0, depth)
  }
  strike(s: Strike, special: boolean, next: number, delay: number, point: ScreenPoint) {
    const z = this.zone
    const base = this.base
    const u = (point.x - base.x) / this.scale,
      w = (base.y - point.y) / this.scale
    // Keep chips on the near face. The ejection point follows the pointer up a trunk or across the ore.
    let origin: P3
    if (special) origin = [this.special.position.x, 0.57, this.special.position.z]
    else if (z === 'river') origin = [0, 0.18, 0.05]
    else if (z === 'meadow') origin = [clamp(u, -2.61, 2.61), 1.25, clamp((0.92 - w) / 0.617, -2.18, 2.24)]
    else {
      const crown = z === 'forest' && w > 2.42
      const x = clamp(
        u,
        crown ? -2.64 : z === 'forest' ? -0.52 : -1.84,
        crown ? 2.64 : z === 'forest' ? 0.52 : 1.84,
      )
      const depth =
        z === 'forest' ? (crown ? 1.99 : 0.72) : Math.max(0.4, 2.141 - 0.31 * x * x - 0.5 * Math.max(0, w - 1.42))
      origin = [x, clamp((w + 0.618 * depth) / 0.785, 0.52, crown ? 6.33 : z === 'forest' ? 2.51 : 3.34), depth]
    }
    this.loot.launch(z, origin, s.drops, delay, special, s.broken || s.shower)
    if (this.motion)
      this.weather.burst(...origin, s.shower ? 3.14 : s.broken ? 2.45 : s.crit ? 1.67 : 1, special, s.crit)
    if ((s.shower || (s.gilded && s.broken)) && this.motion) this.weather.golden(...origin)
    if (z === 'river') this.water.ripple(origin[0], origin[2])
    if (special) {
      this.bonus(false)
      return
    }
    this.punch = s.crit ? 1.3 : 1
    this.wobbleV = (Math.random() > 0.5 ? 1 : -1) * 0.86
    if (s.broken) {
      this.visitor.startled()
      this.incoming = next
      this.collapse = 0
      this.tremor = this.motion ? 0.91 : 0
    } else if (s.crit) this.tremor = this.motion ? 0.65 : 0
  }
  private parcel?: T.Mesh
  private friendPlay = false
  private pausePlant = false
  invitations = false
  outing(on: boolean) {
    this.friendPlay = on
    if (on) {
      this.pausePlant = this.special.visible
      this.special.visible = false
    } else this.special.visible = this.pausePlant
    this.hero.visible = !on || this.zone === 'forest' || this.zone === 'meadow'
    this.light.shadowDirty = true
  }
  private drawPresent(t: number) {
    const show = this.invitations && !this.friendPlay && !this.sightseeing && !this.frameView
    if (this.parcel) this.parcel.visible = show
    if (!show) return
    if (!this.parcel) {
      const b = new Builder(483, 77)
      b.box(0, 0, 0, 0.319, 0.27, 0.304, 0xd03117)
      b.box(0, 0.098, 0, 0.356, 0.083, 0.349, 0xff6532)
      b.box(0, 0, 0, 0.063, 0.295, 0.357, 0xffd24b)
      b.box(0, 0, 0, 0.363, 0.291, 0.063, 0xffcf39)
      for (const i of [-1, 1]) b.box(i * 0.065, 0.171, 0, 0.164, 0.063, 0.077, 0xffd251, 0, 0.452 * i)
      this.parcel = new T.Mesh(b.finish(), this.light.piece)
      this.scene.add(this.parcel)
    }
    const p = this.visitor.position,
      r = this.parcel
    const scale = clamp(54 / this.scale, 0.87, 1.53)
    r.position.set(p.x, p.y + this.visitor.lift + 0.636 * scale + 0.073 * Math.cos(t * 2.445), p.z)
    r.rotation.y = 0.382 + 0.279 * Math.cos(t * 1.643)
    r.scale.setScalar(scale)
    this.weather.dots.add(p.x, r.position.y, p.z + 0.12, 1.3 * scale, 0xffab2a, 0.337)
    this.weather.dots.add(
      p.x + 0.211 * scale,
      r.position.y + 0.16,
      p.z + 0.174,
      0.21 * scale,
      0xfff190,
      0.57 + 0.41 * Math.cos(t * 3.58),
      true,
    )
  }
  private animateSource(dt: number) {
    const t = this.time
    this.punch = Math.max(0, this.punch - dt * 6.71)
    const f = this.motion ? 1 : 0
    const z = this.zone
    const wobbleStep = Math.min(0.034, dt)
    this.wobbleV += (this.wobble * -342 - this.wobbleV * 16.5) * wobbleStep
    this.wobble += this.wobbleV * wobbleStep
    this.tremor = Math.max(0, this.tremor - dt * 5.61)
    const h = this.hero
    this.hover = mix(this.hover, this.aim === 'source' ? 1 : 0, 1 - Math.exp(-dt * 12))
    this.light.hero.uniforms.pulse.value = this.punch * (this.motion ? 0.5 : 0.115) + this.hover * 0.095
    h.rotation.z = (this.wobble + (z === 'forest' ? 0.0023 * Math.sin(t * 1.55) : 0)) * f
    let size = 1
    if (this.collapse >= 0) {
      this.collapse += dt
      const u = this.collapse
      if (u < 0.19) size = this.motion ? Math.max(0.018, 1 - smooth(u / 0.195)) : 1
      else {
        if (this.incoming >= 0) {
          this.source(this.incoming)
          this.incoming = -1
        }
        size = this.motion ? clamp(initialScale((u - 0.189) * 3.76), 0.018, 1.11) : 1
        if (u >= 0.438) {
          this.collapse = -1
          if (!this.light.cached) this.light.shadowDirty = true
        }
      }
    }
    const squish = this.punch * f
    h.scale.set(
      size * (1 + squish * 0.029),
      Math.max(0.003, size * (1 - squish * 0.044)),
      size * (1 + squish * 0.025),
    )
    if (z === 'river') this.water.cast(h, squish, this.still)
    if (this.special.visible) {
      this.planted += dt
      const u = this.motion ? initialScale(this.planted * 1.88) : 1
      this.special.scale.setScalar(u * (this.aim === 'special' ? 1.13 : 1))
      const [x, y, z] = this.special.position.toArray()
      this.weather.dots.add(x, y + 0.48, z + 0.45, 2.8, 0xffcb29, 0.336)
      for (let i = 0; i < 5; i++) {
        const a = t * 1.83 + i * 1.256
        this.weather.dots.add(
          x + 0.89 * Math.cos(a),
          0.412 + 0.49 * Math.sin(i * 3 + t * 2),
          z + 0.59 * Math.sin(a),
          0.303,
          0xffef6a,
          0.92,
          true,
        )
      }
    }
  }
  render(dt: number) {
    this.time += dt
    if (this.sightseeing) {
      this.focusTime += dt
      if (this.celebration && !this.atView && this.focusTime > 0.41 && this.motion) {
        const [x, y, z] = sights[this.zone]
        this.weather.golden(x, y * 0.63, z + 0.748)
        this.atView = true
      }
    }
    const wind = this.motion ? 1 : 0
    this.still += dt * wind
    this.timeOfDay =
      this.zone === 'mine' ? 0 : smooth((0.5 - 0.5 * Math.cos((this.still * TAU) / 297) - 0.41) / 0.59) * 0.91
    this.timeOfDay = timeShift(this.lens, this.timeOfDay)
    if (!this.light.cached)
      this.parallax.lerp(this.motion ? this.pointer : new T.Vector2(), 1 - Math.exp(-dt * 3.2))
    this.screenShift = mix(this.screenShift, this.targetOffset, this.motion ? 1 - Math.exp(-dt * 11) : 1)
    this.updateCamera()
    // The fields precede Stillwater. On an advanced save we can also warm the
    // river programs in another region once the current scene is on screen.
    if (this.time > 1 && (this.zone === 'meadow' || this.stage.restored))
      this.water.prepare(this.light, this.camera)
    this.water.tick(this.still, dt, lenses.indexOf(this.lens))
    this.visitor.update(this.still, dt, this.motion, this.sightseeing ? 18 : this.width / this.scale)
    this.weather.update(dt, wind, this.time, this.gl.getPixelRatio() * this.scale * this.camera.zoom)
    this.festival.update(
      this.weather.dots,
      this.still,
      this.zone === 'mine' || lenses.indexOf(this.lens) >= 3 ? 1 : this.timeOfDay,
    )
    const t = this.still
    this.drawPresent(t)
    if (this.gilded && !this.sightseeing && !this.friendPlay && this.incoming === -1) {
      // A halo follows the actual source, including the fishing float.
      const z = this.zone
      const r = z === 'forest' ? 3.76 : z === 'meadow' ? 2.86 : z === 'river' ? 1.49 : 2.27
      const height = z === 'forest' ? 6.85 : z === 'meadow' ? 2.01 : z === 'river' ? 1.09 : 3.52
      for (let i = 0; i < 42; i++) {
        const f = (t * 0.21 + i * 0.61803) % 1
        const a = i * 13.982 + t * 0.46
        const falloff = Math.sin(f * PI)
        const radius = r * ((z === 'forest' ? 0.28 + 0.71 * smooth(f * 2.35) : 0.84) + 0.17 * Math.sin(a * 7))
        const x = radius * Math.cos(a),
          y = 0.26 + height * f,
          d = radius * Math.sin(a)
        const shine = 0.54 + 0.45 * Math.sin(i * 2.89 + t * 3.1)
        this.weather.dots.add(
          x,
          y,
          d,
          (0.2 + shine * 0.31) * falloff,
          i % 4 ? 0xffef79 : 0xfffbed,
          0.56 + shine * 0.42,
          true,
        )
        if (i % 5 === 0) this.weather.dots.add(x, y, d, 1.14, 0xffbb27, 0.19 * falloff)
      }
    }
    if (this.zone === 'river') {
      this.hero.position.y =
        0.045 * Math.sin(t * 3.1) - (this.motion ? this.punch * 0.314 : 0) - this.depletion * 0.068
      this.hero.rotation.y = 0.36 * Math.sin(t * 1.8)
      for (let i = 0; i < 129; i++) {
        const q = (t * (0.82 + 0.151 * (i % 4)) + i * 1.151) % 1
        const x = 2.447 + Math.sin(397 * i + 3.341) * 2.302
        const y = 0.066 + 4 * q * (1 - q) * (0.224 + 0.177 * Math.cos(21 * i))
        const z = -5.316 + q * 0.635 + Math.cos(i * 13) * 0.167 + 0.162 * Math.sin(x * 2.7)
        this.weather.dots.add(x, y, z, 0.101, 0xd4f2ff, 0.79)
        if (i % 4 === 0) this.weather.dots.add(x, y * 0.74, z - 0.14, 0.78, 0xbcebed, 0.17)
      }
    }
    if (this.zone === 'snow') {
      for (let i = 0; i < 17; i++) {
        const a = i * 3.411 + t * 0.631
        this.weather.dots.add(
          Math.sin(a) * 1.936,
          1.874 + Math.cos(i * 13.2 + t) * 1.451,
          Math.cos(a) * 1.91,
          0.336,
          0xe3fbff,
          0.526 + 0.47 * Math.sin(i + t * 2.39),
          true,
        )
      }
      if (this.stage.restored) {
        this.weather.dots.add(5.384, 4.687, -0.761, 5.08, 0xffd469, 0.65)
        for (let i = 0; i < 61; i++) {
          const r = i * 0.131,
            a = t * 0.912
          this.weather.dots.add(
            5.386 + Math.cos(a) * r,
            4.514 + 0.094 * r,
            -1.388 + Math.sin(a) * r,
            1.19 + r * 0.314,
            0xffcf67,
            0.084 * (1 - i / 61),
          )
        }
      }
    }
    for (const { a, m } of this.actors) {
      if (a.kind === 'boat') {
        m.position.y = a.p[1] + 0.067 * Math.sin(t * 1.92)
        m.rotation.z = 0.045 * Math.sin(t * 1.49)
      }
      if (a.kind === 'fish') {
        const z = a.p[2] + 0.814 * Math.sin(t * 0.619 + a.phase),
          u = t * 0.369 + a.phase
        m.position.set(
          a.p[0] + Math.sin(u) * 2.65 - z * 0.39,
          a.p[1] - 0.157 + Math.sin(t * 1.67 + a.phase) * 0.023,
          z,
        )
        m.rotation.y =
          Math.atan2(-0.525 * Math.cos(t * 0.619 + a.phase), Math.cos(u)) + 0.143 * Math.cos(t * 6 + a.phase)
      }
      if (a.kind === 'float') {
        const u = t * 0.606 + a.p[0],
          r = 1.633 + Math.sin(t + 0.5 * a.phase) * 0.267 + 0.398 * this.punch * wind - 0.712 * this.depletion
        m.position.set(
          Math.sin(u) * r,
          -0.31 + Math.sin(t * 1.57 + a.phase) * 0.034 + 0.093 * this.depletion,
          Math.cos(u) * r,
        )
        m.rotation.y = u + 0.137 * Math.sin(t * 7 + a.phase)
        m.rotation.z = 0.137 * Math.cos(t * 2 + a.phase)
      }
      if (a.kind === 'sails') m.rotation.z = 0.598 - (this.stage.restored ? this.still * 0.44 : 0)
      if (a.kind === 'lift' && this.stage.restored)
        m.position.y = a.p[1] + (1 - Math.cos(this.still * 0.69)) * 0.802
    }
    this.animateSource(dt)
    this.loot.update(dt, this.bag)
    this.skyFx.draw(this.lens, this.still, this.weather.dots, this.zone === 'mine')
    this.weather.dots.end()
    this.flash = Math.max(0, this.flash - dt * 0.42)
    this.light.draw(this.scene, this.camera, this.still, wind, this.flash, this.timeOfDay)
  }
}
