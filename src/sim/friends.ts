import { raw, type Bond, type State, type Zone, type Drop } from './contract.ts'
import { homeBonus, recordFriendWork } from './harbor.ts'
import { setStars } from './curios.ts'

/** One invite per region. Charges wait indefinitely, even if an outing is
 * abandoned. Spending a charge and crediting the bundle is one transaction. */
export const heartsAt = [1, 6, 16, 36, 66] as const
export const outings: Record<Zone, { name: string; goal: number; minimum: number; good: number; rule: string }> = {
  forest: { name: 'Acorn rain', goal: 12, minimum: 3, good: 8, rule: 'Sweep up the falling acorns.' },
  mine: {
    name: 'Echo stones',
    goal: 9,
    minimum: 2,
    good: 5,
    rule: 'Watch the crystals, then repeat their pattern.',
  },
  meadow: {
    name: 'Petal trail',
    goal: 16,
    minimum: 5,
    good: 11,
    rule: 'Trace a path through the glowing flowers.',
  },
  river: { name: 'Ripple fishing', goal: 6, minimum: 1, good: 3, rule: 'Tap when the moving ring turns green.' },
  snow: { name: 'Hidden pairs', goal: 4, minimum: 1, good: 3, rule: 'Turn over the tiles to match the pairs.' },
}
export const hearts = (b: Bond) => heartsAt.filter((n) => b.stars >= n).length
export const charges = (b: Pick<Bond, 'rounds' | 'stars'>) => (!b.rounds ? 20 : b.stars >= heartsAt[4] ? 360 : 195)
export const nextPlay = (b: Bond) => Math.max(0, charges(b) - b.charge)
export const invited = (s: State, z = s.zone) => s.step > 0 && s.friends[z] && nextPlay(s.bonds[z]) === 0
export function playStars(z: Zone, score: number) {
  const g = outings[z]
  return score === g.goal ? 3 : score >= g.good ? 2 : score >= g.minimum ? 1 : 0
}
export function earnBundle(s: State, score: number) {
  const z = s.zone
  const stars = playStars(z, score)
  if (!invited(s) || !stars || !Number.isInteger(score) || score > outings[z].goal) return
  const b = s.bonds[z]
  b.rounds++
  b.charge = 0
  b.best = Math.max(score, b.best)
  b.stars += stars
  const [base, secondary, rare, plant] = raw[z],
    tool = s.tools[z]
  // Friends benefit from the same local harvest and curio bonuses as the
  // player's tool. A perfected bond offers bigger bundles less frequently.
  const boost = (1 + (homeBonus(s.harbor.docks[z].loads) + 2 * hearts(b)) / 100) * (hearts(b) === 5 ? 1.55 : 1)
  const drops: Drop[] = [
    { id: base, count: Math.ceil((18 + stars * 8) * tool * (1 + 0.082 * tool) * boost) },
    {
      id: secondary,
      count: Math.ceil((4 + 3 * stars) * (0.715 + tool * 0.366) * (boost + setStars(s, z) * 0.01)),
    },
  ]
  recordFriendWork(s, z, stars)
  drops.push({ id: rare, count: stars })
  if (stars >= 2) drops.push({ id: plant, count: stars - 1 })
  return drops
}
