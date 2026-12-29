// Compare prices under the same current engine. The perfect profile is a
// deliberately impossible upper bound which treats every strike as a spark.
import { run, percentile } from './balance.ts'
import { orders } from '../src/sim/index.ts'
import { launchBills } from '../src/sim/legacy.ts'
const mixed = orders.map((o) => o.cost)
const doubled = launchBills.map((c, i) =>
  i < 5 ? c : Object.fromEntries(Object.entries(c).map(([k, n]) => [k, n * 2])),
)
for (const [version, bills] of Object.entries({ launchPrices: launchBills, double: doubled, hand: mixed })) {
  orders.forEach((o, i) => (o.cost = bills[i]))
  for (const mode of ['active', 'hold', 'workshop', 'perfect'] as const) {
    const records = Array.from({ length: Number(process.argv[2]) || 12 }, (_, i) => run(mode, i + 1))
    const med = (get: (r: (typeof records)[number]) => number) => Math.round(percentile(records.map(get)))
    const x = records[0]
    console.log(
      version,
      mode,
      'minutes to zone',
      [4, 10, 16, 22, 30].map((i) => med((r) => r.samples[i - 1].sec / 60)),
      'longest single area (sec)',
      med((r) => r.longest),
      'hits',
      med((r) => r.final.stats.hits),
      'travels',
      med((r) => r.changes),
    )
    if (mode === 'active')
      console.log(
        '  per order (s)',
        x.samples.map((t) => Math.round(t.delta)).join(' '),
        '\n  area max',
        x.samples.map((t) => Math.round(t.longest)).join(' '),
        '\n  by zone',
        Object.values(x.byZone).map((t) => Math.round(t / 60)),
      )
  }
}
