import * as T from 'three'
import { zones, type Zone } from '../sim/contract'
import { blend, clamp, fbm, noise, PI, smooth, type P2 } from './math'
import { type Builder, LEAF } from './model'
import { daisy, flowers, pine, tuft } from './nature'
import { type Stage } from './set'
import { fence, lampPost } from './timber'
import { reflection } from './sky'

/** Poses for the five plots on the headland. A local +Z always points out the front door. */
export const plots: Record<Zone, { x: number; y: number; z: number; yaw: number; paint: number }> = {
  forest: { x: -6.26, y: 0.65, z: 1.55, yaw: 0.61, paint: 0xc43e28 },
  mine: { x: -4.98, y: 1.13, z: -4.13, yaw: 0.38, paint: 0x545e76 },
  meadow: { x: 6.14, y: 0.65, z: -0.05, yaw: -0.46, paint: 0x50854b },
  river: { x: 1.34, y: 0.48, z: 4.83, yaw: -0.06, paint: 0x317f9e },
  snow: { x: 1.5, y: 1.85, z: -5.22, yaw: 0.15, paint: 0x2698b2 },
}
const landBase = 0.65
const headlands = [
  [-0.12, -0.1, 9.43, 5.85],
  [-3.73, -3.69, 5.36, 3.8],
  [1.68, -4.58, 4.14, 3.88],
  [5.66, -0.28, 4.03, 4.29],
  [-6.3, 1.53, 3.56, 3.53],
  [-4.36, 3.72, 2.44, 2.31],
  [-1.34, 4.05, 3.98, 1.44],
  [4.32, 3.41, 2.15, 1.44],
]
/** One continuous heightfield also supplies the shoal depths to the wave shader. */
function edge(x: number, z: number) {
  let d = 99
  for (const [a, b, w, h] of headlands) {
    d = Math.min(d, (Math.sqrt(((x - a) / w) ** 2 + ((z - b) / h) ** 2) - 1) * Math.min(w, h))
  }
  d = Math.max(d, Math.min(z - 4.32, 2.52 - Math.abs(x - 1.42)))
  return d + (fbm(x * 0.57, z * 0.57, 301) - 0.5) * 1.12 + (noise(x * 3.2, z * 3.2, 992) - 0.5) * 0.24
}
function altitude(x: number, z: number) {
  // The rocky northern half falls in terraces down to the sea.
  const rock = fbm(x * 1.52, z * 1.52) - 0.5
  const balcony = (q: Zone) => {
    const a = plots[q]
    return smooth((3.67 - Math.hypot(x - a.x, z - a.z) + rock * 0.39) / 1.61)
  }
  return landBase + Math.round(Math.max(0.48 * balcony('mine'), 1.2 * balcony('snow')) / 0.12) * 0.12
}
const trails: P2[][] = [
  [
    [-0.74, 1.73],
    [-2.56, 2.22],
    [-4.59, 2.84],
    [-5.65, 2.3],
  ],
  [
    [-2.52, 2.27],
    [-3.3, 1.05],
    [-3.19, -1.34],
    [-4.48, -3.26],
  ],
  [
    [-3.19, -1.31],
    [-1.85, -1.99],
    [0.97, -2.14],
    [1.57, -4.62],
  ],
  [
    [1.03, -2.14],
    [2.99, -1.67],
    [3.72, 0.46],
    [4.81, 1.14],
    [6.06, 0.4],
  ],
  [
    [4.83, 1.16],
    [3.76, 2.26],
    [1.32, 2.95],
    [1.38, 4.47],
  ],
  [
    [1.31, 2.98],
    [0.48, 2.39],
    [-0.72, 1.73],
  ],
]
function pathDistance(x: number, z: number) {
  let d = Math.hypot(x + 0.73, z - 0.03) - 1.51
  for (const trail of trails) {
    for (let i = 1; i < trail.length; i++) {
      const [x0, z0] = trail[i - 1]
      const dx = trail[i][0] - x0,
        dz = trail[i][1] - z0
      const t = clamp(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz))
      d = Math.min(d, Math.hypot(x - x0 - dx * t, z - z0 - dz * t))
    }
  }
  return d
}
function site(x: number, z: number) {
  let d = 100
  for (const k of zones) {
    const a = plots[k]
    const c = Math.cos(a.yaw),
      s = Math.sin(a.yaw)
    const u = (x - a.x) * c - (z - a.z) * s,
      v = (x - a.x) * s + (z - a.z) * c
    d = Math.min(d, Math.max(Math.abs(u) - 2.11, Math.abs(v) - 1.64))
  }
  return d
}
export function deciduous(b: Builder, x: number, z: number, y: number, h: number, fruit = false) {
  const r = b.r
  b.at(
    x,
    y,
    z,
    r.angle(),
    () => {
      b.box(0, 0.27, 0, 0.097, 0.56, 0.11, 0x76513a)
      b.box(0, 0.084, 0, 0.149, 0.16, 0.152, 0x65402b)
      const base = fruit ? 0x759627 : r.one([0x608730, 0x679332, 0x3e8448, 0x9cad34, 0x678739])
      for (let i = 0; i < 5; i++) {
        const a = (i * PI) / 2 - 0.4,
          t = i === 4 ? 0 : 0.154
        const x = Math.cos(a) * t,
          z = Math.sin(a) * t
        const py = (i === 4 ? 0.82 : 0.616) + r.between(-0.06, 0.07)
        b.box(x, py, z, 0.326, 0.37, 0.31, r.shade(base), a, 0, 0, LEAF * 0.55)
        for (let j = 0; j < 20; j++) {
          const side = j * 2.39,
            dy = r.between(-0.19, 0.19)
          const sr = 0.177 - Math.abs(dy) * 0.38
          const w = r.between(0.069, 0.144)
          const cx = x + sr * Math.sin(side),
            cz = z + sr * Math.cos(side)
          b.box(
            cx,
            py + dy,
            cz,
            w,
            0.88 * w,
            w,
            r.shade(base, 0.827 + dy * 0.68, 1.32 + dy * 0.47),
            a,
            0,
            0,
            LEAF * 0.61,
          )
          if (fruit && r.chance(0.12))
            b.box(cx * 1.16, py + dy - 0.037, cz * 1.16, 0.061, 0.061, 0.062, 0xf43b21, a, 0, 0, LEAF * 0.61)
        }
      }
    },
    h,
  )
}
const rockColors = [0x8c8074, 0x827669, 0xb3a38a, 0xb8aa98, 0x6a726b]
function crag(s: Stage, x: number, y: number, z: number, size: number) {
  const b = s.b,
    r = b.r,
    a = r.angle(),
    color = r.one(rockColors)
  for (let i = 0; i < 9; i++) {
    const t = i * 2.4,
      dd = i ? size * r.between(0.15, 0.55) : 0
    const l = size * (i ? r.between(0.19, 0.62) : 0.79)
    const q = l * r.between(0.6, 1.16)
    b.box(
      x + dd * Math.cos(t),
      y + q * 0.196,
      z + dd * Math.sin(t),
      l,
      q,
      l * 0.92,
      r.shade(color),
      a + t * 0.064,
      r.between(-0.24, 0.21),
      r.between(-0.25, 0.25),
    )
  }
  s.ao.stamp(x, z, size * 0.88, 0.48)
}
export function headland(s: Stage) {
  const b = s.b,
    r = b.r,
    cell = 0.177
  for (let i = -62; i <= 62; i++)
    for (let j = -54; j <= 39; j++) {
      const x = i * cell,
        z = j * cell,
        d = edge(x, z)
      if (d > 0.231) continue
      const rim = smooth((d + 0.94) / 1.5)
      let y = altitude(x, z)
      // Keep the entire footprint of every plot level.
      const empty = site(x, z)
      const q = fbm(x * 0.77, z * 0.77, 105)
      const north = smooth((-z - 0.52) / 4)
      const rock = north > 0.6 || q < 0.37
      if (d > -0.835 && (empty > -0.076 || (z > 3.64 && x > -0.82 && x < 3.72))) {
        y -= Math.round(Math.max(0, rim - 0.036) * (rock ? 5.42 : 6.2)) * 0.126
        if (rock) y += Math.round((q - 0.38) * 2) * 0.12
      }
      const quarry = d > -0.41 && rock,
        shore = d > -0.43 && empty > -0.13
      const foot = pathDistance(x, z)
      const track = foot + (r.value() - 0.5) * 0.163 + (q - 0.5) * 0.31 < 0.42 || empty < -0.43
      const prairie = blend(0x739139, 0xe2d64d, q)
      const sand = blend(0xce9852, 0xf9df9c, q)
      const color = shore ? (quarry ? blend(0x887968, 0xc0ad8e, q) : 0xffe6a3) : track ? sand : prairie
      const dark = shore ? (quarry ? 0x7d6956 : 0xd9ac68) : y > 1.01 ? 0x706559 : 0xae783b
      b.box(x, (y - 0.41) / 2, z, cell, y + 0.327, cell, r.shade(dark, 0.84, 1.15))
      b.box(x, y - 0.05, z, cell + 0.0001, 0.1, cell + 0.0001, r.shade(color, 0.914, 1.075))
      if (r.chance(0.56)) {
        const w = r.between(0.041, 0.122)
        b.tile(
          x + r.between(-0.043, 0.043),
          y + 0.011,
          z + r.between(-0.034, 0.034),
          w,
          w * 0.81,
          r.shade(color, 0.81, 1.15),
        )
      }
      if (y < 0.09 || empty < 0.05 || foot < 0.548) continue
      if (shore) {
        if (r.chance(0.1)) crag(s, x, y - 0.02, z, r.between(0.2, quarry ? 1 : 0.47))
        continue
      }
      if (r.chance(0.164) && empty > 0.25) {
        tuft(b, x, y - 0.011, z, r.between(0.083, 0.247), r.shade(0x8bb627), 3)
      }
      if (r.chance(0.091)) daisy(b, x, y, z, r.between(0.127, 0.226), r.one(flowers))
      if (r.chance(0.015)) crag(s, x, y - 0.014, z, r.between(0.2, 0.52))
    }
  for (const [x, z, height, spruce] of [
    [-8.65, 0.18, 2.28, 1],
    [-8.26, -0.531, 1.74, 0],
    [-7.09, -2.48, 1.7, 1],
    [-7.36, -3.47, 1.94, 1],
    [-7.34, -4.32, 1.12, 1],
    [-6.14, -5.95, 1.91, 1],
    [-4.77, -6.47, 2.26, 1],
    [-4.08, -6.49, 1.49, 1],
    [-2.27, -4.86, 1.88, 1],
    [-1.54, -4.76, 1.25, 1],
    [-0.9, -6.56, 2.58, 1],
    [0.09, -7.054, 1.76, 1],
    [3.42, -6.94, 1.55, 1],
    [3.82, -5.97, 1.97, 1],
    [4.51, -4.79, 1.52, 1],
    [4.23, -3.4, 1.87, 0],
    [5.01, -3.23, 1.41, 0],
    [6.99, -2.72, 2.21, 0],
    [7.74, -2.63, 1.36, 0],
    [8.36, 0.41, 1.63, 0],
    [7.82, 1.57, 0.96, 0],
    [6.29, 2.66, 1.14, 0],
    [-5.37, 4.71, 1.26, 0],
    [-3.48, 4.06, 1.41, 0],
    [-2.74, 4.19, 0.83, 0],
    [-0.517, 3.68, 1.46, 0],
    [-1.41, 3.253, 0.88, 0],
    [2.566, 1.2, 1.33, 0],
    [2.62, 0.45, 0.93, 0],
  ]) {
    const y = altitude(x, z)
    if (spruce) pine(b, x, z, height, z < -5.9, y - 0.13)
    else deciduous(b, x, z, y - 0.113, height)
    s.ao.stamp(x, z, height * 0.42, 0.412)
  }
  for (const [x, z] of [
    [-8.74, 3.28],
    [-7.64, 4.18],
    [-3.2, 5.59],
    [-6.81, 6.51],
    [6.23, 4.21],
    [9.54, 1.69],
    [10.23, 0.91],
    [10.15, -3.66],
    [-11.23, -0.67],
    [-10.6, -1.09],
    [-7.88, -5.48],
    [5.26, -6.57],
    [5.77, -6.86],
  ]) {
    crag(s, x, -0.058, z, r.between(0.6, 1.46))
    crag(s, x - 0.69, -0.069, z - 0.22, r.between(0.38, 0.75))
  }

  // Outlying skerries frame the long edges on a portrait screen.
  for (const [x, z, radius] of [
    [-8.61, -15.6, 2.38],
    [5.41, -18.05, 3.346],
    [10.61, -16.31, 1.87],
    [-7.43, 16.081, 3.696],
    [8.627, 13.293, 2.43],
    [-3.93, 19.715, 1.87],
    [-16.4, 0.986, 1.987],
    [17.447, -2.163, 2.78],
  ]) {
    const c = 0.347
    for (let i = -12; i < 13; i++)
      for (let j = -12; j < 13; j++) {
        const u = x + i * c,
          v = z + j * c,
          d = Math.hypot(i * c, j * c) / radius + r.between(-0.126, 0.074)
        if (d > 1) continue
        const h = 0.143 * Math.round((1 - d) * 6) + 0.236
        b.box(u, h / 2 - 0.157, v, c, h + 0.29, c, r.shade(0x70685a, 0.72, 1.12))
        b.box(u, h - 0.05, v, c, 0.119, c, r.shade(d > 0.78 ? 0xb5a98b : 0x9cad44))
        if (d > 0.83 && r.chance(0.12)) crag(s, u, h - 0.04, v, r.between(0.35, 0.76))
        else if (d < 0.66 && r.chance(0.074)) pine(b, u, v, r.between(0.97, 2.241), z < 0, h - 0.121)
        else if (r.chance(0.127)) tuft(b, u, h, v, r.between(0.08, 0.31), 0x92b256)
      }
  }
  fence(s, [-4.11, 3.74], [-1.82, 2.511], 3, 0.425, 0.65)
  fence(s, [2.37, 1.72], [3.14, -0.38], 3, 0.39, 0.65)
  fence(s, [-2.42, 1.36], [-2.67, -0.59], 3, 0.38, 0.65)
  lampPost(s, -1.88, 1.38, 0, 0.512, 0.65)
  lampPost(s, 2.82, -1.11, PI, 0.46, 0.65)
  lampPost(s, 0.31, 3.12, 0.54, 0.42, 0.65)
}

/** Distance from shore, sampled at the same scale as the island mesh. */
function shoals() {
  const n = 224,
    data = new Uint8Array(n * n)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const d = edge(((i + 0.5) / n - 0.5) * 28, ((j + 0.5) / n - 0.5) * 28)
      data[i + j * n] = Math.round(255 * clamp((d + 1.5) / 6))
    }
  const tex = new T.DataTexture(data, n, n, T.RedFormat)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
export function tide() {
  const wet = shoals()
  const mat = new T.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      evening: { value: 0 },
      glassIndex: { value: 0 },
      coast: { value: wet },
      boat: { value: new T.Vector3() },
    },
    vertexShader: `
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader: `
      uniform float time,evening;
      ${reflection}
      uniform sampler2D coast;
      uniform vec3 boat;
      varying vec3 p;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float textureNoise(vec2 p){
        vec2 i=floor(p);
        vec2 a=smoothstep(0.,1.,fract(p));
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),a.x),
          mix(hash(i+vec2(0.,1.)),hash(i+1.),a.x),a.y);
      }
      void main(){
        vec2 loc=floor(p.xz*16.)/16.;
        float t=time;
        vec2 xz=loc*vec2(.79,1.56);
        float wind=textureNoise(xz*1.63+vec2(-.43,.23)*t);
        float tide=textureNoise(xz*.67+vec2(.24,-.34)*t);
        float r=textureNoise(xz*4.05+vec2(.41,.44)*t);
        float rip=sin(xz.y*4.1+t*1.54+wind*4.+tide*.68+1.23*r)*.5+.5;
        float d=texture2D(coast,clamp(loc/28.+.5,.0,1.)).r*6.-1.5;
        d=mix(d,4.5,smoothstep(11.,14.,max(abs(loc.x),abs(loc.y))));
        float depth=d+.89*(textureNoise(loc*.54)-.39)+.32*(r-.5);
        vec3 col=mix(vec3(.174,.667,.632),vec3(.061,.346,.453),smoothstep(.2,4.64,depth));
        col=mix(col,vec3(.431,.783,.676),1.-smoothstep(.13,1.12,depth));
        col+=vec3(.099,.139,.129)*(tide+wind*.62+r*.27+ .11*rip-1.);
        float foam=(1.-smoothstep(.0,.11,abs(d-.288-.17*sin(t*1.14+wind*5.)-.09*r)))*(.48+wind*.46);
        float outer=(1.-smoothstep(.0,.081,abs(d-.64-.18*sin(2.+t*1.61+wind*4.)-.07*r)))*smoothstep(.38,.8,r);
        float sun=smoothstep(1.655,1.876,.86*rip+.85*r+.31*wind);
        float glint=smoothstep(1.501,1.843,.81*rip+r);
        float band=smoothstep(.33,.9,cos(.17*loc.x+loc.y*.21-.45));
        vec2 delta=loc-boat.xy;
        float x=delta.x*cos(boat.z)-delta.y*sin(boat.z);
        float z=delta.x*sin(boat.z)+delta.y*cos(boat.z);
        float wake=(1.-smoothstep(.0,.18,abs(.19+.18*z-abs(x))))*smoothstep(.31,.77,z)*(1.-smoothstep(1.,3.87,z))*(.21+wind);
        float hull=1.-smoothstep(.08,.57,length(vec2(x,z*.44)));
        col*=1.-hull*.35;
        col=mix(col,vec3(.876,1.,.945),clamp(foam+outer*.79+glint*.377+wake,.0,1.));
        col+=vec3(1.,.938,.734)*sun*(.197+band*.374);
        col*=mix(vec3(1.),vec3(.635,.63,.87),evening);
        col=reflectSky(col,loc,t,r,sun);
        col*=1.-smoothstep(8.,23.,length(loc))*.177;
        gl_FragColor=vec4(col,1.);
      }
    `,
  })
  const mesh = new T.Mesh(new T.PlaneGeometry(184, 184), mat)
  mesh.rotation.x = -PI / 2
  mesh.position.y = 0.013
  return {
    mesh,
    dispose() {
      mesh.geometry.dispose()
      wet.dispose()
      mat.dispose()
    },
  }
}
