import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, MeshBasicMaterial } from 'three'
import { zones } from '../src/sim/contract.ts'
import { sculpt, unpackMesh, type Prepared } from '../src/render/source.ts'
import { Festival } from '../src/render/festival.ts'
import { Stage } from '../src/render/set.ts'
import { TerrainCache, terrainBudget } from '../src/render/terrain-cache.ts'

test('all twenty source meshes in both detail modes have valid bounds, indices and wear masks', () => {
  for (const zone of zones)
    for (const compact of [false, true])
      for (let variant = 0; variant < 4; variant++) {
        const geometry = sculpt({ zone, variant, compact })
        const pos = geometry.getAttribute('position')
        const volume = geometry.boundingSphere!
        assert.ok(pos.count > 0 && pos.count % 4 === 0)
        assert.ok(volume.radius > 0 && Number.isFinite(volume.radius))
        for (const attr of ['normal', 'paint', 'excavate'])
          assert.equal(geometry.getAttribute(attr).count, pos.count)
        const index = geometry.getIndex()!
        assert.equal(index.count, pos.count * 1.5)
        assert.ok(index.array.every((n) => n < pos.count))
        assert.ok(pos.array.every(Number.isFinite))
        const mask = geometry.getAttribute('excavate')
        assert.equal(
          mask.array.some((n) => n > 0),
          zone === 'mine' || zone === 'forest' || zone === 'snow',
        )
        const info: Prepared = {
          zone,
          variant,
          compact,
          positions: pos.array as Float32Array,
          normals: geometry.getAttribute('normal').array as Int8Array,
          paint: geometry.getAttribute('paint').array as Uint8Array,
          excavate: mask.array as Uint8Array,
          index: index.array as Uint16Array | Uint32Array,
          sphere: [volume.center.x, volume.center.y, volume.center.z, volume.radius],
        }
        const received = unpackMesh(info)
        assert.ok(received.boundingSphere!.equals(volume))
        assert.equal(received.getAttribute('paint').array, geometry.getAttribute('paint').array)
        assert.equal(received.getAttribute('normal').normalized, true)
        assert.equal(received.getAttribute('excavate').normalized, true)
        received.dispose()
        geometry.dispose()
      }
})

test('switching or hiding garlands releases exactly one scene object', () => {
  const scene = new Scene(),
    material = new MeshBasicMaterial()
  const festival = new Festival(scene, material)
  for (const zone of zones) {
    festival.set(zone)
    assert.ok(festival.visible)
    const [mesh] = scene.children
    festival.set(zone)
    assert.equal(scene.children.length, 1)
    assert.equal(scene.children[0], mesh)
  }
  festival.set()
  assert.equal(festival.visible, false)
  assert.equal(scene.children.length, 0)
  material.dispose()
})

function landscape(zone: (typeof zones)[number], restored: boolean, count = 3) {
  const stage = new Stage(zone, restored, 123, count)
  for (let i = 0; i < count; i++) stage.b.tile((i % 200) - 100, i % 3, Math.floor(i / 200), 2, 1, 0x437281)
  return { stage, surface: stage.b.finishTerrain(), actors: [] }
}

test('a region round trip keeps the original faces, large and small indices and terrain bounds', () => {
  const cache = new TerrainCache(terrainBudget(8, false))
  for (const n of [3, 17000]) {
    const data = landscape('forest', true, n)
    const index = data.surface.index!.array.slice()
    const p = data.surface.attributes.position.array
    const radius = data.surface.boundingSphere!.radius
    for (let i = 0; i < p.length; i += 3) assert(Math.hypot(p[i], p[i + 1], p[i + 2]) <= radius + 1e-8)
    data.surface.dispose()
    cache.keep(data)
    assert.equal(data.surface.index, null)
    assert(cache.byteLength > 0)
    const back = cache.take('forest', true)!
    assert.equal(back.stage, data.stage)
    assert.equal(back.surface.attributes.position.array, p)
    assert.deepEqual(back.surface.index!.array, index)
    assert.equal(cache.byteLength, 0)
  }
})

test('terrain is evicted on restoration, a tight memory budget, and page or context release', () => {
  const cache = new TerrainCache(500_000)
  cache.keep(landscape('mine', false))
  assert.equal(cache.take('mine', true), undefined)
  assert.equal(cache.byteLength, 0)
  cache.keep(landscape('meadow', true))
  cache.keep(landscape('snow', false))
  assert.equal(cache.take('meadow', true), undefined)
  assert(cache.take('snow', false))
  cache.keep(landscape('mine', true, 5000))
  assert.equal(cache.byteLength, 0)
  const mesh = landscape('forest', true, 3000)
  cache.keep({ ...landscape('snow', true), source: [1, mesh.surface] })
  const snow = cache.take('snow', true)!
  assert(snow && !snow.source)
  cache.keep(landscape('river', false))
  cache.clear()
  assert.equal(cache.byteLength, 0)
  assert.equal(cache.take('river', false), undefined)
  const tiny = new TerrainCache(terrainBudget(2, false))
  tiny.keep(landscape('river', false))
  assert.equal(tiny.byteLength, 0)
  assert(terrainBudget(undefined, true) < terrainBudget(4, false))
  assert(terrainBudget(4, false) < terrainBudget(8, false))
})
