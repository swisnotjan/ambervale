/**
 * Three economy prototypes. These are controlled experiments, not three playable UIs.
 * Use tools/balance.ts for the real campaign with earned ranks instead of fixed controls.
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import {
  createGame,
  items,
  orders,
  planCraft,
  raw,
  recipes,
  zones,
  type Costs,
  type Item,
  type Order,
  type Simulation,
} from '../src/sim/index.ts'
import { spend } from '../src/sim/economy.ts'
import { asPairs, percentile, randomSeed } from './balance.ts'

type System = 'tools' | 'plots' | 'orders'
const systems: System[] = ['tools', 'plots', 'orders']
const ids = zones.flatMap((z) => [...raw[z]])

function controls(game: Simulation, chapter: number) {
  // All approaches get the same production curve, including older locations.
  for (const z of zones) game.s.tools[z] = 2 + chapter
  Object.assign(game.s.perks, {
    tempo: chapter ? 5 : 1,
    yield: Math.min(6, Math.max(0, chapter * 4 - 2)),
    luck: Math.min(5, Math.max(0, chapter * 5 - 8)),
    finish: Math.min(6, Math.max(0, chapter * 6 - 15)),
    find: Math.max(0, chapter * 3 - 10),
  })
}

function sample(chapter: number, seed: number) {
  const game = createGame(undefined, randomSeed(seed))
  game.s.step = orders.length
  controls(game, chapter)
  const rates: Costs = {}
  for (const location of zones.slice(0, chapter + 1)) {
    assert(game.travel(location))
    const hits = 2500
    for (let i = 0; i < hits; i++) game.hit().drops.forEach(game.collect)
    for (const key of raw[location]) rates[key] = game.s.found[key] / hits
  }

  // Every hit can yield several materials. Per area the slowest requirement controls time.
  function work(cost: Costs): number {
    return zones.slice(0, chapter + 1).reduce((sum, z) => {
      const area = raw[z].map((key) => (cost[key] || 0) / (rates[key] || 1))
      return sum + Math.max(...area)
    }, 0)
  }
  return { rates, work }
}

function spendable(sim: Simulation, order: Order, used: Set<Item>) {
  const plan = planCraft(order.cost, sim.s.bag)
  if (Object.keys(plan.needs).length) return false
  for (const { id, batches } of plan.batches) {
    assert(sim.craft(id, batches))
    used.add(id)
    for (const key of Object.keys(recipes.find((r) => r.id === id)!.cost)) used.add(key as Item)
  }
  for (const key of Object.keys(order.cost)) used.add(key as Item)
  return true
}

function play(system: System, seed: number, chapters: ReturnType<typeof sample>[]) {
  const sim = createGame(undefined, randomSeed(seed))
  const { s } = sim
  let start = 0
  let switches = 0
  let oldHits = 0
  let largestBatch = 0
  let maxRecipes = 0
  let visited = 0
  const used = new Set<Item>()
  for (const [chapter, location] of zones.entries()) {
    const { rates, work } = chapters[chapter]
    controls(sim, chapter)
    const costs = orders.filter((task) => task.zone === location)
    const end = start + costs.length
    const queue = costs.map((order) => ({ ...order }))
    if (system !== 'orders') s.step = end - 1
    if (system === 'tools') {
      // Match the chapter's expected total labour. Charge only local primary material.
      const total: Costs = {}
      const weights = costs.map((task) => {
        const { needs } = planCraft(task.cost, {})
        for (const [id, n] of asPairs(needs)) total[id] = (total[id] || 0) + n
        return work(needs)
      })
      const key = raw[location][0]
      const budget = work(total) * rates[key]!
      const sum = weights.reduce((n, value) => n + value, 0)
      queue.forEach((task, i) => {
        task.cost = { [key]: Math.round((weights[i] * budget) / sum) }
      })
    }
    if (system === 'plots') {
      maxRecipes = Math.max(maxRecipes, recipes.filter((r) => r.step >= start && r.step < end).length)
    }
    while (queue.length) {
      if (system === 'plots') {
        // The builder can choose any plot in this chapter. Start with the one nearest completion.
        const cost = (task: Order) => work(planCraft(task.cost, s.bag).needs)
        queue.sort((a, b) => cost(a) - cost(b))
      }
      const task = queue.shift()!
      const { needs } = planCraft(task.cost, s.bag)
      const targets = asPairs(needs).map(([id, n]) => [id, s.bag[id] + n] as const)
      for (const z of [s.zone, ...zones.filter((zone) => zone !== s.zone)]) {
        const area = targets.filter(([id]) => items[id].zone === z)
        if (!area.length) continue
        if (z !== s.zone) {
          switches++
          assert(sim.travel(z))
        }
        let count = 0
        while (area.some(([id, n]) => s.bag[id] < n)) {
          sim.hit().drops.forEach(sim.collect)
          if (z !== location) oldHits++
          if (++count > 100_000) throw Error('Unexpected blocker')
        }
        largestBatch = Math.max(largestBatch, count)
      }
      assert(spendable(sim, task, used))
      if (system === 'orders') {
        maxRecipes = Math.max(maxRecipes, recipes.filter((r) => r.step === s.step).length)
        assert(sim.complete())
        for (const [i, side] of s.contracts.entries()) {
          if (spendable(sim, side, used)) assert(sim.complete(i))
        }
      } else {
        spend(task.cost, s.bag)
      }
      visited++
    }
    start = end
  }
  assert.equal(visited, orders.length)
  const spent = ids.reduce((n, id) => n + s.found[id] - s.bag[id], 0)
  const found = ids.reduce((n, id) => n + s.found[id], 0)
  return {
    hits: s.stats.hits,
    travel: switches,
    earlierPct: (100 * oldHits) / s.stats.hits,
    largestBatch,
    itemsSpent: used.size,
    maxNewRecipes: maxRecipes,
    rawUsedPct: (100 * spent) / found,
    sideOrders: s.deliveries,
  }
}

export function compare(seed: number) {
  const rates = zones.map((_, chapter) => sample(chapter, seed + 100_003 * chapter))
  return Object.fromEntries(systems.map((key) => [key, play(key, seed, rates)])) as Record<
    System,
    ReturnType<typeof play>
  >
}

function report(count: number) {
  const runs = Array.from({ length: count }, (_, i) => compare(i + 1))
  const rows = systems.map((system) => {
    const first = runs[0][system]
    const metrics = (Object.keys(first) as (keyof typeof first)[]).map((metric) => {
      return [metric, Math.round(percentile(runs.map((run) => run[system][metric])) * 10) / 10]
    })
    return { system, ...Object.fromEntries(metrics) }
  })
  console.table(rows)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  report(Number(process.argv[2]) || 32)
