import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Outing } from '../src/sim/outing.ts'
import { createGame, zones, outings, hearts, invited, nextPlay, playStars, orders, raw } from '../src/sim/index.ts'
import { randomSeed } from '../tools/balance.ts'
import { activityMesh } from '../src/render/outing.ts'

test('all outings can be won from their visible signals, at low and high frame rates', () => {
  for (const z of zones)
    for (let seed = 1; seed <= 60; seed++) {
      const game = new Outing(z, randomSeed(seed), seed % 2 === 0)
      const memory = new Map<number, number>()
      const watch: number[] = []
      const dt = [1 / 60, 1 / 24, 0.089][seed % 3]
      let next = 0
      for (let i = 0; i < 42 / dt && !game.done; i++) {
        game.step(dt)
        next -= dt
        for (const event of game.drain()) if (event.type === 'watch') watch.push(event.id)
        if (z === 'snow' && game.preview) for (const q of game.spots) if (q.open) memory.set(q.id, q.value)
        if (game.preview || next > 0) continue
        const { spots } = game
        if (z === 'forest') {
          const f = spots.find((q) => q.show && q.y > 0.43)
          if (f) game.choose(f.id)
        } else if (z === 'mine' && watch.length) {
          game.choose(watch.shift()!)
        } else if (z === 'river' && game.green) {
          game.choose(0)
        } else if (z === 'meadow') {
          const flower = spots.find((q) => q.lit)
          if (flower) game.choose(flower.id)
        } else if (z === 'snow') {
          const picked = spots.find((q) => q.open && !q.matched)
          const button = spots.find((q) => !q.open && (!picked || memory.get(q.id) === memory.get(picked.id)))
          if (button) game.choose(button.id)
        }
        next = 0.244
      }
      assert(game.done)
      assert.equal(game.right, outings[z].goal, z + ' seed ' + seed)
      assert.equal(playStars(z, game.right), 3)
      const won = game.right
      for (let i = 0; i < 9; i++) game.choose(i)
      assert.equal(game.right, won)
    }
})

test('inactivity never awards loot, river taps cannot be spammed and missed pairs close', () => {
  for (const z of zones) {
    const game = new Outing(z, randomSeed(45))
    for (let i = 0; i < 2010; i++) game.step(1 / 48)
    assert(game.done)
    assert.equal(game.right, 0)
    assert.equal(playStars(z, game.right), 0)
  }
  const fishing = new Outing('river', randomSeed(111))
  for (let i = 0; i < 800; i++) {
    fishing.step(0.022)
    fishing.choose(0)
  }
  assert.equal(fishing.right, 0)
  const memory = new Outing('snow', randomSeed(65))
  memory.step(2)
  const first = memory.spots[0],
    miss = memory.spots.find((t) => t.value !== first.value)!
  memory.choose(first.id)
  memory.choose(first.id)
  memory.choose(miss.id)
  assert(first.open && miss.open)
  assert.equal(memory.right, 0)
  memory.step(0.66)
  assert(!first.open && !miss.open)
})

test('each invitation lasts until a scored round, grants one bundle and never changes the pinned order', () => {
  const sim = createGame()
  const s = sim.s
  for (let i = 0; i < 20; i++) sim.hit()
  sim.greet()
  assert(!invited(s))
  s.step = orders.length
  assert(invited(s))
  for (const z of zones) {
    sim.travel(z)
    sim.greet()
    for (let i = 0; i < 22; i++) {
      const n = nextPlay(s.bonds[z])
      for (let j = 0; j < n; j++) sim.hit()
      assert(invited(s))
      const before = structuredClone(s)
      for (const bad of [NaN, 0, -1, Infinity, outings[z].goal + 0.5, 9999]) {
        assert.equal(sim.finishOuting(bad), undefined)
        assert.deepEqual(s, before)
      }
      const drops = sim.finishOuting(outings[z].goal)!
      assert(drops.length === 4 && drops.every((d) => d.count > 0))
      assert.equal(s.bag[raw[z][2]] - before.bag[raw[z][2]], 3)
      assert.equal(s.bag[raw[z][3]] - before.bag[raw[z][3]], 2)
      assert(!invited(s))
      assert.equal(sim.finishOuting(outings[z].goal), undefined)
      assert.deepEqual(createGame(s).s.bonds, s.bonds)
    }
    assert.equal(hearts(s.bonds[z]), 5)
    assert.equal(s.bonds[z].rounds, 22)
  }
  assert.equal(s.harbor.focus, 'forest')
})

test('a scored game counts real rare finds and harvest points but cannot clear a required source', () => {
  const setup = createGame()
  const s = setup.s
  s.step = orders.length
  setup.greet()
  const d = s.harbor.docks.forest
  for (const [loads, work] of [
    [0, 36],
    [1, 0],
    [2, 3],
    [4, 0],
  ]) {
    d.loads = loads
    d.work = 0
    s.bonds.forest.charge = 195
    assert(setup.finishOuting(outings.forest.goal))
    assert.equal(d.work, work)
    assert.deepEqual(createGame(s).s.harbor, s.harbor)
  }
})

test('activity props have complete geometry, including all tile faces', () => {
  for (const z of zones)
    for (let i = 0; i < (z === 'snow' ? 4 : z === 'mine' ? 3 : 1); i++)
      for (const lit of [false, true]) {
        const g = activityMesh(z, i, lit)
        assert(g.boundingSphere && g.boundingSphere.radius > 0.1 && g.boundingSphere.radius < 3)
        assert(g.index && g.index.count > 0 && g.index.count % 6 === 0)
        for (const n of g.getAttribute('position').array) assert(Number.isFinite(n))
        g.dispose()
      }
})
