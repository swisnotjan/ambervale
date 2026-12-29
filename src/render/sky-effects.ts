import * as T from 'three'
import { Builder } from './model'
import { PI, clamp } from './math'
import type { Lens } from '../sim/contract'
import type { Glimmers } from './weather'

// These are small, opaque 3D models. A separate instanced pass keeps fine
// details legible against the sky and leaves terrain shadows undisturbed.
function cluster(kind: 'blossom' | 'sunset' | 'lanterns') {
  const b = new Builder(17, 256)
  if (kind === 'lanterns') {
    // A hollow, paneled paper lantern with bamboo ribs and a suspended wick.
    const corners = [-1, 1]
    for (const i of corners) {
      b.box(i * 0.158, 0.014, 0, 0.023, 0.404, 0.304, 0xff9a22)
      b.box(0, 0.014, i * 0.158, 0.303, 0.404, 0.024, 0xffb629)
      b.box(i * 0.173, 0.024, 0, 0.018, 0.247, 0.251, 0xffdd66)
      b.box(0, 0.024, i * 0.173, 0.251, 0.247, 0.018, 0xffd96f)
      b.box(i * 0.142, -0.151, 0, 0.066, 0.081, 0.271, 0xff7528)
      b.box(0, -0.151, i * 0.142, 0.271, 0.081, 0.068, 0xff7123)
      b.box(0, i * 0.213, 0, 0.336, 0.032, 0.336, i === 1 ? 0xc74822 : 0x9b3422)
      b.box(0, i * 0.192, 0, 0.35, 0.017, 0.35, 0xff7121)
      for (const j of corners) b.box(i * 0.146, 0.011, j * 0.146, 0.019, 0.416, 0.019, 0xea5913)
    }
    b.box(0, 0.232, 0, 0.268, 0.009, 0.268, 0xffe083)
    b.box(0, -0.24, 0, 0.177, 0.024, 0.177, 0xf5a123)
    b.box(0, -0.266, 0, 0.093, 0.069, 0.093, 0xffed96)
    b.box(0, -0.326, 0, 0.027, 0.063, 0.028, 0xdd4f21)
  } else {
    const pink = kind === 'blossom'
    b.box(0, 0.012, 0, 0.074, 0.009, 0.127, pink ? 0xffaebf : 0xff9b23)
    b.box(0.013, 0.014, 0.026, 0.097, 0.012, 0.046, pink ? 0xffe8dd : 0xffcf52)
    b.box(-0.032, 0.024, -0.027, 0.049, 0.008, 0.077, pink ? 0xff92ae : 0xe75618, 0.12, -0.38)
    b.box(0.031, 0.029, -0.021, 0.051, 0.01, 0.063, pink ? 0xffd7df : 0xffab22, -0.12, 0.46)
  }
  const geo = b.finish()
  const mat = new T.ShaderMaterial({
    vertexShader: `
      attribute vec4 paint;
      varying vec3 vTint;
      void main(){
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        vTint=paint.rgb*(.945+.086*n.y-.08*n.x);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec3 vTint;
      void main(){gl_FragColor=vec4(vTint,1.);}
    `,
  })
  const mesh = new T.InstancedMesh(geo, mat, 128)
  mesh.frustumCulled = false
  mesh.count = 0
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  return mesh
}
function fract(n: number) {
  return n - Math.floor(n)
}

export class SkyEffects {
  private objects?: ReturnType<typeof cluster>
  private shape: Lens = 'day'
  private readonly item = new T.Object3D()
  constructor(
    private scene: T.Scene,
    private atSea = false,
  ) {}
  dispose() {
    const m = this.objects
    if (!m) return
    m.removeFromParent()
    m.dispose()
    m.geometry.dispose()
    m.material.dispose()
    this.objects = undefined
  }
  draw(lens: Lens, t: number, dots: Glimmers, mine = false) {
    if (this.shape !== lens) {
      this.dispose()
      this.shape = lens
      if (lens === 'blossom' || lens === 'lanterns' || lens === 'sunset') {
        this.objects = cluster(lens)
        this.scene.add(this.objects)
      }
    }
    if (lens === 'day') return
    const sea = this.atSea
    const m = this.objects
    if (m) {
      const lantern = lens === 'lanterns'
      const amount = lantern ? (sea ? 25 : 12) : lens === 'blossom' ? (sea ? 110 : 74) : sea ? 49 : 30
      const d = this.item
      m.count = amount
      for (let i = 0; i < amount; i++) {
        const a = i * 2.39996,
          offset = fract(i * 0.618033 + 0.237)
        const drift = t * (0.513 + 0.063 * (i % 9)) + i * 3.13
        const part = fract(offset + t * (lantern ? 0.049 + 0.0016 * (i % 7) : 0.097 + 0.009 * (i % 6)))
        const size = (0.78 + (i % 6) * 0.097) * Math.min(1, part * 8, (1 - part) * 7)
        if (lantern) {
          // Keep the playable center clear. Boats can pass below the island lights.
          const radius = 7.65 + 2.99 * fract(i * 0.49923) + 0.66 * Math.sin(drift * 0.39)
          const u = a + t * 0.017
          const x = sea
            ? radius * Math.sin(u)
            : (i % 2 === 0 ? 1 : -1) * (2.68 + 3.095 * fract(i * 0.362) + Math.sin(drift * 0.433) * 0.43)
          const z = sea
            ? radius * Math.cos(u) * 0.873
            : -4.8 + 9.58 * fract(i * 0.7896) + 0.404 * Math.cos(drift * 0.382)
          const y = (sea ? 0.268 : 0.469) + (sea ? 7.4 : 7.18) * part + 0.129 * Math.cos(drift)
          d.position.set(x, y, z)
          d.rotation.set(
            0.103 * Math.sin(drift),
            u + 0.215 * Math.cos(drift * 0.443),
            0.105 * Math.cos(drift * 0.6),
          )
          d.scale.setScalar(size * (sea ? 1.19 : 0.846))
          dots.add(x, y + 0.094, z + 0.148, 1.75 * size, 0xff7026, 0.445)
          dots.add(x, y - 0.17, z + 0.21, 0.613 * size, 0xffc122, 0.564)
          if (sea && y < 2.8) dots.add(x, 0.055, z, 1.35 * size, 0xff9531, 0.321 * clamp(1 - y / 2.8))
        } else {
          const width = sea ? 10.7 : 8.7
          const x = width * Math.sin(a) + 0.862 * Math.cos(drift * 0.864) + 1.4 * (part - 0.5)
          const z = (sea ? 8 : 6.095) * Math.cos(i * 1.019) + 0.632 * Math.sin(drift * 0.95)
          d.position.set(x, (sea ? 7.56 : 6.573) * (1 - part) + 0.142 * Math.sin(drift * 0.831), z)
          d.rotation.set(drift * 2.09, a + 0.785 * drift, drift * 1.367)
          d.scale.setScalar(size * (sea ? 1.7 : 1.04) * (mine ? 0.56 : 1))
        }
        d.updateMatrix()
        m.setMatrixAt(i, d.matrix)
      }
      m.instanceMatrix.needsUpdate = true
    }
    if (lens === 'blossom') return
    const polar = lens === 'aurora'
    const fireflies = lens === 'moon'
    const count = polar ? 66 : fireflies ? 47 : 23
    for (let i = 0; i < count; i++) {
      const a = i * 1.94 + t * (0.21 + 0.037 * (i % 7))
      const q = fract(i * 0.2161 + t * (0.043 + 0.012 * (i % 3)))
      const c = polar
        ? [0x5dffc6, 0xaed8ff, 0xd990ff][i % 3]
        : fireflies
          ? i % 3
            ? 0xffed83
            : 0x97ffed
          : 0xffc632
      const x = Math.sin(8.43 * i) * (sea ? 8.5 : 7.5) + Math.cos(a) * 0.789
      const z = Math.cos(5.96 * i) * (sea ? 9.5 : 5.7) + Math.sin(a * 1.161) * 0.623
      const amp = (0.55 + 0.45 * Math.sin(i + 3.32 * a)) * Math.sin(PI * q)
      const y = fireflies
        ? 0.86 + 1.086 * fract(i * 3.614) + 0.583 * Math.cos(a * 1.459)
        : 0.145 + (sea ? 6.7 : 4.7) * q
      dots.add(x, y, z, polar ? 0.185 : 0.127, c, amp * 1.21, polar)
      dots.add(x, y, z, 0.54, c, 0.38 * amp)
    }
    if (lens === 'lanterns' && sea) {
      // A soft bloom over open water. The hot sparks slow and fall as they cool.
      const k = Math.floor(t / 5.835)
      const a = 2.4 * k + 0.893
      const x = Math.sin(a) * 8.86,
        z = Math.cos(a) * 8.91
      const p = fract(t / 5.835) * 3.1
      if (p > 1) return
      const fade = Math.sin(PI * p)
      const col = [0xffae51, 0xff80a1, 0x71ffe4, 0xffdf55][k % 4]
      for (let i = 0; i < 59; i++) {
        const n = ((i + 0.5) / 59) * 2 - 1
        const radius = Math.sqrt(1 - n * n) * (1 - (1 - p) ** 3) * 1.76
        const a = i * 2.39996
        dots.add(
          x + Math.cos(a) * radius,
          3.8 + 1.98 * n * p - 1.42 * p * p,
          z + Math.sin(a) * radius,
          0.184,
          i % 6 ? col : 0xfffbdb,
          fade,
          true,
        )
      }
    }
  }
}
