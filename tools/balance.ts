/**
 * Reproducible, renderer-free completion runs. No stock, XP, ranks or steps are injected.
 * Run from the project folder with: npx tsx tools/balance.ts [number-of-seeds]
 */
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import {
  createGame,
  orders,
  zones,
  items,
  canPay,
  planCraft,
  perks,
  type Simulation,
  type Costs,
  type Zone,
  type Item,
  type State,
  type Strike,
} from '../src/sim/index.ts'

export function randomSeed(seed: number) {
  let x = seed >>> 0
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0
    return x / 4294967296
  }
}

type Mode = 'hold' | 'workshop' | 'active' | 'collector' | 'plain' | 'unlucky' | 'perfect'
type Profile = {
  priorities: string[]
  tools: 'invest' | 'available' | 'none'
  precision: number
  specials: number
  tap: number
  side: boolean
}

export const profiles: Record<Mode, Profile> = {
  hold: {
    priorities: ['tempo', 'yield', 'luck', 'finish', 'find', 'magnet', 'bloom'],
    tools: 'available',
    precision: 0,
    specials: 0.45,
    tap: 0,
    side: false,
  },
  workshop: {
    priorities: ['find', 'tempo', 'luck', 'yield', 'finish', 'magnet', 'bloom'],
    tools: 'invest',
    precision: 0,
    specials: 0.6,
    tap: 0,
    side: true,
  },
  active: {
    priorities: ['yield', 'finish', 'find', 'luck', 'magnet', 'bloom', 'tempo'],
    tools: 'available',
    precision: 0.15,
    specials: 0.85,
    tap: 235,
    side: true,
  },
  collector: {
    priorities: ['magnet', 'find', 'bloom', 'luck', 'finish', 'yield', 'tempo'],
    tools: 'available',
    precision: 0,
    specials: 0.95,
    tap: 0,
    side: true,
  },
  plain: { priorities: [], tools: 'none', precision: 0, specials: 0, tap: 0, side: false },
  unlucky: {
    priorities: ['tempo', 'yield', 'luck', 'finish', 'find', 'magnet', 'bloom'],
    tools: 'available',
    precision: 0,
    specials: 0,
    tap: 0,
    side: false,
  },
  perfect: {
    priorities: ['finish', 'find', 'yield', 'luck', 'tempo', 'magnet', 'bloom'],
    tools: 'invest',
    precision: 1,
    specials: 1,
    tap: 165,
    side: false,
  },
}

export function asPairs(cost: Costs): [Item, number][] {
  return Object.entries(cost) as [Item, number][]
}

export type RecordPoint = {
  step: number
  sec: number
  delta: number
  hits: number
  rank: number
  coins: number
  level: number
  changes: number
  longest: number
  label: string
}

export function run(mode: Mode = 'hold', seed = 0, checkpoint?: (state: State, sim: Simulation) => void) {
  const profile = profiles[mode]
  const input = randomSeed(seed ^ 0x3a9d3921)
  const sim = createGame(undefined, mode === 'unlucky' ? () => 0.999999 : randomSeed(seed))
  const { s } = sim
  let field = 0
  let menus = 0
  let specialAt = 18
  let changes = 0
  let longest = 0
  let craftingActions = 0
  const samples: RecordPoint[] = []
  const byZone: Record<Zone, number> = { forest: 0, mine: 0, meadow: 0, river: 0, snow: 0 }

  function gather(strike: Strike) {
    for (const drop of strike.drops) sim.collect(drop)
  }

  function skills() {
    if (!profile.priorities.length || !s.points) return
    const before = s.points
    while (s.points) {
      // Prefer the first talent not yet at its cap. No artificial redistribution.
      if (![...profile.priorities, 'seeker', 'twins', 'wild'].some((id) => sim.learn(id))) break
    }
    if (s.points < before) menus += 3 + (before - s.points) * 1.5
  }

  function sideOrders() {
    if (!profile.side) return
    // At most one visit to each request slot per completed main chapter step.
    for (let i = 0; i < s.contracts.length; i++) {
      if (sim.complete(i)) menus += 4
    }
  }

  function gatherIn(z: Zone, need: Costs) {
    if (s.zone !== z) {
      assert(sim.travel(z), 'Locked area ' + z + ' at step ' + s.step)
      changes++
      menus += 4
    }
    const start = field
    let spent = 0
    function affordable() {
      const offer = sim.toolCost(z)
      return offer && s.step >= offer.step && offer.coins <= s.coins && offer
    }
    function upgrade() {
      if (profile.tools !== 'none' && sim.improve(z)) {
        menus += 4
        return true
      }
      return false
    }
    function hit() {
      if (field >= specialAt) {
        if (input() < profile.specials) {
          gather(sim.hit(true))
          field += 0.9
        }
        specialAt = field + 20 + input() * 15
      }
      const result = sim.hit(false, input() < profile.precision)
      gather(result)
      const normal = profile.tap || sim.holdDelay()
      field += (result.broken ? Math.max(normal, 440) : normal) / 1000
      if (++spent > 250_000) throw Error('Unreachable demand ' + JSON.stringify(need))
    }
    if (profile.tools === 'invest') {
      let bill
      while ((bill = affordable())) {
        while (!canPay(bill.cost, s.bag)) hit()
        assert(upgrade())
      }
    }
    while (!canPay(need, s.bag)) {
      hit()
      if (spent % 25 === 0) {
        if (profile.tools === 'available' && !canPay(need, s.bag)) upgrade()
        skills()
      }
    }
    byZone[z] += field - start
    longest = Math.max(longest, field - start)
    // Let the last few drops travel normally. This time is separate from active gathering.
    menus += sim.magnetDelay() / 1000
  }

  for (const [i, order] of orders.entries()) {
    const t0 = menus + field
    const h0 = s.stats.hits
    const c0 = changes
    longest = 0
    skills()
    let plan = planCraft(order.cost, s.bag)
    while (Object.keys(plan.needs).length) {
      const targets = asPairs(plan.needs).map(([id, n]) => [id, s.bag[id] + n] as const)
      // Keep an active location if still relevant. Minimise travel within an order.
      for (const z of [s.zone, ...zones.filter((zone) => zone !== s.zone)]) {
        const local = Object.fromEntries(targets.filter(([id]) => items[id].zone === z))
        if (Object.keys(local).length) gatherIn(z, local)
      }
      // A new tool can consume a material that was already present when we planned.
      plan = planCraft(order.cost, s.bag)
    }
    const { batches } = plan
    if (batches.length) {
      menus += 4
      for (const operation of batches) {
        assert(sim.craft(operation.id, operation.batches), 'Failed craft ' + JSON.stringify(operation))
        craftingActions++
        menus += 2.5
      }
    }
    assert(sim.complete(), 'Unpayable order ' + order.title)
    menus += 8
    sideOrders()
    const sec = menus + field
    s.stats.seconds = sec
    checkpoint?.(s, sim)
    samples.push({
      step: i + 1,
      sec,
      delta: sec - t0,
      hits: s.stats.hits - h0,
      rank: s.tools[order.zone],
      coins: s.coins,
      level: sim.level().level,
      changes: changes - c0,
      longest,
      label: order.title,
    })
  }
  assert.equal(s.step, orders.length)
  assert.equal(sim.complete(), false)
  assert(Object.values(s.bag).every((n) => Number.isInteger(n) && n >= 0))
  assert.equal(s.points + perks.reduce((n, p) => n + s.perks[p.id], 0), sim.level().level - 1)
  return {
    mode,
    seed,
    samples,
    menus,
    field,
    changes,
    byZone,
    craftingActions,
    elapsed: field + menus,
    longest: Math.max(...samples.map((s) => s.longest)),
    final: s,
  }
}

export function percentile(values: number[], q = 0.5) {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor((values.length - 1) * q)]
}

export function summary(count: number) {
  const summary: Record<string, unknown>[] = []
  for (const mode of Object.keys(profiles) as Mode[]) {
    const runs = Array.from({ length: mode === 'unlucky' ? 1 : count }, (_, i) => run(mode, i + 1))
    const p = (key: (r: ReturnType<typeof run>) => number, q = 0.5) =>
      Math.round(percentile(runs.map(key), q) * 10) / 10
    summary.push({
      mode,
      count: runs.length,
      min5: p((r) => r.elapsed / 60, 0.05),
      median: p((r) => r.elapsed / 60),
      min95: p((r) => r.elapsed / 60, 0.95),
      fieldMin: p((r) => r.field / 60),
      firstZoneSec: p((r) => r.samples[3].sec),
      longestSec: p((r) => r.longest),
      hits: p((r) => r.final.stats.hits),
      deliveries: p((r) => r.final.deliveries),
      coins: p((r) => r.final.coins),
      level: p((r) => r.samples.at(-1)!.level),
      travels: p((r) => r.changes),
    })
    if (mode === 'hold') {
      console.table(
        runs[0].samples.map((p) => ({
          ...p,
          sec: Math.round(p.sec),
          delta: Math.round(p.delta),
          longest: Math.round(p.longest),
        })),
      )
      const r = runs[0]
      console.log('Final tools, perks and stock', r.final.tools, r.final.perks, r.final.bag)
      console.log(
        'Chapter checkpoints (min):',
        [4, 10, 16, 22, 30].map((i) => p((r) => r.samples[i - 1].sec / 60)),
      )
      console.log(
        'Time in areas (min):',
        zones.map((z) => p((r) => r.byZone[z] / 60)),
      )
    }
  }
  console.table(summary)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  summary(Number(process.argv[2]) || 32)
