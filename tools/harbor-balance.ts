/**
 * Full runs using the production simulation. No bag, work, XP, step, tool
 * or coin injections. The minutes are model time, including action overhead.
 */
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { run, asPairs, percentile, randomSeed } from './balance.ts'
import {
  createGame,
  items,
  perks,
  zones,
  MAX_TOOL,
  planCraft,
  raw,
  stage,
  totalBuilt,
  project,
  finalLoad,
  totalVoyages,
  curioRank,
  hearts,
  outings,
  invited,
  type Zone,
  type State,
} from '../src/sim/index.ts'

const styles = {
  active: { gap: 235, aim: 0.145, bloom: 0.85 },
  friends: { gap: 235, aim: 0.145, bloom: 0.85 },
  auto: { gap: 0, aim: 0, bloom: 0 },
  swift: { gap: 100, aim: 0.17, bloom: 0.96 },
  collector: { gap: 0, aim: 0.065, bloom: 0.93 },
  unlucky: { gap: 0, aim: 0, bloom: 0 },
}
export type Style = keyof typeof styles

export function sail(
  mode: Style = 'active',
  seed = 1,
  path: 'rotate' | 'single' = 'rotate',
  extra = 1,
  checkpoint?: (s: State, phase: 'gathered' | 'crafted' | 'shipped') => void,
) {
  const pattern = styles[mode]
  const campaign = run(mode === 'auto' ? 'hold' : mode === 'swift' || mode === 'friends' ? 'active' : mode, seed)
  const sim = createGame(campaign.final, mode === 'unlucky' ? () => 0.999999 : randomSeed(seed + 1100))
  const { s } = sim
  const rng = randomSeed(seed + 292)
  const playRng = randomSeed(seed + 511)
  let diversions = 0,
    playTime = 0
  const log: {
    z: Zone
    loads: number
    duration: number
    hits: number
    field: number
    places: number
    fee: number
    work: number
  }[] = []
  let seconds = 0,
    special = 19,
    nextChance = 4,
    travels = 0,
    streak = 0,
    longest = 0,
    visit = 0,
    field = 0
  let fullSkills = 0,
    fullSet = 0,
    fullCollection = 0
  const firstTower = s.stats.hits
  const studied = perks.map((p) => p.id)
  const activity: Record<Zone, number> = { forest: 0, mine: 0, meadow: 0, river: 0, snow: 0 }
  const usePoints = () => {
    while (s.points && studied.some((id) => sim.learn(id))) seconds += 2
  }
  usePoints()
  const swing = (z: Zone) => {
    if (s.zone !== z) {
      assert(sim.travel(z))
      nextChance = 4
      streak = 0
      seconds += 4.5
      travels++
    }
    if (mode === 'friends') {
      if (sim.greet()) seconds += 1
      if (invited(s)) {
        const chance = playRng()
        const game = outings[z]
        const score = chance < 0.12 ? game.minimum : chance < 0.68 ? game.good : game.goal
        assert(sim.finishOuting(score))
        const duration = { forest: 13, mine: 17, meadow: 11, river: 17, snow: 14 }[z]
        playTime += duration
        seconds += duration
        diversions++
        streak = 0
      }
    }
    const start = seconds
    if (field >= special) {
      if (rng() < pattern.bloom) {
        sim.hit(true).drops.forEach(sim.collect)
        seconds += 0.85
      }
      special = field + 20 + rng() * 15
    }
    // A spark can only be hit every several swings. No perfect aim on every strike.
    // The target only exists on a source which survived the last strike.
    const aimed = nextChance === 0 && pattern.aim > 0 && rng() < pattern.aim * 5
    if (nextChance === 0) nextChance = aimed ? 5 : 3
    const result = sim.hit(false, aimed)
    if (nextChance > 1 || !result.broken) nextChance--
    if (result.broken) nextChance = Math.min(nextChance, 3)
    result.drops.forEach(sim.collect)
    const gap = pattern.gap || sim.holdDelay()
    seconds += (result.broken ? Math.max(440, gap) : gap) / 1000
    const delta = seconds - start
    field += delta
    streak += delta
    longest = Math.max(longest, streak)
    activity[z] += delta
    if (s.stats.hits % 100 === 0) {
      usePoints()
      if (!fullSkills && studied.every((id, i) => s.perks[id] === perks[i].max)) fullSkills = seconds
      if (!fullSet && s.curios.every((n) => n > 0)) fullSet = seconds
      if (!fullCollection && s.curios.every((n) => curioRank(n) === 5)) fullCollection = seconds
    }
    if (++visit > 150000) throw Error('Stalled near ' + JSON.stringify(project(s)))
  }
  const wantZones = (from: Zone) => [from, ...zones.filter((z) => z !== from)]
  for (const z of wantZones(s.zone)) {
    visit = 0
    while (s.tools[z] < MAX_TOOL) {
      const offer = sim.toolCost(z)!
      // Mastery requires the one-tap plant. A completely unattended strategy
      // can always skip it and finish the harbor with their current tool.
      if (!pattern.bloom && s.bag[raw[z][3]] < (offer.cost[raw[z][3]] ?? 0)) break
      if (sim.improve(z)) seconds += 4
      else swing(z)
    }
  }
  for (let turn = 0; turn < (finalLoad + extra) * zones.length; turn++) {
    const z = path === 'rotate' ? zones[turn % zones.length] : zones[Math.floor(turn / (finalLoad + extra))]
    assert(sim.focus(z))
    const { cost, project: p } = project(s),
      dock = s.harbor.docks[z]
    const before = seconds,
      oldHits = s.stats.hits,
      oldTravel = travels,
      oldField = field
    visit = 0
    const target = planCraft(cost, s.bag).needs
    const needs = asPairs(target).map(([id, n]) => [id, s.bag[id] + n] as const)
    for (const place of wantZones(s.zone)) {
      const local = needs.filter(([id]) => items[id].zone === place)
      const home = place === z
      const t = seconds
      while ((home && (dock.work < p.target || s.coins < p.fee)) || local.some(([id, n]) => s.bag[id] < n))
        swing(place)
      if (seconds !== t) seconds += sim.magnetDelay() / 1000
    }
    const plan = planCraft(cost, s.bag)
    assert.equal(Object.keys(plan.needs).length, 0)
    s.stats.seconds = campaign.elapsed + seconds
    checkpoint?.(s, 'gathered')
    for (const batch of plan.batches) assert(sim.craft(batch.id, batch.batches))
    checkpoint?.(s, 'crafted')
    const level = stage(dock.loads)
    assert(sim.ship())
    checkpoint?.(s, 'shipped')
    if (s.coins > 6000 && sim.gild(z)) seconds += 4
    seconds += 11 + (level !== stage(dock.loads) ? 7 : 0)
    log.push({
      z,
      loads: dock.loads,
      duration: seconds - before,
      hits: s.stats.hits - oldHits,
      field: field - oldField,
      places: travels - oldTravel,
      fee: p.fee,
      work: p.target,
    })
    streak = 0
  }
  s.stats.seconds = campaign.elapsed + seconds
  assert.equal(totalBuilt(s), 50)
  assert.equal(totalVoyages(s), extra * zones.length)
  assert.deepEqual(createGame(s).s, s)
  const harborTime = log.reduce((sum, d) => sum - (d.loads > finalLoad ? d.duration : 0), seconds)
  return {
    s,
    route: path,
    mode,
    seed,
    seconds,
    activity,
    harborTime,
    campaign: campaign.elapsed,
    hits: s.stats.hits - firstTower,
    voyages: totalVoyages(s),
    longest,
    log,
    fullSet,
    fullCollection,
    fullSkills,
    travels,
    diversions,
    playTime,
  }
}

function report(n: number) {
  const cells = []
  for (const mode of Object.keys(styles) as Style[]) {
    const data = Array.from({ length: mode === 'unlucky' ? 1 : n }, (_, i) => sail(mode, i + 1))
    const med = (fn: (r: ReturnType<typeof sail>) => number) => Math.round(percentile(data.map(fn)))
    if (mode === 'active') {
      const one = data[0]
      console.log('Minutes per shipment by district (seed 1, plus one voyage)')
      for (const z of zones)
        console.log(
          z,
          one.log
            .filter((a) => a.z === z)
            .map((a) => Math.round(a.duration / 60))
            .join(' '),
        )
      console.log(
        'Minutes per region including one voyage each',
        Object.values(one.activity).map((n) => Math.round(n / 60)),
        'skill cap at',
        Math.round(one.fullSkills / 60),
        'min',
      )
      console.log('Stars earned per curio', one.s.curios.map(curioRank).join(' '))
    }
    if (mode === 'friends') {
      console.log(
        'Post-story diversions',
        med((r) => r.diversions),
        'playing time (min)',
        med((r) => r.playTime / 60),
        'total hearts',
        med((r) => zones.reduce((sum, z) => sum + hearts(r.s.bonds[z]), 0)),
      )
    }
    cells.push({
      mode,
      count: data.length,
      story: med((r) => r.campaign / 60),
      harbor: med((r) => r.harborTime / 60),
      first: med((r) => r.log[0].duration),
      median: med((r) => percentile(r.log.filter((j) => j.loads <= finalLoad).map((j) => j.duration)) / 60),
      slowest: med((r) => Math.max(...r.log.filter((j) => j.loads <= finalLoad).map((j) => j.duration)) / 60),
      longest: med((r) => r.longest / 60),
      hits: med((r) => r.hits),
      travel: med((r) => r.travels),
      stars: med((r) => r.s.curios.reduce((sum, a) => sum + curioRank(a), 0)),
      capHours: med((r) => r.fullSkills / 3600),
      coins: med((r) => r.s.coins),
    })
  }
  console.table(cells)
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  report(Number(process.argv[2]) || 4)
