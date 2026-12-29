import * as T from 'three'

/**
 * Cache static voxels with depth on slower GPUs. The extra strip on the right is
 * revealed when the journal moves the orthographic camera left. Dynamic geometry
 * is still rendered in world space and depth tested against every static prop.
 */
export class Scenery {
  private plate = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) })
  private tone = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  private passCamera = new T.OrthographicCamera()
  private passScene = new T.Scene()
  private xy = new T.PlaneGeometry(2, 2)
  private polish: T.ShaderMaterial
  private layer: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>
  private ratio = 1
  private needsDraw = true
  private zoomed = false
  constructor(vertex: string, finish: string) {
    this.polish = new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: finish,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        quality: { value: 1 },
        beauty: { value: this.plate.texture },
        geometryDepth: { value: this.plate.depthTexture },
        px: { value: new T.Vector2() },
        span: { value: 11.6 },
        t: { value: 0 },
        edge: { value: new T.Vector3() },
        cold: { value: 0 },
        flash: { value: 0 },
        cave: { value: 0 },
      },
    })
    const screen = new T.Mesh(this.xy, this.polish)
    screen.frustumCulled = false
    this.passScene.add(screen)
    this.layer = new T.Mesh(
      this.xy,
      new T.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: `
        varying vec2 uv0;
        uniform sampler2D albedo, zmap;
        uniform vec2 crop;
        uniform float evening,flash;
        void main(){
          vec2 uv=vec2(uv0.x*crop.x+crop.y,uv0.y);
          vec3 terrain=texture2D(albedo,uv).rgb;
          gl_FragDepth=texture2D(zmap,uv).r;
          gl_FragColor=vec4(terrain*mix(vec3(1.),vec3(.917,.729,.77),evening)+vec3(1.,.79,.44)*flash,1.);
        }
      `,
        depthTest: true,
        depthWrite: true,
        depthFunc: T.AlwaysDepth,
        uniforms: {
          albedo: { value: this.tone.texture },
          zmap: { value: this.plate.depthTexture },
          crop: { value: new T.Vector2(1, 0) },
          evening: { value: 0 },
          flash: { value: 0 },
        },
      }),
    )
    this.layer.frustumCulled = false
    this.layer.renderOrder = -3000
  }
  private fit(width: number, height: number, expand: number) {
    const padded = Math.ceil(width * (1 + expand))
    this.ratio = width / padded
    this.plate.setSize(padded, height)
    this.tone.setSize(padded, height)
    this.polish.uniforms.px.value.set(1 / padded, 1 / height)
    this.needsDraw = true
  }
  resize(width: number, height: number) {
    this.fit(width, height, innerWidth >= 960 && innerHeight >= 625 ? 0.235 : 0)
  }
  prepare(
    gl: T.WebGLRenderer,
    scene: T.Scene,
    cam: T.OrthographicCamera,
    cycle: number,
    flash: number,
    cave: number,
    cold: number,
    edge: T.Vector3,
  ) {
    if (this.layer.parent !== scene) scene.add(this.layer)
    const w = cam.right - cam.left
    // At a photo zoom, re-render the static scene only when the camera moves.
    // Sampling the unzoomed plate here would soften the voxels and misalign depth.
    const zoomed = cam.zoom > 1
    const saved = this.passCamera
    if (
      zoomed !== this.zoomed ||
      (zoomed &&
        (cam.zoom !== saved.zoom ||
          cam.left !== saved.left ||
          cam.top !== saved.top ||
          !cam.position.equals(saved.position)))
    )
      this.needsDraw = true
    this.zoomed = zoomed
    if (this.needsDraw) {
      const c = this.passCamera
      c.copy(cam)
      if (!zoomed) {
        c.left = -w * 0.5
        c.right = c.left + w / this.ratio
      }
      c.updateProjectionMatrix()
      c.updateMatrixWorld()
      c.layers.set(2)
      gl.setRenderTarget(this.plate)
      gl.render(scene, c)
      this.polish.uniforms.span.value = (cam.top - cam.bottom) / cam.zoom
      this.polish.uniforms.cold.value = cold
      this.polish.uniforms.cave.value = cave
      this.polish.uniforms.edge.value = edge
      c.layers.set(0)
      gl.setRenderTarget(this.tone)
      gl.render(this.passScene, c)
      this.needsDraw = false
    }
    const u = this.layer.material.uniforms
    if (zoomed) u.crop.value.set(1, 0)
    else u.crop.value.set(this.ratio, (cam.left / w + 0.5) * this.ratio)
    u.evening.value = cycle
    u.flash.value = flash
  }
  invalidate() {
    this.needsDraw = true
  }
  dispose() {
    this.layer.removeFromParent()
    this.layer.material.dispose()
    this.xy.dispose()
    this.polish.dispose()
    this.plate.dispose()
    this.tone.dispose()
  }
}
