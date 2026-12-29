import { test } from 'node:test'
import assert from 'node:assert/strict'
import { asPairs, randomSeed } from '../tools/balance.ts'
import { sail } from '../tools/harbor-balance.ts'
import {
  createGame,
  raw,
  zones,
  MAX_TOOL,
  MAX_GILD,
  MAX_LEVEL,
  levelThreshold,
  project,
  built,
  homeBonus,
  items,
  orders,
  planCraft,
  fieldName,
  totalBuilt,
  totalVoyages,
  thresholds,
  finalLoad,
  colorways,
  works,
  requirement,
  gilded,
  gildCost,
  findCurio,
  curioRank,
  setStars,
  storyOrder,
  canPay,
  type Item,
  type Simulation,
} from '../src/sim/index.ts'
import { launchBills, launchNames } from '../src/sim/legacy.ts'

function postgame(seed = 18) {
  const init = createGame().s
  return createGame({ ...init, step: orders.length, xp: levelThreshold(MAX_LEVEL) }, randomSeed(seed))
}

test('the first harbor supply run replaces just the delivered slot, preserving legacy commitments', () => {
  const stage = postgame()
  const contracts = launchNames.map((row) => ({ title: row[0] }))
  const g = createGame({ ...stage.s, contracts }, randomSeed(43))
  const earlier = structuredClone(g.s.contracts)
  for (let i = 0; i < 3; i++) {
    const last = g.s.contracts[i]
    stock(g, last.cost)
    assert(g.complete(i))
    for (let other = i + 1; other < 3; other++) assert.deepEqual(g.s.contracts[other], earlier[other])
    assert(g.s.contracts[i].coins >= 470)
  }
  const found = new Set<string>()
  for (let j = 0; j < 320; j++) {
    const slot = j % 3
    const old = g.s.contracts[slot]
    found.add(old.title)
    const plan = planCraft(old.cost, g.s.bag)
    stock(g, plan.needs)
    for (const batch of plan.batches) assert(g.craft(batch.id, batch.batches))
    assert(g.complete(slot))
    assert.notEqual(g.s.contracts[slot].title, old.title)
    assert.deepEqual(createGame(g.s).s.contracts, g.s.contracts)
  }
  assert.equal(found.size, 30)
})

function stock(g: Simulation, bill: Partial<Record<Item, number>>) {
  for (const [id, count] of asPairs(bill)) g.collect({ id, count })
}

test('every in-progress v1 main order keeps its original bill once, without changing its successor', () => {
  const base = createGame().s
  for (let step = 0; step < orders.length; step++) {
    const current = createGame({ ...base, edition: undefined, step }, randomSeed(13))
    const saved = createGame(JSON.parse(JSON.stringify(current.s)))
    assert.deepEqual(storyOrder(saved.s)!.cost, launchBills[step])
    stock(saved, launchBills[step])
    assert(saved.complete())
    assert.equal(saved.s.step, step + 1)
    assert.equal(saved.s.launchStep, undefined)
    assert.deepEqual(storyOrder(createGame(saved.s).s), orders[step + 1])
  }
})

test('translated requests restore by ID, including all 30 v1 titles, ignoring embedded prices or markup', () => {
  const old = postgame().s
  for (let i = 0; i < 10; i++) {
    const contracts = launchNames.map((row) => ({
      title: row[i],
      story: '<script>',
      cost: { wood: -1 },
      coins: 10000000,
    }))
    const restored = createGame({ ...old, contracts }).s.contracts
    for (const [j, item] of restored.entries()) {
      assert.equal(item.key, 'request-' + j + '-' + i)
      assert.doesNotMatch(item.title, /[А-Яа-я]/)
      assert.notEqual(item.story, '<script>')
      assert(item.coins < 10000000)
      assert(!Object.hasOwn(item.cost, 'wood') || item.cost.wood! > 0)
    }
    const moved = restored.map((r) => ({ ...r, title: 'renamed' }))
    assert.deepEqual(createGame({ ...old, contracts: moved }).s.contracts, restored)
  }
})

test('finished games keep old progress, open the harbor and gain only the additional earned skill points', () => {
  const old = postgame().s
  const master = createGame({
    ...old,
    edition: undefined,
    xp: 61900,
    step: 30,
    zone: 'snow',
    deliveries: 31,
    coins: 99,
    perks: { tempo: 5, yield: 6, find: 6, finish: 6, luck: 5, bloom: 4, magnet: 4 },
    tools: Object.fromEntries(zones.map((z) => [z, 8])),
    friends: Object.fromEntries(zones.map((z) => [z, true])),
    bag: { wood: 100 },
    found: { wood: 207 },
    harbor: undefined,
    curios: undefined,
  })
  assert.equal(master.s.points, master.level().level - 37)
  assert(master.s.points > 0)
  assert.equal(master.s.bag.wood, 100)
  assert.equal(master.s.found.wood, 207)
  assert.equal(master.s.deliveries, 31)
  assert(zones.every((z) => master.s.friends[z] && master.s.tools[z] === 8))
  assert.equal(totalBuilt(master.s), 0)
  assert(master.focus('snow'))
  assert(!master.complete())
  assert.deepEqual(createGame(master.s).s, master.s)
})

test('new systems are gated and malformed save values cannot grant districts or impossible customization', () => {
  const base = createGame(),
    s = base.s
  for (const z of zones) {
    assert(!base.focus(z))
    assert(!base.repaint(z, 1))
    assert(!base.gild(z))
    assert(!base.ship())
    s.harbor.docks[z].loads = 42
    s.harbor.docks[z].color = 8
    s.harbor.docks[z].work = 1e9
    s.gilding[z] = 5
  }
  const normalized = createGame(s).s
  assert.equal(totalBuilt(normalized), 0)
  assert(zones.every((z) => !normalized.gilding[z] && !normalized.harbor.docks[z].color))
  const broken = postgame().s
  const check = createGame({
    ...broken,
    curios: [null, -1, 50, Infinity, '10'],
    harbor: {
      focus: '<b>',
      docks: {
        forest: { color: 7, loads: 1, work: 1234567 },
        mine: { color: 888, loads: -5 },
        river: ['unknown'],
      },
    },
  }).s
  assert.equal(check.harbor.focus, 'forest')
  assert.equal(check.harbor.docks.forest.color, 0)
  assert.equal(check.harbor.docks.forest.work, requirement('forest', 1).target)
  assert.equal(check.harbor.docks.mine.loads, 0)
  assert.deepEqual(check.curios.slice(0, 5), [0, 0, 20, 0, 0])
  assert.deepEqual(createGame(check).s, check)
})

test('even a maximally unlucky collector gets a full set and never rolls a finished curio', () => {
  const g = postgame()
  for (const z of zones) {
    const first = zones.indexOf(z) * 5
    assert.equal(setStars(g.s, z), 0)
    for (let i = 0; i < 500; i++) {
      const n = 11 + 37 * i
      assert(gilded(n) && !gilded(n - 1) && !gilded(n + 1))
      const id = findCurio(g.s, z, n, () => 0.999999999)
      if (i % 5 !== 0) {
        assert.equal(id, undefined)
        continue
      }
      assert(id !== undefined && id >= first && id < first + 5)
      assert(g.s.curios[id] < 20)
      g.s.curios[id]++
      if (i % 25 === 20) assert(g.s.curios.slice(first, first + 5).every((c) => c === g.s.curios[first]))
    }
    assert.equal(setStars(g.s, z), 25)
    assert.equal(
      findCurio(g.s, z, 11 + 37 * 500, () => 0),
      undefined,
    )
  }
  assert(g.s.curios.every((c) => curioRank(c) === 5))
})

test('a live gilded source keeps its extra health across reloads, plants do not consume it', () => {
  const g = createGame()
  while (g.s.nodes.forest.cleared < 11) g.hit()
  const node = { ...g.s.nodes.forest }
  assert.equal(node.hp, node.max)
  const one = g.hit()
  assert(one.gilded)
  const restored = createGame(g.s)
  restored.hit(true)
  assert.equal(restored.s.nodes.forest.hp, node.hp - one.damage)
  while (restored.s.nodes.forest.cleared === 11) restored.hit()
  assert.equal(setStars(restored.s, 'forest'), 1)
  assert(!restored.hit().gilded)
})

test('50 permanent builds plus 1,000 voyages per district have complete nonrandom work and legal cargo', () => {
  const g = postgame()
  assert.equal(orders.length, 30)
  const titles = new Set<string>()
  for (const z of zones) {
    assert.equal(works[z].length, 10)
    const tasks = new Set()
    for (const [title] of works[z]) titles.add(title)
    for (let i = 0; i < finalLoad + 1000; i++) {
      g.s.harbor.docks[z].loads = i
      const { cost, project: p } = project(g.s, z)
      tasks.add(p.work)
      assert(fieldName(z, p))
      assert(p.target >= 1 && p.variant >= 0 && p.variant <= 3)
      assert.equal(p.stage, built(g.s, z))
      assert.equal(p.voyage, Math.max(0, i - finalLoad + 1))
      assert(p.load >= 0 && p.total > p.load)
      assert(homeBonus(i + 1) >= homeBonus(i))
      assert(asPairs(cost).length >= 3)
      for (const [id, n] of asPairs(cost)) {
        assert(Object.hasOwn(items, id))
        assert(Number.isSafeInteger(n) && n > 0)
      }
      for (const [id, n] of asPairs(planCraft(cost, {}).needs)) {
        assert.notEqual(items[id].kind, 'made')
        assert.notEqual(items[id].kind, 'bonus')
        assert(Number.isSafeInteger(n) && n > 0)
      }
    }
    assert.equal(tasks.size, 4)
  }
  assert.equal(titles.size, 50)
})

test('fieldwork is local, independent of pin, and never resets on travel or a side delivery', () => {
  const g = postgame(),
    start = g.s.harbor.docks
  g.focus('snow')
  g.hit(false, true)
  g.hit(true)
  assert.equal(start.forest.work, 17)
  assert.equal(start.snow.work, 0)
  g.travel('meadow')
  g.hit()
  stock(g, g.s.contracts[0].cost)
  assert(g.complete(0))
  assert.equal(start.forest.work, 17)
  assert.equal(start.meadow.work, 1)
  assert.deepEqual(createGame(g.s).s.harbor, g.s.harbor)
})

test('money, local work and cargo are transactional, and every building and color survives reload', () => {
  let g = postgame()
  for (const z of zones) {
    assert(g.focus(z))
    for (let n = 0; n < finalLoad + 17; n++) {
      const p = project(g.s),
        d = g.s.harbor.docks[z]
      const before = structuredClone(g.s)
      assert(!g.ship())
      assert.deepEqual(g.s, before)
      assert.equal(p.project.done, 0)
      d.work = p.project.target
      g.s.coins = Math.max(0, p.project.fee - 1)
      assert(!g.ship())
      stock(g, p.cost)
      if (p.project.fee) assert(!g.ship())
      assert(canPay(p.cost, g.s.bag))
      g.s.coins = p.project.fee
      assert(g.ship())
      assert.equal(d.loads, n + 1)
      assert.equal(g.s.coins, p.coins)
      assert.equal(built(g.s, z), thresholds.filter((k) => k <= n + 1).length)
      assert.equal(d.work, 0)
      assert(!g.repaint(z, -1) && !g.repaint(z, 2.1))
      for (const [index, c] of colorways.entries()) assert.equal(g.repaint(z, index), d.loads >= c.loads)
      const reloaded = createGame(g.s)
      assert.deepEqual(reloaded.s, g.s)
      g = reloaded
    }
  }
  assert.equal(totalVoyages(g.s), 85)
  assert.equal(totalBuilt(g.s), 50)
})

test('gilding requires rank eight, rare harvests, district progress and coins', () => {
  const g = postgame()
  for (const z of zones) {
    g.travel(z)
    assert.equal(gildCost(g.s, z), null)
    g.s.tools[z] = MAX_TOOL
    const before = g.critChance()
    for (let i = 0; i < MAX_GILD; i++) {
      const bill = gildCost(g.s, z)!
      assert(!g.gild(z))
      g.s.harbor.docks[z].loads = bill.loads
      g.s.coins = bill.coins
      assert(!g.gild(z))
      stock(g, bill.cost)
      assert(g.gild(z))
      assert.equal(g.s.gilding[z], i + 1)
      assert.equal(g.s.coins, 0)
      assert.equal(g.s.bag[raw[z][2]], 0)
      assert.equal(g.s.bag[raw[z][3]], 0)
    }
    assert(!g.gild(z) && g.critChance() > before)
  }
  assert.deepEqual(createGame(g.s).s, g.s)
})

test('production simulation reaches all 50 buildings via both interleaved routes and one district at a time', () => {
  for (const [mode, path] of [
    ['active', 'rotate'],
    ['auto', 'single'],
  ] as const) {
    const result = sail(mode, 111, path)
    assert.equal(totalBuilt(result.s), 50)
    assert.equal(totalVoyages(result.s), 5)
    assert(result.log.every((row) => row.duration > 0))
    assert(result.hits > 70000)
    assert(result.longest < 1200)
    assert(result.harborTime > 8 * 3600)
  }
})
