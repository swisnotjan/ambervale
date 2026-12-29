/** Measure the late stockpile and two optional spending policies. All three
 * paths follow the same orders and simulated harvesting, from a fresh save. */
import assert from 'node:assert/strict'
import { sail, type Style } from './harbor-balance.ts'
import { percentile } from './balance.ts'
import { zones, raw, lenses, glass, totalVoyages, totalBuilt } from '../src/sim/index.ts'
import { fit } from '../src/sim/lights.ts'

const seeds = Number(process.argv[2]) || 4
type Policy = 'stockpile' | 'first chance' | 'reserve'
const policies: Policy[] = ['stockpile', 'first chance', 'reserve']
function trial(style: Style, seed: number, policy: Policy) {
  const at: Record<string, number> = {}
  const r = sail(style, seed, 'rotate', 15, (state, phase) => {
    if (phase !== 'shipped' || policy === 'stockpile') return
    for (const id of lenses.slice(1)) {
      if (state.harbor.collection.includes(id)) continue
      const bill = glass[id]
      if (policy === 'reserve') {
        if (state.coins < bill.coins + 2500) continue
        if (
          Object.entries(bill.cost).some(
            ([k, n]) => state.bag[k as keyof typeof state.bag] < n + (k === 'resin' || k === 'reed' ? 500 : 2000),
          )
        )
          continue
      }
      if (fit(state, id, true)) at[id] = state.stats.seconds / 3600
    }
  })
  const { s } = r
  assert(totalBuilt(s) === 50 && totalVoyages(s) === 75)
  const stock = zones.reduce((sum, z) => sum + s.bag[raw[z][0]] + s.bag[raw[z][1]], 0)
  return {
    hours: s.stats.seconds / 3600,
    build: (r.harborTime + r.campaign) / 3600,
    hits: s.stats.hits,
    stock,
    wood: s.bag.wood,
    ice: s.bag.ice,
    coins: s.coins,
    gilds: Object.values(s.gilding).reduce((a, b) => a + b),
    owned: s.harbor.collection.length - 1,
    at,
  }
}
const report = []
for (const style of ['active', 'auto', 'friends'] as const)
  for (const policy of policies) {
    const runs = Array.from({ length: seeds }, (_, i) => trial(style, 1 + i, policy))
    const med = (get: (r: (typeof runs)[number]) => number) => Math.round(10 * percentile(runs.map(get))) / 10
    const metric = Object.fromEntries(
      (['build', 'hours', 'hits', 'stock', 'wood', 'ice', 'coins', 'gilds', 'owned'] as const).map((field) => [
        field,
        med((r) => r[field]),
      ]),
    )
    const lights = lenses.slice(1).map((id) => med((r) => r.at[id] ?? Infinity))
    report.push({ style, policy, ...metric, lights: lights.join(' ') })
  }
console.table(report)
