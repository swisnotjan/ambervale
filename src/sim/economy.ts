import {
  raw,
  type State,
  type Costs,
  type Item,
  type Perk,
  type Recipe,
  type ToolCost,
  type Zone,
} from './contract.ts'
import { firstStep, recipes } from './catalog.ts'

type Pair = [Item, number]
function pairs(cost: Costs): Pair[] {
  return Object.entries(cost) as Pair[]
}

export function canPay(cost: Costs, bag: Costs): boolean {
  return pairs(cost).every(([id, n]) => (bag[id] ?? 0) >= n)
}

export function craftLimit(recipe: Recipe, bag: Costs): number {
  return Math.min(...pairs(recipe.cost).map(([id, n]) => Math.floor((bag[id] ?? 0) / n)))
}

/** Work backwards from the order, coalescing shared ingredients before rounding up batches.
 * The returned operations can be executed in order, from planks to lighthouse components.
 * An existing ingredient may be allocated to the order OR a recipe, never to both.
 */
export function planCraft(cost: Costs, bag: Costs) {
  const needs = { ...cost }
  const batches: { id: Item; batches: number }[] = []
  for (let i = recipes.length - 1; i >= 0; i--) {
    const { id, cost: ingredients, count } = recipes[i]
    const deficit = (needs[id] ?? 0) - (bag[id] ?? 0)
    delete needs[id]
    if (deficit <= 0) continue
    const n = Math.ceil(deficit / count)
    batches.unshift({ id, batches: n })
    for (const [component, amount] of pairs(ingredients)) {
      needs[component] = (needs[component] ?? 0) + amount * n
    }
  }
  for (const [id, n] of pairs(needs)) {
    const deficit = n - (bag[id] ?? 0)
    if (deficit > 0) needs[id] = deficit
    else delete needs[id]
  }
  return { needs, batches }
}

export function spend(cost: Costs, bag: Record<Item, number>, batches = 1): void {
  for (const [id, n] of pairs(cost)) bag[id] -= n * batches
}

export const perks: Perk[] = [
  {
    id: 'tempo',
    name: 'Quick hands',
    max: 5,
    icon: 'gear',
    description: 'Time between swings',
  },
  {
    id: 'luck',
    name: 'Lucky strike',
    max: 5,
    icon: 'clover',
    description: 'Critical hit chance',
  },
  {
    id: 'yield',
    name: 'Full pockets',
    max: 6,
    icon: 'wood',
    description: 'Chance of extra harvest',
  },
  {
    id: 'find',
    name: 'Prospector',
    max: 6,
    icon: 'amber',
    description: 'Rare drop chance',
  },
  {
    id: 'magnet',
    name: 'Magnet',
    max: 4,
    icon: 'compass',
    description: 'Auto-collect delay',
  },
  {
    id: 'bloom',
    name: 'Green thumb',
    max: 4,
    icon: 'lotus',
    description: 'Items per bloom',
  },
  {
    id: 'finish',
    name: 'Finishing touch',
    max: 6,
    icon: 'ruby',
    description: 'Extra on final hit',
  },
  {
    id: 'twins',
    name: 'Double take',
    max: 10,
    icon: 'crate',
    mastery: true,
    description: 'Double harvest chance',
  },
  {
    id: 'seeker',
    name: 'Treasure hunter',
    max: 10,
    icon: 'orrery',
    mastery: true,
    description: 'Curio drop chance',
  },
  { id: 'wild', name: 'Wildcraft', max: 10, icon: 'pie', mastery: true, description: 'Materials per bloom' },
]

export const hp: Record<Zone, readonly number[]> = {
  forest: [8, 11, 14, 18],
  mine: [13, 17, 21, 26],
  meadow: [10, 13, 16, 19],
  river: [12, 16, 18, 23],
  snow: [16, 21, 24, 30],
}

export function interval(rank: number) {
  return 460 - rank * 32
}
export function magnet(rank: number) {
  return 2200 - rank * 350
}
export function critical(rank: number) {
  return (5 + rank * 4) / 100
}
export function rare(rank: number) {
  return (1 + rank * 0.5) / 100
}

export function perkText(id: string, rank: number): string {
  switch (id) {
    case 'twins':
      return rank + '%'
    case 'seeker':
      return 35 + rank * 3 + '%'
    case 'wild':
      return '+' + (rank * 2 + 3)
    case 'tempo':
      return interval(rank) + ' ms'
    case 'magnet':
      return (magnet(rank) / 1000).toLocaleString('en-US') + ' s'
    case 'luck':
      return Math.round(critical(rank) * 100) + '%'
    case 'yield':
      return rank * 10 + '%'
    case 'find':
      return (rare(rank) * 100).toLocaleString('en-US') + '%'
    case 'bloom':
      return 1 + rank + '×'
    case 'finish':
      return '+' + rank
    default:
      return ''
  }
}

export const MASTERY = 37
export const MAX_LEVEL = 1 + perks.reduce((sum, perk) => sum + perk.max, 0)
export function levelThreshold(level: number): number {
  return 30 * (level - 1) * level + 360 * Math.max(0, level - MASTERY) ** 2
}

export function experience(xp: number) {
  // Largest level for which the cumulative threshold fits the XP balance.
  const extra = xp - levelThreshold(MASTERY)
  // 390 n² + 2190 n above the original level-37 threshold.
  const level =
    extra < 0
      ? Math.floor((1 + Math.sqrt(1 + (4 * xp) / 30)) / 2)
      : Math.min(MAX_LEVEL, MASTERY + Math.floor((Math.sqrt(2190 ** 2 + 4 * 390 * extra) - 2190) / 780))
  const threshold = levelThreshold(level)
  const total = levelThreshold(level + 1) - threshold
  return { level, filled: level === MAX_LEVEL ? total : xp - threshold, total }
}

export const MAX_TOOL = 8

export const MAX_GILD = 5
export function gildCost(s: State, z: Zone) {
  const n = s.gilding[z]
  if (s.tools[z] !== MAX_TOOL || n >= MAX_GILD) return null
  const cost: Costs = { [raw[z][2]]: [10, 24, 46, 74, 120][n], [raw[z][3]]: [4, 8, 12, 16, 24][n] }
  const coins = [3200, 5600, 9800, 14300, 22000][n]
  return { cost, coins, loads: [1, 4, 8, 14, 21][n] }
}
export function readyToGild(s: State, z: Zone) {
  const bill = gildCost(s, z)
  return bill && s.harbor.docks[z].loads >= bill.loads && s.coins >= bill.coins && canPay(bill.cost, s.bag)
}

export function upgrade(z: Zone, rank: number): ToolCost | null {
  if (rank >= MAX_TOOL) return null
  const [base, extra, treasure, plant] = raw[z]
  const step = Math.max([0, 1, 3, 10, 16, 22, 25, 30][rank], firstStep(z) + rank - 1)
  const coins = [0, 12, 45, 115, 230, 475, 820, 1650][rank]
  const cost: Costs = { [base]: [0, 12, 48, 96, 165, 250, 400, 720][rank] }
  if (rank > 1) cost[extra] = [0, 0, 8, 15, 25, 40, 65, 110][rank]
  if (rank > 2) cost[treasure] = [0, 0, 0, 1, 2, 4, 6, 12][rank]
  if (rank === 7) cost[plant] = 4
  return { step, coins, cost }
}
