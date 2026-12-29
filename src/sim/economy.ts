import { raw, type Costs, type Item, type Perk, type Recipe, type ToolCost, type Zone } from './contract.ts'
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
    name: 'Лёгкая рука',
    max: 5,
    icon: 'gear',
    description: 'При удержании пауза между ударами короче на 32 мс за ранг.',
  },
  {
    id: 'luck',
    name: 'Меткий глаз',
    max: 5,
    icon: 'clover',
    description: 'Повышает шанс двойного удара с добавкой к добыче.',
  },
  {
    id: 'yield',
    name: 'Запасливость',
    max: 6,
    icon: 'wood',
    description: 'Шанс получить ещё одну единицу основного ресурса с каждого удара.',
  },
  {
    id: 'find',
    name: 'Чутьё',
    max: 6,
    icon: 'amber',
    description: 'Повышает шанс редкой находки. Чаще попадаются и дополнительные материалы.',
  },
  {
    id: 'magnet',
    name: 'Притяжение',
    max: 4,
    icon: 'compass',
    description: 'Добыча быстрее летит в рюкзак без наведения.',
  },
  {
    id: 'bloom',
    name: 'Садовник',
    max: 4,
    icon: 'lotus',
    description: 'Больше находок с каждого временного растения.',
  },
  {
    id: 'finish',
    name: 'Последний штрих',
    max: 6,
    icon: 'ruby',
    description: 'Дополнительная добыча, когда источник исчерпан.',
  },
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
    case 'tempo':
      return interval(rank) + ' мс'
    case 'magnet':
      return (magnet(rank) / 1000).toLocaleString('ru-RU') + ' с'
    case 'luck':
      return Math.round(critical(rank) * 100) + '%'
    case 'yield':
      return rank * 10 + '%'
    case 'find':
      return (rare(rank) * 100).toLocaleString('ru-RU') + '%'
    case 'bloom':
      return 1 + rank + ' шт.'
    case 'finish':
      return '+' + rank
    default:
      return ''
  }
}

export const MAX_LEVEL = 1 + perks.reduce((sum, perk) => sum + perk.max, 0)
export function levelThreshold(level: number): number {
  return 30 * (level - 1) * level
}

export function experience(xp: number) {
  // Largest level for which the cumulative threshold fits the XP balance.
  const level = Math.min(MAX_LEVEL, Math.floor((1 + Math.sqrt(1 + (4 * xp) / 30)) / 2))
  const threshold = levelThreshold(level)
  const total = levelThreshold(level + 1) - threshold
  return { level, filled: level === MAX_LEVEL ? total : xp - threshold, total }
}

export const MAX_TOOL = 8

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
