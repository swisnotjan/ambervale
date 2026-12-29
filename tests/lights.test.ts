import test from 'node:test'
import assert from 'node:assert/strict'
import { createGame, lenses, glass, availableGlass, orders, zones, canFit, type Lens } from '../src/sim/index.ts'

function atPort(loads: number) {
  const sim = createGame()
  sim.s.step = orders.length
  for (const z of zones) sim.s.harbor.docks[z].loads = loads
  return sim
}
test('Lighthouse purchases require building progress and a deliberate action', () => {
  const game = createGame()
  assert(!game.fitLens('day'))
  for (const id of lenses.slice(1)) {
    const g = atPort(0)
    const s = g.s
    for (const [item, n] of Object.entries(glass[id].cost)) g.collect({ id: item as keyof typeof s.bag, count: n })
    s.coins = glass[id].coins
    assert(!g.fitLens(id, true))
    for (const z of zones) s.harbor.docks[z].loads = 25
    if (glass[id].voyages) {
      assert(!g.fitLens(id, true))
      s.harbor.docks.forest.loads += glass[id].voyages
    }
    assert(availableGlass(s, id))
    assert(canFit(s, id))
    const snapshot = structuredClone(s)
    assert(!g.fitLens(id))
    assert.deepEqual(s, snapshot)
    s.coins--
    assert(!g.fitLens(id, true))
    s.coins++
    const [item] = Object.keys(glass[id].cost) as (keyof typeof s.bag)[]
    s.bag[item]--
    assert(!g.fitLens(id, true))
    s.bag[item]++
    assert.deepEqual(s, snapshot)
    assert(g.fitLens(id, true))
    assert.equal(s.coins, 0)
    assert.equal(s.bag[item], 0)
    assert(g.fitLens('day'))
    assert(g.fitLens(id))
    assert(g.fitLens(id, true))
    assert.equal(s.coins, 0)
    assert.equal(s.bag[item], 0)
    assert.deepEqual(s.harbor.collection, ['day', id])
    assert.equal(s.harbor.lens, id)
    assert.deepEqual(createGame(s).s.harbor, s.harbor)
  }
})
test('Legacy and malformed lighting never equip a locked lens or spend on load', () => {
  const g = atPort(1)
  const old = structuredClone(g.s)
  Reflect.deleteProperty(old.harbor, 'lens')
  Reflect.deleteProperty(old.harbor, 'collection')
  assert.deepEqual(createGame(old).s.harbor, g.s.harbor)
  const raw = {
    ...old,
    harbor: {
      ...old.harbor,
      lens: 'lanterns',
      collection: [2, '__proto__', 'blossom', 'day', 'blossom', false, 'lanterns', 'sunset'],
    },
  }
  const restored = createGame(raw)
  assert.equal(restored.s.harbor.lens, 'day')
  assert.deepEqual(restored.s.harbor.collection, ['day', 'blossom'])
  assert(!restored.fitLens('constructor' as Lens, true))
  assert(!restored.fitLens('aurora', true))
  assert(restored.fitLens('blossom'))
  assert.equal(restored.s.coins, g.s.coins)
})
test('Lens choice changes neither the harvest nor the random sequence', () => {
  const a = atPort(35)
  const b = createGame(a.s, () => 0.13)
  const c = createGame(a.s, () => 0.13)
  b.s.harbor.collection = [...lenses]
  assert(b.fitLens('lanterns'))
  for (const z of zones) {
    assert(b.travel(z) && c.travel(z))
    for (let i = 0; i < 130; i++) assert.deepEqual(b.hit(i === 19, i % 10 === 5), c.hit(i === 19, i % 10 === 5))
  }
})
