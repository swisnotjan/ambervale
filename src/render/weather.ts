import * as T from 'three'
import { type Zone } from '../sim/contract'
import { Builder, LIGHT } from './model'
import { Dice, PI, clamp } from './math'
import type { Glow, Lighting } from './light'
const palette: Record<Zone, number[]> = {
  forest: [0xf2bc60, 0xe29d4c, 0x844c26, 0xcd7d36, 0xffdb94, 0x9a5c2a],
  mine: [0x918a7f, 0x6a6561, 0xaaa79d, 0xc78a58, 0xffd686],
  meadow: [0xfec538, 0xce7d21, 0xffed92, 0xffcd3f],
  river: [0x54d7da, 0xa5ecf1, 0xbce7ff, 0xe6fcff],
  snow: [0x90dcef, 0xecdfff, 0xc1b2f3, 0xf4ffff],
}
const leaf = [0xc0c336, 0x87b02f, 0xe2bb29, 0xeff563]
const rgb = (n: number) => new T.Color().setRGB((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
export type ScreenPoint = { x: number; y: number }
type Chip = {
  p: T.Vector3
  v: T.Vector3
  spin: number
  life: number
  left: number
  sz: number
  kind: number
  color: number
}
const glowMaterial = () => {
  return new T.ShaderMaterial({
    vertexShader: `
      attribute float size; attribute vec4 c;
      varying vec4 vColor;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z-=.006;
        gl_PointSize=max(.1,size);
        vColor=c;
      }`,
    fragmentShader: `
      varying vec4 vColor;
      void main(){
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float r=length(uv);
        float glimmer=max(0.,1.-r);
        float crosshair=pow(max(0.,1.-min(uv.x,uv.y)*11.),3.)*glimmer;
        float a=vColor.a;
        float strength=glimmer*glimmer*(a>1.?.43:.87)+pow(glimmer,8.)+
          (a>1.?crosshair:0.);
        gl_FragColor=vec4(vColor.rgb,strength*(a>1.?a-1.:a));
      }`,
    blending: T.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  })
}
export class Glimmers {
  private p = new Float32Array(512 * 3)
  private c = new Float32Array(512 * 4)
  private s = new Float32Array(512)
  private g = new T.BufferGeometry()
  private pointCloud = new T.Points(this.g, glowMaterial())
  private cursor = 0
  private scale = 1
  constructor(scene: T.Scene) {
    this.g.setAttribute('position', new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage))
    this.g.setAttribute('c', new T.BufferAttribute(this.c, 4).setUsage(T.DynamicDrawUsage))
    this.g.setAttribute('size', new T.BufferAttribute(this.s, 1).setUsage(T.DynamicDrawUsage))
    this.pointCloud.frustumCulled = false
    this.pointCloud.renderOrder = 12
    scene.add(this.pointCloud)
  }
  dispose() {
    this.pointCloud.removeFromParent()
    this.pointCloud.material.dispose()
    this.g.dispose()
  }
  begin(px: number) {
    this.scale = px
    this.cursor = 0
  }
  add(x: number, y: number, z: number, size: number, color: number, opacity: number, star = false) {
    if (opacity < 0.003 || this.cursor >= 512) return
    const n = this.cursor++
    this.p[n * 3] = x
    this.p[n * 3 + 1] = y
    this.p[n * 3 + 2] = z
    this.s[n] = size * this.scale
    this.c[n * 4] = (color >> 16) / 255
    this.c[n * 4 + 1] = ((color >> 8) & 255) / 255
    this.c[n * 4 + 2] = (color & 255) / 255
    this.c[n * 4 + 3] = Math.min(1, opacity) + Number(star)
  }
  end() {
    for (const a of Object.values(this.g.attributes)) a.needsUpdate = true
    this.g.setDrawRange(0, this.cursor)
  }
}
export class Weather {
  dots: Glimmers
  private chips = new T.InstancedMesh(
    new T.BoxGeometry(1, 1, 1),
    new T.ShaderMaterial({
      vertexShader: `varying vec3 col;
      void main(){
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        col=instanceColor*(.78+dot(n,vec3(-.2,.26,.07)));
        gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
      }`,
      fragmentShader: `varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`,
    }),
    476,
  )
  private insects: T.Mesh[] = []
  private parts: Chip[] = []
  private dummy = new T.Object3D()
  private rnd = new Dice(94022)
  private specks = Array.from({ length: 170 }, () => [
    this.rnd.between(-12, 12),
    this.rnd.between(0.06, 6),
    this.rnd.between(-12, 7),
    this.rnd.between(0.5, 1.2),
    this.rnd.angle(),
  ])
  private zone: Zone = 'forest'
  private lamps: Glow[] = []
  private windTime = 0
  private variant = 0
  constructor(
    private scene: T.Scene,
    light: Lighting,
  ) {
    this.dots = new Glimmers(scene)
    this.chips.setColorAt(0, new T.Color(0xffffff))
    this.chips.count = 0
    this.chips.frustumCulled = false
    this.chips.instanceMatrix.setUsage(T.DynamicDrawUsage)
    this.scene.add(this.chips)
    for (const color of [0xffac20, 0xfff0a2, 0x6dcdf6, 0xff8024, 0xffe6bc]) {
      const b = new Builder(3, 256)
      for (const sign of [-1, 1]) {
        b.box(sign * 0.082, 0.026, 0, 0.136, 0.022, 0.123, 0x4c362b, 0, sign * 0.55, 0, 192)
        b.box(sign * 0.074, 0.034, 0, 0.109, 0.024, 0.094, color, 0, sign * 0.55, 0, 200)
        b.box(sign * 0.052, 0.018, 0.092, 0.073, 0.023, 0.081, color, 0, sign * 0.36, 0, 202)
        b.box(sign * 0.115, 0.068, -0.063, 0.045, 0.018, 0.043, 0xffffcd, 0, 0, 0, LIGHT)
      }
      b.box(0, 0, 0.04, 0.027, 0.039, 0.159, 0x482623)
      const mesh = new T.Mesh(b.finish(), light.fx)
      this.scene.add(mesh)
      this.insects.push(mesh)
    }
  }
  set(zone: Zone, lamps: Glow[]) {
    this.zone = zone
    this.lamps = lamps
    this.parts.length = 0
  }
  tint(variant: number) {
    this.variant = variant
  }
  burst(x: number, y: number, z: number, power: number, bonus = false, crit = false) {
    const r = this.rnd
    for (let i = 0; i < Math.floor(power * 15); i++) {
      const a = r.angle(),
        speed = r.between(1.09, 4.81),
        life = r.between(0.39, 0.91)
      const c = r.one(bonus ? leaf : palette[this.zone])
      this.parts.push({
        p: new T.Vector3(x, y, z),
        v: new T.Vector3(Math.sin(a) * speed, r.between(1.1, 4.7), Math.cos(a) * speed),
        spin: r.between(-12, 12),
        sz: r.between(0.033, 0.098),
        life,
        left: life,
        kind: i % 4 === 0 || (crit && i % 3 === 0) ? 2 : 0,
        color: c,
      })
    }
    if (this.zone === 'forest' && !bonus) {
      for (let i = 0; i < 7 * power; i++) {
        const a = r.angle(),
          dist = r.between(0.9, 2.4),
          life = r.between(1.29, 3.55)
        this.parts.push({
          p: new T.Vector3(Math.sin(a) * dist, r.between(3.43, 5.75), Math.cos(a) * dist),
          v: new T.Vector3(0.2 * Math.sin(a), r.between(-1.85, -0.92), r.between(-0.29, 0.43)),
          spin: r.between(4, 10),
          life,
          left: life,
          kind: 1,
          sz: r.between(0.074, 0.141),
          color: this.leafColor(),
        })
      }
    }
    if (this.parts.length > 245) this.parts.splice(0, this.parts.length - 245)
  }
  golden(x: number, y: number, z: number) {
    const r = this.rnd
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * PI * 2,
        speed = r.between(2.41, 6.54),
        life = r.between(0.51, 1.21)
      this.parts.push({
        p: new T.Vector3(x, y, z),
        v: new T.Vector3(Math.cos(a) * speed, r.between(2.8, 6.28), Math.sin(a) * speed),
        spin: 0,
        sz: r.between(0.15, 0.43),
        life,
        left: life,
        kind: 2,
        color: r.one([0xffae1b, 0xffd132, 0xffed94, 0xfff0a3]),
      })
    }
    if (this.parts.length > 245) this.parts.splice(0, this.parts.length - 245)
  }
  private leafColor() {
    return this.variant === 0
      ? this.rnd.one(leaf)
      : this.rnd.one([0xffc42f, 0xff891b, this.variant === 2 ? 0xb42712 : 0xffdd3e])
  }
  update(dt: number, wind: number, t: number, px: number) {
    this.windTime += dt * wind
    const wt = this.windTime,
      d = this.dummy,
      zid = this.zone
    const glints = this.dots
    glints.begin(px)
    let count = 0
    for (const l of this.lamps) {
      const [x, y, z] = l.p,
        a =
          (0.88 + 0.055 * Math.sin(t * 7 + x) + 0.054 * Math.sin(t * 5 + z)) *
          (this.zone === 'mine' ? 0.71 : this.zone === 'snow' ? 0.62 : 0.395)
      glints.add(x, y + 0.21, z + 0.28, 2.24, l.color ?? 0xffb629, a * 0.37)
      glints.add(x, y + 0.21, z + 0.28, 0.88, 0xffb533, a * 0.72)
    }
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const v = this.parts[i],
        p = v.p
      v.left -= dt
      if (v.left <= 0) {
        this.parts[i] = this.parts[this.parts.length - 1]
        this.parts.pop()
        continue
      }
      const h = clamp(v.left * 3.1)
      p.addScaledVector(v.v, dt)
      if (v.kind === 1) {
        p.x += Math.cos(v.spin * t) * dt * 0.76
        p.z += Math.sin(t * 3 + p.x) * dt * 0.61
      } else v.v.y -= 12.5 * dt
      if (p.y < 0.058) {
        p.y = 0.058
        v.v.multiplyScalar(0.52)
        v.v.y = Math.abs(v.v.y) * 0.71
        v.left = Math.min(v.left, 0.42)
      }
      if (v.kind === 2) {
        glints.add(p.x, p.y, p.z, 0.41, v.color, h, true)
      } else {
        d.position.copy(p)
        d.rotation.set(v.spin * v.left, t * 3.8, v.spin * v.left * 0.7)
        d.scale.set(v.sz * h, v.sz * h * (v.kind === 0 ? 0.8 : 0.28), v.sz * h * (v.kind === 0 ? 1.88 : 1.26))
        d.updateMatrix()
        this.chips.setMatrixAt(count, d.matrix)
        this.chips.setColorAt(count++, rgb(v.color))
      }
    }
    for (let i = 0; i < this.specks.length; i++) {
      const [x, y, z, f, phase] = this.specks[i]
      const a = wt * 0.51 * f + phase
      if (zid === 'snow') {
        const h = 8 - ((wt * 0.84 * f + y * 1.74) % 8)
        d.position.set(x + Math.sin(a + y), h, z + Math.cos(a + x))
        d.rotation.set(a, 2 * phase, a * 1.6)
        d.scale.setScalar((0.024 + f * 0.02) * Math.min(h, 1))
        d.updateMatrix()
        this.chips.setMatrixAt(count, d.matrix)
        this.chips.setColorAt(count++, rgb(0xfffdff))
        if (i % 6 === 0) glints.add(d.position.x, h, d.position.z, 0.32, 0xc9eaff, 0.32)
      } else {
        const h = y * 0.86 + 0.36 * Math.sin(a * 1.36),
          u = x + Math.sin(a) * 0.67,
          w = z + 0.53 * Math.cos(a * 1.41)
        if (zid === 'forest' && i < 21) {
          const fall = (phase + wt * 0.146 * f) % 1
          d.position.set(u + Math.cos(wt * 1.94 + z) * 0.42, 5.65 * (1 - fall), w)
          d.rotation.set(a * 2.7, a, a * 4.9)
          d.scale.set(0.107, 0.037, 0.089).multiplyScalar(Math.sin(PI * fall))
          d.updateMatrix()
          this.chips.setMatrixAt(count, d.matrix)
          this.chips.setColorAt(count++, rgb(leaf[i % 4]))
        } else if (zid !== 'mine' || i % 2 === 0) {
          const q = 0.43 + 0.42 * Math.cos(wt * 1.69 * f + phase)
          const col = zid === 'mine' ? 0xffd586 : i % 3 === 0 ? 0xffe145 : 0xfff0af
          glints.add(u, h, w, (i % 7 === 0 ? 0.224 : 0.095) * f, col, q)
          if (i % 9 === 1) glints.add(u, h, w, 0.46, col, q * 0.21)
        }
      }
    }
    this.chips.count = count
    this.chips.instanceMatrix.needsUpdate = true
    if (this.chips.instanceColor) this.chips.instanceColor.needsUpdate = true
    this.insects.forEach((m, i) => {
      m.visible = zid !== 'snow' && zid !== 'mine'
      if (!m.visible) return
      const a = wt * (0.46 + 0.085 * i) + i * 4.47
      const bx = (i % 2 ? 1 : -1) * (3.51 + Math.sin(a) * 1.31 + i * 0.39)
      const bz = -1.63 + Math.cos(0.73 * a) * 3.11 + Math.sin(a * 1.56)
      m.position.set(bx, 1.19 + Math.cos(a + 1) * 0.86 + 0.15 * Math.sin(a * 5), bz)
      m.rotation.set(0.52 + Math.sin(a * 0.5) * 0.24, a * 0.78, Math.sin(a * 2.2) * 0.34)
      m.scale.set(0.58 + Math.sin(wt * 18.7 + i) * 0.44, 1, 0.91)
    })
  }
}
