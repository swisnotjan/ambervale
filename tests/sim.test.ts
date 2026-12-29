import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  canPay,
  craftLimit,
  createGame,
  firstStep,
  goods,
  isGameSave,
  items,
  levelThreshold,
  festive,
  decorations,
  locales,
  MAX_LEVEL,
  MAX_TOOL,
  orders,
  perks,
  perkText,
  planCraft,
  raw,
  recipes,
  zones,
  type Costs,
  type Item,
  type Simulation,
  type State,
} from '../src/sim/index.ts'
import { asPairs, randomSeed, run } from '../tools/balance.ts'
import { compare } from '../tools/balance-compare.ts'

function snapshot(sim: Simulation): State {
  return JSON.parse(JSON.stringify(sim.s))
}

function harvest(sim: Simulation, special = false, precise = false) {
  const result = sim.hit(special, precise)
  result.drops.forEach(sim.collect)
  return result
}

function grant(sim: Simulation, cost: Costs) {
  for (const [id, count] of asPairs(cost)) sim.collect({ id, count })
}

function unlockedStage(step: number, random: () => number = () => 0.99999): Simulation {
  const start = createGame().s
  return createGame({ ...start, step }, random)
}
test('only completed requests earn decorations and their thresholds survive a save', () => {
  const sim = unlockedStage(30, randomSeed(447))
  assert.equal(decorations(sim.s.deliveries), 0)
  for (let n = 1; n <= 33; n++) {
    const slot = n % 3
    grant(sim, sim.s.contracts[slot].cost)
    assert.ok(sim.complete(slot))
    const restored = createGame(snapshot(sim))
    assert.equal(restored.s.deliveries, n)
    const earned = Math.min(Math.floor(n / 5), 5)
    assert.equal(decorations(n), earned)
    assert.deepEqual(
      zones.filter((z) => festive(z, restored.s.deliveries)),
      zones.slice(0, earned),
    )
  }
})

test('visitor album survives travel and reload, preserves old saves and ignores locked visitors', () => {
  const sim = unlockedStage(0)
  assert.equal(sim.greet(), true)
  assert.equal(sim.greet(), false)
  assert.equal(sim.s.stats.hits, 0)
  assert.equal(sim.s.coins, 0)
  const invalid = snapshot(sim)
  invalid.friends.snow = true
  assert.equal(createGame(invalid).s.friends.snow, false)
  const early = { ...invalid, friends: undefined }
  assert.ok(Object.values(createGame(early).s.friends).every((v) => !v))
  const rich = unlockedStage(30)
  for (const z of zones) {
    assert.ok(rich.travel(z))
    assert.ok(rich.greet())
  }
  const restored = createGame(snapshot(rich))
  for (const z of zones) {
    restored.travel(z)
    assert.equal(restored.greet(), false)
  }
})

test('no tutorial gates or hidden rewards, pickups are credited exactly when collected', () => {
  const sim = createGame(undefined, () => 0.999)
  assert.equal(sim.s.zone, 'forest')
  assert.equal(sim.s.points, 0)
  assert.equal(sim.level().level, 1)
  assert.equal(sim.s.contracts.length, 0)
  assert.deepEqual(orders[0].cost, { wood: 8 })
  assert.equal(sim.travel('mine'), false)
  assert.equal(sim.complete(), false)
  const first = sim.hit()
  assert.equal(first.drops[0].id, 'wood')
  assert.equal(first.broken, false)
  assert.equal(sim.s.bag.wood, 0)
  first.drops.forEach(sim.collect)
  assert.equal(sim.s.bag.wood, 1)
  for (let i = 0; i < 7; i++) harvest(sim)
  assert.equal(sim.s.nodes.forest.variant, 1)
  assert(sim.complete())
  assert.equal(sim.s.step, 1)
  assert.equal(sim.s.found.wood - sim.s.bag.wood, 8)
  assert.equal(sim.complete(), false)
})

test('only aimed sparks fill a cache, across quiet hits, travel and reload', () => {
  const g = unlockedStage(4)
  assert.equal(g.s.stats.precise, 0)
  assert(!harvest(g, false, true).shower)
  assert(!harvest(g, true).shower)
  for (let i = 0; i < 15; i++) assert(!harvest(g).shower)
  assert(!harvest(g, false, true).shower)
  assert.equal(g.s.stats.precise, 2)
  const restored = createGame(snapshot(g), () => 0.99999)
  restored.travel('mine')
  const result = restored.hit(false, true)
  assert(result.shower)
  assert.equal(restored.s.stats.precise, 3)
  assert.equal(restored.s.bag.stone, 0)
  assert.deepEqual(result.drops, [
    { id: 'stone', count: 6 },
    { id: 'ore', count: 2 },
  ])
  assert(!harvest(restored, false, true).shower)
  const older = snapshot(restored)
  Reflect.deleteProperty(older.stats, 'precise')
  assert.equal(createGame(older).s.stats.precise, 0)
  const lucky = createGame(undefined, () => 0)
  for (let i = 0; i < 11; i++) assert(!harvest(lucky).shower)
  assert.equal(lucky.s.stats.precise, 0)
})

test('four variants per site, guaranteed fallback rarity and no resetting a node on travel', () => {
  const sim = unlockedStage(orders.length)
  for (const z of zones) {
    assert(sim.travel(z))
    const [main, secondary, rare, bonus] = raw[z]
    const before = snapshot(sim).nodes[z]
    const event = harvest(sim, true)
    assert(event.broken && event.drops.some((d) => d.id === bonus))
    assert.deepEqual(sim.s.nodes[z], before)
    const variants: number[] = []
    for (let n = 0; n < 8; n++) {
      variants.push(sim.s.nodes[z].variant)
      let strike
      do {
        strike = harvest(sim)
        assert(strike.drops.some((d) => d.id === main))
        assert(strike.drops.every((d) => d.count > 0 && Number.isInteger(d.count)))
      } while (!strike.broken)
      assert(strike.drops.some((d) => d.id === secondary))
      assert.equal(sim.s.bag[rare], n === 7 ? 1 : 0)
    }
    assert.deepEqual(variants, [0, 1, 2, 3, 0, 1, 2, 3])
    const precise = harvest(sim, false, true)
    assert(precise.crit)
    assert.equal(precise.damage, 2 * sim.damage(z))
    const saved = snapshot(sim).nodes[z]
    assert(sim.travel(z === 'mine' ? 'forest' : 'mine'))
    assert(sim.travel(z))
    assert.deepEqual(sim.s.nodes[z], saved)
  }
  assert.equal(sim.s.stats.specials, zones.length)
})

test('material and recipe graph is acyclic, every objective is available at its stage', () => {
  assert.deepEqual(zones.map(firstStep), [0, 4, 10, 16, 22])
  assert.equal(orders.filter((o) => o.landmark).length, 5)
  assert.equal(orders.length, 30)
  assert.equal(new Set(orders.map((o) => o.title)).size, orders.length)
  assert.equal(Object.keys(items).length, new Set([...zones.flatMap((z) => raw[z]), ...goods]).size)
  const known = new Set<Item>()
  for (const z of zones) {
    assert.equal(locales[z].sources.length, 4)
    for (const key of raw[z]) {
      known.add(key)
      assert.equal(items[key].zone, z)
    }
  }
  for (const r of recipes) {
    assert(!known.has(r.id))
    assert.equal(items[r.id].kind, 'made')
    assert(Number.isInteger(r.count) && r.count > 0)
    for (const [key, count] of asPairs(r.cost)) {
      assert(known.has(key), 'dependency of ' + r.id + ' missing or after it')
      assert(firstStep(items[key].zone) <= r.step)
      assert((recipes.find((prev) => prev.id === key)?.step ?? 0) <= r.step)
      assert(Number.isSafeInteger(count) && count > 0)
    }
    known.add(r.id)
  }
  assert.deepEqual([...known].sort(), Object.keys(items).sort())
  for (const [i, task] of orders.entries()) {
    assert(firstStep(task.zone) <= i)
    assert(asPairs(task.cost).length <= 4)
    assert(recipes.filter((r) => r.step === i).length <= 1)
    const plan = planCraft(task.cost, {})
    for (const [key, n] of asPairs(plan.needs)) {
      assert(firstStep(items[key].zone) <= i)
      assert.notEqual(items[key].kind, 'bonus', 'temporary sources must remain optional')
      assert(n > 0 && Number.isSafeInteger(n))
    }
    for (const op of plan.batches) assert(recipes.find((r) => r.id === op.id)!.step <= i)
  }
})

test('ordinary sources can drop rare items before depletion, each tool rank improves a full harvest cycle', () => {
  for (const z of zones) {
    const lucky = unlockedStage(orders.length, () => 0)
    assert(lucky.travel(z))
    const find = harvest(lucky)
    assert(!find.broken)
    assert.equal(lucky.s.found[raw[z][2]], 1)

    let previous = 0
    for (let rank = 1; rank <= MAX_TOOL; rank++) {
      const sim = unlockedStage(orders.length)
      assert(sim.travel(z))
      sim.s.tools[z] = rank
      while (sim.s.nodes[z].cleared < 4) harvest(sim)
      const rate = sim.s.found[raw[z][0]] / sim.s.stats.hits
      assert(rate > previous, `${z} rank ${rank} should improve yield per strike`)
      previous = rate
    }
  }
})

test('planner executes random mixed orders from limited inventory without overcrafting', () => {
  const rng = randomSeed(1822)
  const keys = Object.keys(items) as Item[]
  for (let n = 0; n < 100; n++) {
    const sim = unlockedStage(orders.length, rng)
    const cost: Costs = {}
    for (const id of keys) {
      if (rng() < 0.5) sim.collect({ id, count: Math.ceil(rng() * 20) })
      if (rng() < 0.25) cost[id] = Math.ceil(rng() * 7)
    }
    const initial = snapshot(sim).bag
    const plan = planCraft(cost, initial)
    grant(sim, plan.needs)
    for (const op of plan.batches) assert(sim.craft(op.id, op.batches))
    assert(canPay(cost, sim.s.bag))
    for (const [id] of asPairs(plan.needs)) {
      assert.equal(sim.s.bag[id], cost[id] ?? 0)
    }
    for (const op of plan.batches) assert.equal(sim.s.bag[op.id], cost[op.id] ?? 0)
  }
})

test('orders with shared dependencies reserve each ingredient once', () => {
  const sim = unlockedStage(29, randomSeed(4))
  const target = { beacon: 1, compass: 3, lens: 5, glass: 2, wire: 8, lantern: 4 }
  grant(sim, { compass: 1, lens: 4, wire: 7, glass: 5, silver: 80, ingot: 7 })
  const before = snapshot(sim)
  const plan = planCraft(target, sim.s.bag)
  assert.deepEqual(sim.s, before)
  assert.equal(plan.batches.find((r) => r.id === 'compass')?.batches, 6)
  assert.equal(plan.batches.find((r) => r.id === 'lens')?.batches, 15)
  assert.equal(plan.batches.find((r) => r.id === 'glass')?.batches, 95)
  assert.equal(new Set(plan.batches.map((op) => op.id)).size, plan.batches.length)
  grant(sim, plan.needs)
  for (const op of plan.batches) assert(sim.craft(op.id, op.batches))
  assert(canPay(target, sim.s.bag))
  assert.deepEqual(planCraft(target, sim.s.bag), { needs: {}, batches: [] })
  for (const key of Object.keys(plan.needs) as Item[]) assert.equal(sim.s.bag[key], 0)
})

test('failed crafting, purchases and orders are atomic, successful batches have exact output', () => {
  const sim = createGame()
  grant(sim, { wood: 68, ore: 100 })
  const start = snapshot(sim)
  assert(!sim.craft('board'))
  assert(!sim.craft('ingot'))
  assert(!sim.improve('forest'))
  assert(!sim.improve('mine'))
  assert(!sim.learn('tempo'))
  assert(!sim.complete(-1))
  assert(!sim.complete(0.5))
  assert.deepEqual(sim.s, start)
  assert(sim.complete())
  assert.equal(craftLimit(recipes[0], sim.s.bag), 6)
  const stock = snapshot(sim)
  for (const amount of [0, -4, 1.1, 7, Number.NaN, Number.MAX_SAFE_INTEGER, Infinity]) {
    assert(!sim.craft('board', amount))
  }
  assert(!sim.craft('wood'))
  assert.deepEqual(sim.s, stock)
  assert(sim.craft('board', 5))
  assert.equal(sim.s.bag.board, 5)
  assert.equal(sim.s.bag.wood, 10)
  assert.equal(sim.s.stats.crafts, 5)
  assert(sim.complete())
  assert.equal(sim.s.bag.board, 1)
  assert.equal(sim.s.found.board, 5)
})

test('all XP thresholds, one point per level, exact perk values and caps', () => {
  const sim = createGame()
  for (let level = 1; level <= MAX_LEVEL; level++) {
    sim.s.xp = levelThreshold(level)
    assert.equal(sim.level().level, level)
    assert(sim.level().total > 0)
    assert.equal(sim.level().filled, level === MAX_LEVEL ? sim.level().total : 0)
    if (level > 1) {
      sim.s.xp--
      assert.equal(sim.level().level, level - 1)
    }
  }
  const maxed = createGame({ ...sim.s, xp: levelThreshold(MAX_LEVEL) })
  const old = [maxed.holdDelay(), maxed.magnetDelay(), maxed.critChance()]
  assert.equal(maxed.s.points, MAX_LEVEL - 1)
  assert.equal(maxed.learn('toString'), false)
  for (const skill of perks) {
    assert(perkText(skill.id, 0))
    assert.notEqual(perkText(skill.id, 0), perkText(skill.id, skill.max))
    for (let r = 0; r < skill.max; r++) assert(maxed.learn(skill.id))
    assert.equal(maxed.learn(skill.id), false)
  }
  assert.equal(maxed.s.points, 0)
  assert(maxed.holdDelay() < old[0] && maxed.holdDelay() > 0)
  assert(maxed.magnetDelay() < old[1] && maxed.magnetDelay() > 0)
  assert(maxed.critChance() > old[2] && maxed.critChance() < 1)
  harvest(maxed, true)
  assert.equal(maxed.s.bag.berry, 1 + maxed.s.perks.bloom)
  assert.equal(maxed.s.points, 0)
})

test('side deliveries count separately, never auto-refresh and reload safely', () => {
  const sim = unlockedStage(2, randomSeed(32))
  assert.equal(sim.s.contracts.length, 3)
  for (let i = 0; i < sim.s.contracts.length; i++) {
    const offer = sim.s.contracts[i]
    const before = snapshot(sim).contracts
    grant(sim, offer.cost)
    assert(sim.complete(i))
    assert.notEqual(sim.s.contracts[i].title, offer.title)
    assert.equal(sim.s.step, 2)
    assert.equal(sim.s.deliveries, i + 1)
    assert.deepEqual(
      sim.s.contracts.filter((_, n) => n !== i),
      before.filter((_, n) => n !== i),
    )
    assert.deepEqual(createGame(snapshot(sim)).s, sim.s)
  }
})

test('unknown or broken imports cannot inject text, values, unavailable upgrades or locked locations', () => {
  for (const data of [null, undefined, [], {}, { version: 1 }, 'bad data', false, { version: 2 }]) {
    assert(!isGameSave(data))
    assert.deepEqual(createGame(data).s, createGame().s)
  }
  const altered = snapshot(unlockedStage(2))
  altered.coins = -400
  altered.bag.wood = Infinity
  altered.bag.resin = 5.9
  altered.found.resin = 1
  altered.stats.seconds = NaN
  altered.points = 100
  altered.tools.mine = 8
  altered.tools.forest = 5000
  altered.perks.tempo = 80
  altered.perks.bad = 3
  altered.zone = 'snow'
  altered.nodes.forest = { hp: -3, max: 30, variant: 999, cleared: 2 }
  altered.contracts[0].coins = 99999
  altered.contracts[0].cost = { opal: -1 }
  altered.contracts[0].story = '<script>alert(1)</script>'
  altered.contracts[1].title = '<button>bad</button>'
  const sim = createGame(altered, randomSeed(3))
  const s = sim.s
  assert.equal(s.coins + s.bag.wood + s.stats.seconds + s.points + s.perks.tempo, 0)
  assert(!Object.hasOwn(s.perks, 'bad'))
  assert.equal(s.tools.mine, 1)
  assert.equal(s.tools.forest, 2)
  assert.equal(s.bag.resin, 5)
  assert.equal(s.found.resin, 5)
  assert.equal(s.zone, 'forest')
  assert.equal(s.nodes.forest.variant, 2)
  assert.equal(s.nodes.forest.hp, s.nodes.forest.max)
  assert(s.contracts[0].coins < 99999 && !s.contracts[0].cost.opal)
  assert(!JSON.stringify(s).includes('<'))
  assert(sim.hit().drops.length > 0)
})

test('campaign is completable from a blank save on different builds, including no rare rolls', () => {
  for (const mode of ['hold', 'active', 'workshop', 'collector', 'plain', 'unlucky'] as const) {
    let checked = 0
    const result = run(mode, 19, (state, sim) => {
      const expected = zones.filter((z) => firstStep(z) <= state.step)
      assert.deepEqual(zones.filter(sim.unlocked), expected)
      assert.equal(state.zone === 'forest' || sim.unlocked(state.zone), true)
      assert.deepEqual(createGame(snapshot(sim)).s, state)
      assert(Object.keys(items).every((k) => state.found[k as Item] >= state.bag[k as Item]))
      checked++
    })
    assert.equal(checked, orders.length)
    assert.equal(result.final.step, orders.length)
    assert.equal(result.final.found.beacon, 1)
    assert.equal(result.final.bag.beacon, 0)
    assert(result.final.stats.hits > 0 && result.final.stats.crafts > 0)
    if (mode === 'hold') {
      assert(result.samples[3].sec >= 90 && result.samples[3].sec <= 180)
      // A quick first unlock, then a multi-session route through the late chapters.
      assert(result.elapsed >= 110 * 60 && result.elapsed <= 180 * 60)
      assert(result.longest < 6 * 60)
    }
    if (mode === 'unlucky') assert.equal(result.final.stats.specials, 0)
  }
})

test('after lighting the lighthouse all five final ranks, all skills and every collection entry remain reachable', () => {
  const sim = createGame(run('hold', 5).final, randomSeed(45))
  const { s } = sim
  assert(!sim.complete())
  for (const z of zones) {
    assert(sim.travel(z))
    let counter = 0
    while (sim.toolCost(z)) {
      if (sim.improve(z)) continue
      harvest(sim, ++counter % 75 === 0)
      assert(counter < 15000, 'unreachable rank in ' + z)
    }
    assert.equal(s.tools[z], MAX_TOOL)
    assert.equal(sim.improve(z), false)
    const missed = raw[z][3]
    if (!s.found[missed]) harvest(sim, true)
  }
  let counter = 0
  while (sim.level().level < MAX_LEVEL && counter++ < 360000) harvest(sim)
  assert.equal(sim.level().level, MAX_LEVEL)
  while (s.points) assert(perks.some((p) => sim.learn(p.id)))
  assert(perks.every((p) => s.perks[p.id] === p.max))
  // The orrery belongs to the harbor, so its recipe only appears after the beacon.
  assert(!s.found.orrery)
  for (const [id, n] of asPairs(planCraft({ orrery: 1 }, s.bag).needs)) {
    assert(sim.travel(items[id].zone))
    const target = s.bag[id] + n
    let tries = 0
    while (s.bag[id] < target) {
      harvest(sim)
      assert(++tries < 5000)
    }
  }
  for (const op of planCraft({ orrery: 1 }, s.bag).batches) assert(sim.craft(op.id, op.batches))
  assert.equal(s.bag.orrery, 1)
  assert(Object.values(s.found).every((n) => n > 0))
  assert.deepEqual(createGame(snapshot(sim)).s, s)
  assert.equal(s.contracts.length, 3)
})

test('all three economy prototypes complete at comparable labour budgets', () => {
  const designs = compare(12)
  assert.equal(designs.tools.travel, 4)
  assert.equal(designs.tools.earlierPct, 0)
  assert(designs.plots.earlierPct > 0 && designs.orders.earlierPct > 0)
  assert(designs.orders.itemsSpent > designs.tools.itemsSpent)
  assert(designs.orders.maxNewRecipes < designs.plots.maxNewRecipes)
  const values = Object.values(designs).map((d) => d.hits)
  assert(Math.max(...values) / Math.min(...values) < 1.15)
})
