import { sculpt, type Prepared, type Shape } from './source'

self.onmessage = ({ data }: MessageEvent<Shape>) => {
  const g = sculpt(data)
  const {
    center: { x, y, z },
    radius,
  } = g.boundingSphere!
  const mesh: Prepared = {
    ...data,
    positions: g.getAttribute('position').array as Float32Array,
    normals: g.getAttribute('normal').array as Int8Array,
    paint: g.getAttribute('paint').array as Uint8Array,
    excavate: g.getAttribute('excavate').array as Uint8Array,
    index: g.getIndex()!.array as Uint16Array | Uint32Array,
    sphere: [x, y, z, radius],
  }
  self.postMessage(mesh, {
    transfer: [
      mesh.positions.buffer,
      mesh.normals.buffer,
      mesh.paint.buffer,
      mesh.excavate.buffer,
      mesh.index.buffer,
    ],
  })
}
