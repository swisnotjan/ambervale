import * as T from 'three'
import { Scenery } from './scenery'
import { lenses, type Zone, type Lens } from '../sim/contract'
import { sideLight, skyLight } from './sky'
import { clamp, hash, type P3 } from './math'

export type Glow = { p: P3; strength: number; color?: number }
type Season = { sun: P3; sky: P3; key: P3; fog: P3; rim: P3 }
const season: Record<Zone, Season> = {
  forest: {
    sun: [-0.92, 1, -0.16],
    sky: [0.56, 0.6, 0.65],
    key: [0.565, 0.525, 0.407],
    fog: [0.99, 0.91, 0.58],
    rim: [0.11, 0.135, 0.045],
  },
  mine: {
    sun: [-0.47, 1, 0.28],
    sky: [0.279, 0.282, 0.364],
    key: [0.732, 0.643, 0.54],
    fog: [0.61, 0.5, 0.4],
    rim: [0.075, 0.055, 0.04],
  },
  meadow: {
    sun: [-0.87, 0.94, -0.44],
    sky: [0.55, 0.55, 0.57],
    key: [0.68, 0.59, 0.42],
    fog: [1, 0.87, 0.58],
    rim: [0.14, 0.11, 0.056],
  },
  river: {
    sun: [-0.63, 1, -0.43],
    sky: [0.47, 0.56, 0.58],
    key: [0.71, 0.64, 0.53],
    fog: [0.8, 0.93, 0.87],
    rim: [0.05, 0.14, 0.13],
  },
  snow: {
    sun: [0.67, 0.88, -0.54],
    sky: [0.4, 0.46, 0.64],
    key: [0.68, 0.62, 0.68],
    fog: [0.84, 0.74, 1],
    rim: [0.09, 0.11, 0.21],
  },
}
const vertexShader = `
  attribute vec4 paint;
  varying vec3 vColor;
  varying vec3 vPos;
  varying vec3 vNormal;
  varying vec3 vLight;
  varying float vKind;
  uniform mat4 lightVP;
  uniform float t, breeze, pulse, crumble;
  #ifdef HARVEST
    attribute vec2 excavate;
    uniform vec3 mineral;
    uniform float wear, mine, snow, gild;
  #endif
  void main() {
    float tag=paint.a*255.;
    vec4 world=modelMatrix*vec4(position,1.);
    vec3 n=normalize(mat3(modelMatrix)*normal);
    vColor=paint.rgb;
    vKind=tag;
    #ifdef HARVEST
      if(excavate.x>0. && wear>=excavate.x){
        float tone=excavate.y;
        if(mine>.5){
          vColor=tone>.4?mix(mineral,vec3(1.,.94,.81),.62*(tone-.65)):vColor*.32;
          if(tone>.4)vKind=201.;
        }else if(snow>.5){
          float shimmer=1.-smoothstep(.0,.148,wear-excavate.x);
          vColor=mix(vColor,vec3(.85,.985,1.),(.164+.495*shimmer)*tone);
          if(shimmer>.493&&tone>.73)vKind=208.;
        }else{
          vColor=mix(vec3(.158,.068,.025),vec3(1.143,.79,.365),tone);
          if(tone>.58)vKind=195.;
        }
      }
      if(gild>.5){
        float brightness=dot(vColor,vec3(.30,.52,.18));
        float facet=dot(n,vec3(.2,.48,.12));
        float band=fract(world.y*.29+world.x*.16+world.z*.125-t*.35*breeze);
        float glint=smoothstep(.70,1.,band)*(1.-smoothstep(.97,1.,band));
        float rim=smoothstep(.34,.69,brightness);
        vec3 gold=mix(vec3(.40,.117,.037),vec3(1.,.769,.195),rim);
        vec3 iridescence=mix(vec3(.29,.83,.78),vec3(1.,.98,.60),rim);
        vColor=mix(vColor,gold,.42+rim*.27)*(.66+brightness*.58+facet*.24);
        vColor+=iridescence*(.045+rim*.115+glint*glint*.55);
        if(glint>.75 && brightness>.38 && tag<180.)vKind=197.;
      }
    #endif
    if(tag>.1 && tag<180.){
      float phase=t*1.35+world.x*.78+world.z*.82;
      float push=(.6*sin(phase)+.35*sin(phase*1.9-t*.4+world.y)+.16*sin(t*4.2+world.z*3.1));
      float gust=.22+.65*smoothstep(-.8,1.,sin(t*.72+world.z*.31));
      float motion=push*min(tag,130.)*.0011*gust*breeze;
      world.x+=motion;
      world.z+=motion*.35;
      world.y+=motion*.18;
    }
    if(crumble>.0&&tag>104.5&&tag<170.&&tag-105.<crumble*64.){
      world.y*=.128;
      vColor*=.84;
    }
    vNormal=n;
    vPos=world.xyz;
    vec4 projected=lightVP*vec4(world.xyz+n*.014,1.);
    vLight=projected.xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`
const fragmentShader = `
  ${sideLight}
  uniform highp sampler2DShadow shade;
  uniform sampler2D groundAO, canopy, grain;
  uniform vec3 sky, sun, key, fog;
  uniform float t, pulse, mine, snow, breeze, shadowSize, collectLight, lightCycle, castsShade;
  uniform vec4 lamps[9];
  varying vec3 vColor, vPos, vNormal, vLight;
  varying float vKind;
  float shadowPCF(vec3 coord,float angle){
    if(castsShade<.5||min(coord.x,coord.y)<.003||max(coord.x,coord.y)>.997)return 1.;
    float offset=.00022+clamp(.65-angle,0.,1.)*.00055;
    vec3 p=vec3(coord.xy,coord.z-offset);
    float rad=mix(2.2,1.15,smoothstep(.15,2.4,vPos.y))/shadowSize;
    float a=texture(shade,p)*2.;
    a+=texture(shade,p+vec3(.75,.31,0.)*rad);
    a+=texture(shade,p+vec3(-.75,-.31,0.)*rad);
    a+=texture(shade,p+vec3(-.31,.75,0.)*rad);
    a+=texture(shade,p+vec3(.31,-.75,0.)*rad);
    return a/6.;
  }
  void main(){
    vec3 p=vPos, n=normalize(vNormal);
    float a=dot(n,sun);
    float up=n.y;
    float foliage=step(.5,vKind)*(1.-step(180.,vKind));
    float diffuse=clamp(a*.91+.22+foliage*.10,0.,1.);
    float visibility=shadowPCF(vLight,a);
    float ao=1.-texture2D(groundAO,p.xz/40.+.5).r*(1.-smoothstep(.0,1.15,p.y));
    float distance2=dot(p.xz,p.xz);
    float dim=1.-.53*mine*smoothstep(4.,72.,distance2);
    float g=.48+.31*sin(.47*p.x-.21*p.z+.19*t)+.21*cos(.35*p.z+.08*t+.17*p.y);
    // A soft broken-up canopy shadow moves across the grass between the larger cast shadows.
    vec2 leafUV=(p.xz+sun.xz*p.y)/12.+vec2(.0048*t,.004*sin(t*.4+p.x));
    float low=1.-smoothstep(1.7,4.1,p.y);
    float dapple=texture2D(canopy,leafUV).r*low*(1.-mine)*(1.-snow);
    float cloud=1.-(1.-mine)*.086*g-dapple*(.12+.78*smoothstep(3.,74.,distance2));
    float cover=1.-(1.-mine)*.23*smoothstep(11.,98.,distance2);
    float grit=texture2D(grain,(p.xz+vec2(.209,1.)*p.y)/8.).r-.48;
    float day=lightCycle*(1.-mine);
    vec3 indirect=sky*(.824+.18*up-.066*n.x)*mix(vec3(1.),vec3(.774,.705,.89),day);
    vec3 light=indirect+key*diffuse*visibility*cloud*mix(vec3(1.),vec3(1.012,.73,.60),day);
    light=light*dim*cover;
    light+=vec3(.075,.049,.025)*max(-up,0.);
    light+=foliage*vec3(.033,.064,.013)*max(0.,-a)*visibility;
    vec3 color=vColor*light*(1.+grit*mix(.19,.42,low));
    // In the mine, warm pools of light have a much greater range.
    for(int i=0;i<9;i++){
      vec4 b=lamps[i];
      if(b.w==0.)break;
      vec3 delta=b.xyz-p;
      float sq=dot(delta,delta);
      float night=step(2.5,glassIndex);
      float amount=b.w*max(0.,1.-sq/(4.8+mine*18.+night*7.))*
        (.4+.6*max(0.,dot(n,delta)*inversesqrt(sq+.012)))/(1.+sq*.75);
      color+=amount*(vColor+.085)*vec3(1.,.61,.19)*(1.+day*1.314+night*.718);
    }
    color*=ao;
    float bounce=(1.-mine)*(1.-snow)*smoothstep(.0,.68,p.y)*(1.-smoothstep(2.6,4.25,p.y));
    color+=vec3(.097,.066,.028)*bounce*(.77+.23*n.z);
    color+=vec3(.048,.039,.051)*(1.-visibility)*(.43+.32*up);
    color+=vec3(.058,.052,.022)*foliage*(1.-mine)*smoothstep(4.,7.8,p.y)*max(0.,-.76*n.x+.34);
    color+=vec3(.032,.025,.014)*max(0.,1.-length(p.xz)/5.);
    color=fromGlass(color,p,n,t);
    if(vKind>248.)color=vColor*(1.+.04*sin(t*4.+p.x));
    else if(vKind>193.)color+=vColor*.46;
    float farFog=1.-smoothstep(-15.,-4.0,p.z);
    color=mix(color,fog,.15*farFog*(1.-mine*.65));
    color+=vColor*(pulse*.44+collectLight*.76)+pulse*vec3(.095,.064,.014)+collectLight*.04;
    gl_FragColor=vec4(color,1.);
  }`

// In a CPU WebGL implementation, keep cast shadows and the sun on moving objects
// while the full lighting pass (clouds, grit and nine lamps) stays on cached scenery.
const fastFragment = `
  ${sideLight}
  uniform float t;
  uniform highp sampler2DShadow shade;
  uniform vec3 sky, sun, key;
  uniform float pulse, lightCycle, mine, snow, collectLight, castsShade;
  varying vec3 vColor, vNormal, vLight, vPos;
  varying float vKind;
  void main(){
    float leaf=step(.5,vKind)*(1.-step(180.,vKind));
    float visibility=castsShade>.5?texture(shade,vec3(vLight.xy,vLight.z-.0005)):1.;
    float lambert=clamp(.91*dot(vNormal,sun)+.22+.1*leaf,0.,1.);
    vec3 fill=sky*(.83+.18*vNormal.y-.066*vNormal.x);
    vec3 color=vColor*(fill+key*lambert*visibility);
    color+=vec3(.074,.05,.033)*(1.-leaf)*(1.-snow);
    color+=vec3(.035,.035,.038)*(1.-visibility)*(.36+.24*vNormal.y);
    color*=mix(vec3(1.),vec3(.884,.735,.77),lightCycle);
    color=fromGlass(color,vPos,vNormal,t);
    if(vKind>248.)color=vColor;
    else if(vKind>193.)color+=vColor*.46;
    color+=vColor*(pulse*.44+collectLight*.76+mine*.075)+pulse*vec3(.095,.064,.014)+collectLight*.04;
    gl_FragColor=vec4(color,1.);
  }
`

const grade = `
  varying vec2 uv0;
  uniform sampler2D beauty, geometryDepth;
  uniform vec2 px;
  uniform float t, cave, cold, quality, flash, span;
  uniform vec3 edge;
  vec3 sampleAt(vec2 offset){return texture2D(beauty,uv0+offset).rgb;}
  // Pairs of depth samples on opposite sides remove the linear slope of the ground.
  float crease(vec2 axis, float radius, float origin){
    vec2 d=axis*radius*px/(px.y*span);
    vec2 h=99.9*(origin-vec2(texture2D(geometryDepth,uv0+d).r,texture2D(geometryDepth,uv0-d).r));
    vec2 nearness=h*inversesqrt(vec2(radius*radius)+h*h);
    nearness*=1.-smoothstep(vec2(.20),vec2(1.02),abs(h));
    return clamp((nearness.x+nearness.y-.07)*.85,0.,1.);
  }
  void main(){
    vec2 d=abs(uv0-.5)*2.;
    float border=max(pow(d.y,3.),.76*pow(d.x,3.8));
    float vignette=dot(d*d,vec2(.45,.53));
    vec3 center=sampleAt(vec2(0.));
    vec3 col=center;
    if(quality>.5){
      vec2 r=px*clamp(.0016/px.y,1.15,3.7);
      float aperture=smoothstep(.19,.97,border+.15*vignette);
      r*=.58+1.78*aperture;
      vec3 nearby=sampleAt(r*vec2(.73,.49))+sampleAt(r*vec2(-.73,-.49))
                 +sampleAt(r*vec2(-.49,.73))+sampleAt(r*vec2(.49,-.73));
      if(aperture>.05){
        nearby+=sampleAt(1.42*r*vec2(.76,-.62))+sampleAt(1.42*r*vec2(-.76,.62))
              +sampleAt(1.42*r*vec2(.62,.76))+sampleAt(1.42*r*vec2(-.62,-.76));
        nearby*=.5;
      }
      nearby*=.25;
      col=mix(col,nearby,aperture*.88);
      col+=max(vec3(0.),nearby-.68)*.061;
      float depth=texture2D(geometryDepth,uv0).r;
      float occ=crease(vec2(1.,.0),.058,depth)+crease(vec2(0.,1.),.058,depth);
      occ+=crease(vec2(.71,.71),.097,depth)+crease(vec2(-.71,.71),.097,depth);
      occ+=crease(vec2(.37,.931),.179,depth)+crease(vec2(-.931,.37),.179,depth);
      occ+=crease(vec2(.931,.37),.308,depth)+crease(vec2(-.37,.931),.308,depth);
      col*=1.-min(.47,occ*.076)*(1.-aperture*.42);
    }
    float ray=uv0.x+.42*uv0.y+.01*sin(t*.3);
    float shaft=pow(max(0.,sin(ray*14.2+2.55)),6.)*.56+pow(max(0.,sin(ray*31.+4.)),12.)*.39;
    col+=mix(vec3(1.,.89,.47),vec3(.48,.75,1.),cold)*shaft*pow(uv0.y,2.)*(.105-.06*cave);
    col=mix(col,edge,.24*smoothstep(.24,1.15,vignette));
    col*=1.-vignette*vignette*.27;
    col=(col-vec3(.31))*vec3(1.04,1.027,1.035)+vec3(.315,.309,.307);
    col=mix(col,vec3(dot(col,vec3(.23,.67,.1))),.066);
    col+=vec3(1.,.79,.44)*flash;
    gl_FragColor=vec4(col,1.);
  }
`
const screenVertex = `varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`
const sizes = { low: 1024, auto: 2048, high: 3072 }
export type Quality = keyof typeof sizes

/** An overhead density map grounds props without a screen-space halo. */
export class ShadeMap {
  static N = 640
  private a = new Uint8Array(ShadeMap.N ** 2)
  stamp(x: number, z: number, r: number, strength = 0.34, rz = r, angle = 0) {
    const n = ShadeMap.N,
      b = n / 40,
      s = Math.sin(angle),
      c = Math.cos(angle)
    const radius = Math.max(r, rz) * b,
      cx = (x + 20) * b,
      cz = (z + 20) * b
    for (let i = Math.max(0, Math.floor(cz - radius)); i <= Math.min(n - 1, cz + radius); i++) {
      for (let j = Math.max(0, Math.floor(cx - radius)); j <= Math.min(n - 1, cx + radius); j++) {
        const dx = (j - cx) / b,
          dz = (i - cz) / b
        const d = ((dx * c - dz * s) / r) ** 2 + ((dz * c + dx * s) / rz) ** 2
        if (d > 1) continue
        const k = i * n + j
        this.a[k] = Math.min(177, this.a[k] + strength * (1 - d) ** 2 * (255 - this.a[k]))
      }
    }
  }
  texture() {
    const t = new T.DataTexture(this.a, ShadeMap.N, ShadeMap.N, T.RedFormat)
    t.magFilter = t.minFilter = T.LinearFilter
    t.needsUpdate = true
    return t
  }
}
function detailTexture(fine = false) {
  const n = 384
  const pixels = new Uint8Array(n * n)
  // Tileable value noise. Each octave wraps at the same world edge.
  const layer = (i: number, j: number, freq: number) => {
    const x = ((i + 0.5) / n) * freq,
      z = ((j + 0.5) / n) * freq,
      a = Math.floor(x),
      b = Math.floor(z)
    const s = x - a,
      t = z - b
    const u = s * s * (3 - 2 * s),
      v = t * t * (3 - 2 * t)
    const corner = (dx: number, dz: number) => hash((a + dx) % freq, (b + dz) % freq, 34 + freq)
    return (1 - v) * ((1 - u) * corner(0, 0) + u * corner(1, 0)) + v * ((1 - u) * corner(0, 1) + u * corner(1, 1))
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const v = fine
        ? 0.41 * layer(i, j, 47) + 0.4 * layer(i, j, 128) + 0.19 * hash(i, j)
        : clamp(
            (0.46 * layer(i, j, 6) +
              0.28 * layer(i, j, 21) +
              0.16 * layer(i, j, 50) +
              0.1 * layer(i, j, 94) -
              0.439) *
              4.81,
          )
      pixels[i + j * n] = Math.round(255 * v)
    }
  const t = new T.DataTexture(pixels, n, n, T.RedFormat)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = fine ? T.NearestFilter : T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.needsUpdate = true
  return t
}
function shadowTarget(size: number) {
  const t = new T.WebGLRenderTarget(size, size)
  const depth = new T.DepthTexture(size, size, T.UnsignedIntType)
  depth.compareFunction = T.LessEqualCompare
  depth.minFilter = depth.magFilter = T.LinearFilter
  t.depthTexture = depth
  return t
}
const val = <A>(value: A) => ({ value })
export class Lighting {
  private light = new T.OrthographicCamera(-16, 16, 16, -16, 1, 80)
  private depth = new T.MeshBasicMaterial({ colorWrite: false })
  private target = shadowTarget(2048)
  private beauty = new T.WebGLRenderTarget(1, 1, {
    samples: 2,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  })
  private screen = new T.Scene()
  private screenCam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
  private grade = new T.ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: grade,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      geometryDepth: val(this.beauty.depthTexture),
      span: val(11.6),
      beauty: val(this.beauty.texture),
      px: val(new T.Vector2()),
      edge: val(new T.Vector3()),
      t: val(0),
      cave: val(0),
      cold: val(0),
      flash: val(0),
      quality: val(1),
    },
  })
  private backdrop?: Scenery
  get cached() {
    return !!this.backdrop
  }
  private common = {
    t: val(0),
    breeze: val(1),
    key: val(new T.Vector3()),
    sky: val(new T.Vector3()),
    sun: val(new T.Vector3()),
    canopy: val(detailTexture()),
    grain: val(detailTexture(true)),
    lightVP: val(new T.Matrix4()),
    mine: val(0),
    snow: val(0),
    fog: val(new T.Vector3()),
    shade: val(this.target.depthTexture),
    shadowSize: val(2048),
    lightCycle: val(0),
    glassIndex: val(0),
    groundAO: val(new ShadeMap().texture()),
    lamps: val(Array.from({ length: 9 }, () => new T.Vector4(0, 0, 0, 0))),
  }
  material(collect = 0, castsShade = 1) {
    return new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        ...this.common,
        collectLight: val(collect),
        castsShade: val(castsShade),
        pulse: val(0),
        crumble: val(0),
      },
    })
  }
  world = this.material()
  hero = this.material()
  piece = this.material(0.34, 0)
  fx = this.material(0.16, 0)
  shadowDirty = true
  quality: Quality = 'auto'
  private lights: Glow[] = []
  constructor(
    private gl: T.WebGLRenderer,
    software = false,
  ) {
    this.hero.defines.HARVEST = 1
    this.hero.uniforms.wear = val(0)
    this.hero.uniforms.gild = val(0)
    this.hero.uniforms.mineral = val(new T.Vector3())
    if (software) for (const m of [this.hero, this.piece, this.fx]) m.fragmentShader = fastFragment
    this.screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), this.grade))
    this.screenCam.position.z = 1
  }
  resize(w: number, h: number, quality: Quality) {
    this.quality = quality
    if (quality === 'low') {
      this.backdrop ??= new Scenery(screenVertex, grade)
      this.backdrop.resize(w, h)
    } else if (this.backdrop) {
      this.backdrop.dispose()
      this.backdrop = undefined
    }
    const size = sizes[quality]
    if (size !== this.target.width) {
      this.target.dispose()
      this.target = shadowTarget(size)
      this.common.shade.value = this.target.depthTexture
      this.common.shadowSize.value = size
      this.shadowDirty = true
    }
    const aa = quality === 'low' ? 0 : quality === 'high' ? 4 : 2
    if (aa !== this.beauty.samples) {
      this.beauty.dispose()
      this.beauty.samples = aa
    }
    this.beauty.setSize(w, h)
    this.grade.uniforms.px.value.set(1 / w, 1 / h)
    this.grade.uniforms.quality.value = aa
  }
  illuminate(zone: Zone, lens: Lens) {
    const natural = season[zone],
      s = lens === 'day' ? natural : skyLight[lens],
      u = this.common,
      g = this.grade.uniforms
    u.glassIndex.value = lenses.indexOf(lens)
    // Keep the playable source readable when the key is behind the tree.
    // Crystals and the fishing float already emit or reflect light.
    const fill = { day: 0, blossom: 0.025, sunset: 0.088, moon: 0.219, aurora: 0.187, lanterns: 0.179 }
    this.hero.uniforms.collectLight.value = fill[lens] * (zone === 'forest' || zone === 'meadow' ? 1 : 0.473)
    u.key.value.fromArray(s.key)
    u.sky.value.fromArray(s.sky)
    // Keep the mine entrance as the source of light, even with a colored lens.
    if (zone === 'mine' && lens !== 'day') {
      u.key.value.multiplyScalar(0.705).addScaledVector(new T.Vector3(...natural.key), 0.295)
      u.sky.value.multiplyScalar(0.463).addScaledVector(new T.Vector3(...natural.sky), 0.374)
    }
    u.sun.value.fromArray(zone === 'mine' ? natural.sun : s.sun).normalize()
    u.fog.value.fromArray(s.fog)
    g.edge.value.fromArray(s.rim)
    g.cave.value = u.mine.value = Number(zone === 'mine')
    g.cold.value = u.snow.value = Number(zone === 'snow')
    this.light.position.copy(u.sun.value).multiplyScalar(36)
    this.light.lookAt(0, 0, 0)
    this.light.updateMatrixWorld()
    u.lightVP.value.multiplyMatrices(this.light.projectionMatrix, this.light.matrixWorldInverse)
    this.backdrop?.invalidate()
    this.shadowDirty = true
  }
  atmosphere(zone: Zone, ground: ShadeMap, lights: Glow[], lens: Lens = 'day') {
    this.illuminate(zone, lens)
    const u = this.common
    u.groundAO.value.dispose()
    u.groundAO.value = ground.texture()
    this.lights = lights.slice(0, u.lamps.value.length)
    u.lamps.value.forEach((v, i) => {
      const l = lights[i]
      if (l) v.set(...l.p, l.strength)
      else v.setScalar(0)
    })
    this.shadowDirty = true
  }
  /** Compile for the same output color space as the live landscape. Leave
   * synchronous-only drivers alone so a preview cannot stall the current scene. */
  prepare(scene: T.Scene, camera: T.Camera) {
    const gl = this.gl
    if (!gl.extensions.has('KHR_parallel_shader_compile') || gl.getContext().isContextLost()) return
    const previous = gl.getRenderTarget()
    try {
      gl.setRenderTarget(this.cached ? null : this.beauty)
      gl.compile(scene, camera)
    } finally {
      gl.setRenderTarget(previous)
    }
  }
  draw(scene: T.Scene, cam: T.OrthographicCamera, t: number, wind: number, flash: number, cycle: number) {
    const gl = this.gl,
      c = this.common,
      g = this.grade.uniforms
    g.span.value = (cam.top - cam.bottom) / cam.zoom
    g.t.value = c.t.value = t
    c.breeze.value = wind
    c.lightCycle.value = cycle
    g.flash.value = flash
    this.lights.forEach((l, i) => {
      c.lamps.value[i].w = l.strength * (1 + 0.04 * Math.sin(t * 5 + i) + 0.022 * Math.sin(t * 11.3 - i * 3))
    })
    // Rebuild only on scenery/source changes. Sway remains a small, soft penumbra.
    if (this.shadowDirty) {
      scene.overrideMaterial = this.depth
      this.light.layers.set(1)
      gl.setRenderTarget(this.target)
      gl.render(scene, this.light)
      scene.overrideMaterial = null
      this.shadowDirty = false
    }
    if (this.backdrop) {
      c.lightCycle.value = 0
      this.backdrop.prepare(gl, scene, cam, cycle, flash, g.cave.value, g.cold.value, g.edge.value)
      c.lightCycle.value = cycle
      gl.setRenderTarget(null)
      gl.render(scene, cam)
      return
    }
    gl.setRenderTarget(this.beauty)
    gl.render(scene, cam)
    gl.setRenderTarget(null)
    gl.render(this.screen, this.screenCam)
  }
  /** Three's dispose listeners belong to the context that uploaded each
   * buffer. Detach them while it is lost, before the next context attaches
   * its own. The scene, material settings and CPU vertex arrays stay live. */
  releaseScene(scene: T.Scene) {
    const assets = new Set<{ dispose(): void }>()
    scene.traverse((node) => {
      if (node instanceof T.InstancedMesh) assets.add(node)
      if (node instanceof T.Mesh || node instanceof T.Line || node instanceof T.Points) {
        assets.add(node.geometry)
        const materials = Array.isArray(node.material) ? node.material : [node.material]
        for (const material of materials) assets.add(material)
      }
    })
    for (const asset of assets) asset.dispose()
  }
  dispose() {
    this.backdrop?.dispose()
    this.target.dispose()
    this.beauty.dispose()
    this.common.groundAO.value.dispose()
    this.common.canopy.value.dispose()
    this.common.grain.value.dispose()
    ;[this.depth, this.grade, this.world, this.hero, this.piece, this.fx].forEach((m) => m.dispose())
    ;(this.screen.children[0] as T.Mesh).geometry.dispose()
  }
}
