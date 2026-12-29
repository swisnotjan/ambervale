import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Scene, MeshBasicMaterial } from 'three'
import { zones } from '../src/sim/contract.ts'
import { sculpt, unpackMesh, type Prepared } from '../src/render/source.ts'
import { Festival } from '../src/render/festival.ts'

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
