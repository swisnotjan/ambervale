import * as T from 'three'
import type { Zone } from '../sim/contract'
import { Builder } from './model'
import { oak } from './nature'
import { ore } from './mine'
import { wheat } from './farm'
import { bobber } from './river'
import { cluster } from './ridge'
import { coat } from './wear'

export interface Shape {
  zone: Zone
  variant: number
  compact: boolean
}

export interface Prepared extends Shape {
  positions: Float32Array
  normals: Int8Array
  paint: Uint8Array
  excavate: Uint8Array
  index: Uint16Array | Uint32Array
  sphere: [number, number, number, number]
}

export function sculpt({ zone, variant, compact }: Shape) {
  const b = new Builder(1958, zone === 'river' ? 512 : 65536)
  if (zone === 'mine') b.at(0, 0, 0, 0.184, () => ore(b, variant))
  else if (zone === 'meadow') b.at(0, 0, 0, 0.468, () => wheat(b, variant))
  else if (zone === 'river') bobber(b, variant)
  else if (zone === 'snow') cluster(b, variant)
  else b.at(0, 0, 0, -0.207, () => oak(b, variant, true, compact))
  const geometry = b.finish(compact && zone !== 'river')
  coat(geometry, zone)
  return geometry
}

// No per-vertex copies on the animation thread. The worker transfers the arrays outright.
export function unpackMesh(data: Prepared) {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.BufferAttribute(data.positions, 3))
  geometry.setAttribute('normal', new T.BufferAttribute(data.normals, 3, true))
  geometry.setAttribute('paint', new T.BufferAttribute(data.paint, 4, true))
  geometry.setAttribute('excavate', new T.BufferAttribute(data.excavate, 2, true))
  geometry.setIndex(new T.BufferAttribute(data.index, 1))
  const [x, y, z, r] = data.sphere
  geometry.boundingSphere = new T.Sphere(new T.Vector3(x, y, z), r)
  return geometry
}
