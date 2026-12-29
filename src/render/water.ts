import * as T from 'three'
import { Builder, STEM } from './model'
import { boulder } from './nature'
import { PI, TAU, hash } from './math'
import type { Stage } from './set'
import type { Lighting } from './light'
import { reflection } from './sky'

const vert = `varying vec3 wp;
  void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`
const frag = `
  varying vec3 wp;
  uniform float t, brook;
  ${reflection}
  uniform vec4 rings[6];
  float h(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.1029,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    vec2 u=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+1.),u.x),u.y);
  }
  void main(){
    vec2 v=wp.xz;
    vec2 p=floor(v*18.)/18.;
    // Above the pool, water runs over a curved weir. Quantise its surface in the direction of the flow.
    if(wp.y>-.052){
      float drop=smoothstep(.03,1.14,1.073-wp.y);
      float rim=1.-smoothstep(-6.14,-5.27,p.y);
      float x=floor(p.x*19.+.71*drop+.6*sin(wp.y*2.7+t*.932))/19.;
      float travel=floor((p.y-wp.y*.81)*21.)/21.;
      float column=noise(vec2(7.41*x,1.25));
      float streak=noise(vec2(13.13*x,1.56*travel-t*2.35));
      float fast=noise(vec2(8.7*x,4.52*travel-7.9*t));
      float churn=.41*fast+.38*streak+.21*column;
      float crest=1.-smoothstep(.0,.11,abs(wp.y-.937));
      float along=noise(vec2(1.75*x,travel*.96-t*.63));
      vec3 stream=mix(vec3(.073,.272,.314),vec3(.38,.696,.706),.38*column+.47*streak+.15*fast);
      stream+=vec3(.067,.098,.105)*along;
      float froth=mix(.823,.604,crest*.57+drop*.43);
      float white=smoothstep(froth,froth+.124,churn+.082*drop);
      stream=mix(stream,vec3(.89,.99,.973),white*.96);
      stream+=vec3(.24,.26,.23)*crest*streak;
      stream=mix(stream,vec3(.878,.93,.876),smoothstep(.85,1.,drop)*(.157+.76*fast));
      vec2 rip=vec2(p.x*.9,p.y*1.72);
      float r1=noise(rip*3.1+vec2(t*.31,-t*.77));
      float r2=noise(rip*6.2+vec2(-t*.26,-t*.96));
      vec3 upper=mix(vec3(.053,.277,.315),vec3(.319,.663,.699),.48*r1+.21*r2);
      upper+=vec3(.67,.78,.79)*smoothstep(.732,.966,r1*.53+r2*.47);
      float edge=1.-smoothstep(1.315,3.546,abs(x-2.45));
      float upstream=smoothstep(.953,1.06,wp.y);
      gl_FragColor=vec4(reflectSky(mix(stream,upper,upstream*rim),p,t,r1,white*.16)*(.64+.36*edge),1.);
      return;
    }
    float bank=mix(abs(v.x+.39*v.y-.56*sin(v.y*.61))-4.5-1.09*cos(v.y*.45),7.7+.35*v.y+.64*cos(v.y*.75)-v.x,brook);
    float shallow=smoothstep(-3.,.1,bank+noise(p*2.7)*.4);
    vec2 q=vec2(p.x*.9,p.y*1.72);
    float w=noise(q*3.1+vec2(t*.31,-t*.77));
    float surf=noise(q*6.2+vec2(-t*.26,-t*.96));
    float sun=noise(q*.54+vec2(t*.06,-t*.094));
    vec3 water=mix(vec3(.037,.205,.251),vec3(.223,.585,.626),.42*sun+.22*surf+.235*w+shallow*.45);
    float bed=h(floor(vec2(p.x+p.y*.47,p.y-p.x*.47)*6.));
    water+=vec3(.071,.113,.087)*(bed-.46);
    water=mix(water,vec3(.75,.778,.479),shallow*.59*(.43+.44*bed));
    float ripple=smoothstep(.71,.95,.56*w+.44*surf);
    float froth=smoothstep(.748,.977,shallow)*smoothstep(.59,.87,surf);
    water+=vec3(.49,.69,.76)*(ripple*.82+froth*.76);
    water+=vec3(.12,.22,.23)*(1.-smoothstep(.0,.09,abs(.43*w+.57*surf-.57)))*.34;
    for(int i=0;i<6;i++){
      vec4 r=rings[i];
      float dist=length(p-r.xy);
      float crest=1.-smoothstep(.012,.06,abs(dist-r.z));
      water+=vec3(.66,.91,.94)*crest*r.w;
    }
    water+=vec3(.78,.97,1.)*smoothstep(.824,.936,.43*surf+.36*w+.21*sun);
    if(brook<.5){
      float ledge=p.y+5.191-.192*sin(2.7*p.x)+.052*sin(5.2*p.x);
      float falls=(1.-smoothstep(.22,.86,abs(ledge-.11+surf*.16)))*(1.-smoothstep(2.13,2.655,abs(p.x-2.45)));
      float billow=noise(p*vec2(6.11,4.63)-vec2(.21,1.13)*t);
      water=mix(water,vec3(.93,.985,.953),falls*clamp((billow*.52+surf*.48-.21)*1.84,.09,.96));
      float arc=1.-smoothstep(.061,.34,abs(abs(ledge)-.35-.57*fract(t*.53)));
      water+=vec3(.365,.43,.39)*arc*(1.-smoothstep(1.96,2.455,abs(p.x-2.45)))*surf*(1.-fract(t*.53));
    }
    water*=1.-.24*smoothstep(3.,10.,abs(p.x));
    water=reflectSky(water,p,t,w,ripple);
    gl_FragColor=vec4(water,.613-.141*shallow+.283*(1.-brook)*smoothstep(4.5,5.14,-p.y));
  }`
/** Waterfall profile built in strips so each column can have its own crest. */
function cascade() {
  const geom = new T.BufferGeometry()
  const p: number[] = [],
    triangles: number[] = []
  const n = 86
  const path = [
    [-23, 1.067],
    [-7.16, 1.067],
    [-6.33, 1.067],
    [-6.02, 1.059],
    [-5.889, 1.033],
    [-5.786, 0.977],
    [-5.673, 0.864],
    [-5.591, 0.727],
    [-5.539, 0.576],
    [-5.476, 0.382],
    [-5.419, 0.216],
    [-5.323, 0.117],
    [-5.212, -0.113],
  ]
  for (let i = 0; i <= n; i++) {
    const x = -1.074 + (i / n) * 6.94
    const fall = Math.sin(x * 2.7) * 0.192 - 0.052 * Math.sin(5.2 * x) + hash(i, 10) * 0.128
    for (let j = 0; j < path.length; j++) {
      const [z, y] = path[j]
      p.push(x, y + hash(i, 90) * 0.019, z + (j > 0 ? fall : 0))
      if (i === n || j === path.length - 1) continue
      const a = i * path.length + j,
        b = a + path.length
      triangles.push(a, a + 1, b, b, a + 1, b + 1)
    }
  }
  geom.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geom.setIndex(triangles)
  geom.computeVertexNormals()
  return geom
}
function ripples() {
  const n = 192,
    bytes = new Uint8Array(n * n)
  for (let i = 0; i < bytes.length; i++) bytes[i] = Math.round(255 * hash(i % n, Math.floor(i / n), 321))
  const t = new T.DataTexture(bytes, n, n, T.RedFormat)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.minFilter = t.magFilter = T.LinearFilter
  t.needsUpdate = true
  return t
}
// The far brook occupies a small corner and needs no hit rings, foam or falling surface.
const brookShader = `
  varying vec3 wp;
  uniform float t;
  uniform sampler2D speck;
  ${reflection}
  void main(){
    vec2 p=floor(wp.xz*17.)/17.;
    float d=p.x-7.7-.35*p.y-.64*cos(p.y*.75);
    vec2 coords=p*vec2(.015,.028);
    float a=texture2D(speck,coords+vec2(.0016,-.004)*t).r;
    float b=texture2D(speck,coords*2.23+vec2(-.002,-.006)*t).r;
    float c=texture2D(speck,coords*.27+vec2(-.0004,-.0007)*t).r;
    float w=.56*a+.44*b;
    float shallows=1.-smoothstep(.0,2.4,d+.38*b);
    vec3 col=mix(vec3(.03,.24,.304),vec3(.236,.624,.694),.21*c+.44*w);
    col=mix(col,vec3(.45,.659,.585),shallows*(.37+.24*b));
    col+=vec3(.64,.82,.824)*smoothstep(.729,.94,w);
    col+=vec3(.074,.131,.15)*(1.-smoothstep(.0,.08,abs(w-.556)));
    gl_FragColor=vec4(reflectSky(col,p,t,w,smoothstep(.71,.95,w)),.653-.095*shallows);
  }`
/** Cut the reflective shader to the banks instead of shading the viewport beneath terrain. */
function watercourse(brook: boolean) {
  const vertices: number[] = [],
    triangles: number[] = []
  for (let i = 0; i <= 120; i++) {
    const z = i * 0.5 - 30
    const center = -0.39 * z + 0.56 * Math.sin(z * 0.61)
    const extent = 4.5 + 1.09 * Math.cos(z * 0.45) + 0.445
    const left = brook ? 7.7 + 0.35 * z + 0.64 * Math.cos(z * 0.75) - 0.45 : center - extent
    const right = brook ? 38 : center + extent
    vertices.push(left, 0, z, right, 0, z)
    if (i > 0) {
      const k = i * 2
      triangles.push(k - 2, k, k - 1, k - 1, k, k + 1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setIndex(triangles)
  return geo
}
export class Water {
  private prepared?: boolean
  private lineEnd = new T.Vector3()
  private linePoints = new T.BufferAttribute(new Float32Array(11 * 3), 3).setUsage(T.DynamicDrawUsage)
  private line = new T.Line(
    new T.BufferGeometry().setAttribute('position', this.linePoints),
    new T.LineBasicMaterial({
      color: 0xffecd4,
      opacity: 0.79,
      transparent: true,
      depthWrite: false,
    }),
  )
  private cycles = Array.from({ length: 6 }, () => new T.Vector4(0, 0, 0, 0))
  private next = 2
  private mat = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    transparent: true,
    depthWrite: false,
    uniforms: { t: { value: 0 }, brook: { value: 0 }, rings: { value: this.cycles }, glassIndex: { value: 0 } },
  })
  private chute = new T.Mesh(
    cascade(),
    new T.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.mat.uniforms }),
  )
  private brookMat = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: brookShader,
    transparent: true,
    depthWrite: false,
    uniforms: { t: this.mat.uniforms.t, speck: { value: ripples() }, glassIndex: this.mat.uniforms.glassIndex },
  })
  private brook = watercourse(true)
  private channel = watercourse(false)
  mesh = new T.Mesh(this.brook, this.mat)
  constructor(scene: T.Scene) {
    this.line.frustumCulled = false
    this.line.renderOrder = 2
    this.mesh.position.y = -0.068
    this.mesh.renderOrder = 1
    scene.add(this.mesh, this.chute, this.line)
  }
  prepare(light: Lighting, camera: T.Camera) {
    if (this.prepared === light.cached) return
    const preview = new T.Scene()
    preview.add(
      new T.Mesh(this.channel, this.mat),
      this.chute.clone(),
      this.line.clone(),
      new T.Mesh(this.brook, this.brookMat),
    )
    light.prepare(preview, camera)
    this.prepared = light.cached
  }
  releaseGraphics() {
    this.prepared = undefined
    this.mat.dispose()
    this.brook.dispose()
    this.channel.dispose()
    this.brookMat.uniforms.speck.value.dispose()
    this.brookMat.dispose()
  }
  show(stage: Stage) {
    this.line.visible = stage.zone === 'river'
    this.chute.visible = stage.zone === 'river'
    this.mesh.geometry = this.chute.visible ? this.channel : this.brook
    this.mesh.material = this.chute.visible ? this.mat : this.brookMat
    this.mesh.visible = stage.zone === 'river' || stage.zone === 'forest'
    this.mat.uniforms.brook.value = stage.zone === 'forest' ? 1 : 0
    this.cycles.forEach((c) => c.setScalar(0))
  }
  // The slack vanishes when a fish pulls the bobber under. The end stays
  // attached to the eye of the float through its bob, recoil and replacement.
  cast(bobber: T.Mesh, pull: number, t: number) {
    this.line.visible = bobber.visible
    const tip = this.lineEnd.set(-0.101, 0.79, 0.041)
    tip.multiply(bobber.scale).applyQuaternion(bobber.quaternion).add(bobber.position)
    const slack = 0.139 * Math.max(0, 1 - pull)
    for (let i = 0; i < 11; i++) {
      const u = i * 0.1,
        v = 1 - u
      const s = slack * 4 * u * v
      this.linePoints.setXYZ(
        i,
        -0.81 * v + tip.x * u + 0.18 * s * Math.sin(t * 3.1),
        2.101 * v + tip.y * u - s,
        -1.367 * v + tip.z * u,
      )
    }
    this.linePoints.needsUpdate = true
  }
  ripple(x: number, z: number) {
    this.cycles[this.next].set(x, z, 0.075, 0.94)
    this.next = 2 + ((this.next - 1) % 4)
  }
  tick(t: number, dt: number, lensIndex: number) {
    if (!this.mesh.visible) return
    this.mat.uniforms.t.value = t
    this.mat.uniforms.glassIndex.value = lensIndex
    for (let i = 0; i < 2; i++) {
      const radius = (t * 0.43 + i * 0.5) % 1
      const x = this.mat.uniforms.brook.value ? 9.12 : 0
      this.cycles[i].set(x, x ? -5.7 : 0, 0.51 + 1.79 * radius, Math.sin(PI * radius) * 0.52)
    }
    for (let i = 2; i < 6; i++) {
      const c = this.cycles[i]
      c.z += dt * 1.7
      c.w = Math.max(0, c.w - dt * 0.72)
    }
  }
}
export function bulrush(b: Builder, x: number, z: number, h = 0.9) {
  const r = b.r
  for (let i = 0; i < 19; i++) {
    const dx = x + r.between(-0.19, 0.22),
      dz = z + r.between(-0.24, 0.23),
      s = h * r.between(0.49, 1.17)
    const a = r.between(-0.31, 0.31)
    b.at(dx, -0.133, dz, r.angle(), () => {
      const k = r.one([0x627b22, 0x446126, 0x92ad22, 0x7d8f24])
      b.box(0, s * 0.341, 0, 0.043, s * 0.75, 0.052, k, 0, a, 0, STEM * 0.67)
      b.box(-Math.sin(a) * s * 0.63, s * 0.685, 0, 0.047, s * 0.4, 0.043, r.shade(k), 0, a * 1.45, 0, STEM * 0.79)
      if (i < 6)
        b.box(
          -Math.sin(a) * s * 0.91,
          s * 0.872,
          0,
          0.084,
          0.307,
          0.083,
          r.one([0x8e451e, 0xb76920, 0xc17e33]),
          0,
          a * 1.45,
          0,
          STEM * 0.86,
        )
    })
  }
}
export function lily(b: Builder, x: number, z: number, size = 0.38, bloom = false) {
  const c = b.r.one([0x98b73a, 0x83a03b, 0x687d2b, 0x5d7823])
  b.at(
    x,
    -0.036,
    z,
    b.r.angle(),
    () => {
      b.box(0, 0, 0, 0.69, 0.08, 0.92, c)
      b.box(0, 0.01, 0, 0.94, 0.06, 0.65, c)
      b.box(0, 0.015, 0, 0.51, 0.053, 1.01, c)
      b.box(0.202, 0.058, 0.215, 0.149, 0.023, 0.47, 0x266758, 0.67)
      if (bloom) lotus(b, 0, 0.04, 0, 1.25, false)
    },
    size,
  )
}
export function lotus(b: Builder, x: number, y: number, z: number, scale: number, pink: boolean) {
  b.at(
    x,
    y,
    z,
    0,
    () => {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU
        b.box(
          Math.sin(a) * 0.188,
          0.07,
          Math.cos(a) * 0.188,
          0.167,
          0.101,
          0.337,
          pink ? 0xfa6da4 : 0xfdf6e0,
          a,
          0,
          -0.48,
        )
        b.box(
          Math.sin(a) * 0.115,
          0.144,
          Math.cos(a) * 0.115,
          0.102,
          0.107,
          0.232,
          pink ? 0xffbbd0 : 0xfffff8,
          a,
          0,
          -0.89,
        )
      }
      b.box(0, 0.164, 0, 0.175, 0.113, 0.17, 0xffcb22, 0.23)
    },
    scale,
  )
}
export function shore(s: Stage) {
  const b = s.b,
    r = b.r
  const stream = s.zone === 'forest'
  const shoreline = (z: number, side: number) =>
    stream
      ? 7.7 + 0.35 * z + 0.64 * Math.cos(z * 0.75)
      : -0.39 * z + 0.56 * Math.sin(z * 0.61) + side * (4.5 + 1.09 * Math.cos(z * 0.45))
  for (let i = 0; i < (stream ? 1 : 2); i++) {
    const side = i ? -1 : 1
    for (let k = 0; k < 68; k++) {
      const z = r.between(-13, 10),
        x = shoreline(z, side) + r.between(-0.13, 0.91) * side
      if (!stream && x < 0 && z > -3 && z < 0.1) continue
      if (stream && x > 11) continue
      if (k % 3 === 0) bulrush(b, x, z, r.between(0.47, 1.15))
      else boulder(b, x, z, r.between(0.11, 0.49), true, s.ao, -0.08)
    }
    for (let i = 0; i < 19; i++) {
      const z = r.between(-11, 6),
        x = shoreline(z, side) - r.between(0.41, 2.1) * side
      if ((stream && x > 10.9) || (!stream && Math.abs(z) < 2.78)) continue
      for (let j = 0; j < 5; j++)
        lily(b, x + r.between(-0.43, 0.44), z + r.between(-0.38, 0.35), r.between(0.18, 0.39), j === 0)
    }
  }
}
