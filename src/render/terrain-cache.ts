import type { BufferGeometry } from 'three'
import type { Zone } from '../sim/contract'
import { quadIndex } from './model'
import { ShadeMap } from './light'
import type { Stage } from './set'

interface RegionMeshes {
  stage: Stage
  surface: BufferGeometry
  actors: BufferGeometry[]
  source?: [number, BufferGeometry]
}

const MiB = 1024 * 1024
export function terrainBudget(memory: number | undefined, touch: boolean) {
  if (memory && memory <= 2) return 0
  if (touch) return 40 * MiB
  if (memory && memory <= 4) return 64 * MiB
  return 128 * MiB
}

function bytes(g: BufferGeometry) {
  let total = g.index?.array.buffer.byteLength ?? 0
  for (const attr of Object.values(g.attributes)) total += attr.array.buffer.byteLength
  return total
}

/**
 * Only detached CPU meshes live here. The renderer releases their GL buffers on
 * departure. The terrain is deterministic for each region and restoration state.
 * Animation, lighting, harvest damage, drops and rewards always come from play.
 */
export class TerrainCache {
  private entries = new Map<Zone, { scene: RegionMeshes; size: number }>()
  private used = 0
  constructor(readonly budget: number) {}
  get byteLength() {
    return this.used
  }
  clear() {
    this.entries.clear()
    this.used = 0
  }
  private remove(zone: Zone) {
    const entry = this.entries.get(zone)
    if (!entry) return
    this.entries.delete(zone)
    this.used -= entry.size
    return entry.scene
  }
  take(zone: Zone, restored: boolean) {
    const scene = this.remove(zone)
    if (scene && scene.stage.restored === restored) {
      scene.surface.setIndex(quadIndex(scene.surface.attributes.position.count / 4))
      return scene
    }
  }
  keep(scene: RegionMeshes) {
    if (!this.budget) return
    this.remove(scene.stage.zone)
    // The terrain's triangle pattern is always the same. Rebuilding the index
    // on return saves nearly a quarter of the parked landscape data.
    scene.surface.setIndex(null)
    let size = ShadeMap.N ** 2 + bytes(scene.surface)
    for (const mesh of scene.actors) size += bytes(mesh)
    if (size > this.budget) return
    if (scene.source) {
      const extra = bytes(scene.source[1])
      if (size + extra <= this.budget) size += extra
      else scene.source = undefined
    }
    while (this.used + size > this.budget) this.remove(this.entries.keys().next().value!)
    this.entries.set(scene.stage.zone, { scene, size })
    this.used += size
  }
}
