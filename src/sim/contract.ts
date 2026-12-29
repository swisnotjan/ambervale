/** The shared contract for the simulation, renderer and player UI. All player-facing strings in Russian. */
export const zones = ['forest', 'mine', 'meadow', 'river', 'snow'] as const
export type Zone = (typeof zones)[number]
export const decorations = (requests: number) => Math.min(zones.length, Math.floor(requests / 5))
export const festive = (zone: Zone, requests: number) => zones.indexOf(zone) < decorations(requests)
export const raw = {
  forest: ['wood', 'resin', 'amber', 'berry'],
  mine: ['stone', 'ore', 'ruby', 'mushroom'],
  meadow: ['wheat', 'flax', 'honey', 'clover'],
  river: ['fish', 'reed', 'pearl', 'lotus'],
  snow: ['ice', 'silver', 'opal', 'frost'],
} as const
// primary, secondary, rare, temporary above. Processed below.
export const goods = [
  'board',
  'glue',
  'brick',
  'ingot',
  'flour',
  'cloth',
  'rope',
  'meal',
  'glass',
  'wire',
  'gear',
  'lantern',
  'lens',
  'compass',
  'beacon',
] as const
export type Item = (typeof raw)[Zone][number] | (typeof goods)[number]
export type Costs = Partial<Record<Item, number>>
export interface Locale {
  name: string
  tool: string
  sources: string[]
  special: string
  description: string
}
export interface Resource {
  name: string
  description: string
  zone: Zone
  kind: 'base' | 'secondary' | 'rare' | 'bonus' | 'made'
}
export interface Recipe {
  id: Item
  cost: Costs
  /* number received per batch */ count: number
  /* first step (0-based) to see & use */ step: number
}
export interface Order {
  title: string
  story: string
  client: string
  /* story order visual for chapter */ zone: Zone
  cost: Costs
  coins: number
  xp: number
  unlock?: Zone
  /* visible milestone / building in the zone */ landmark?: string
}
export interface Perk {
  id: string
  name: string
  description: string
  max: number
  /* icon selected from fixed inventory keys */ icon: Item
}
export interface Deposit {
  variant: number
  hp: number
  max: number
  cleared: number
}
export interface Drop {
  id: Item
  count: number
}
export interface Strike {
  drops: Drop[]
  damage: number
  crit: boolean
  broken: boolean
  shower: boolean
  coins: number
  xp: number
}
export interface State {
  version: number
  zone: Zone
  step: number
  /* completed story orders */ coins: number
  xp: number
  points: number
  bag: Record<Item, number>
  found: Record<Item, number>
  tools: Record<Zone, number>
  perks: Record<string, number>
  nodes: Record<Zone, Deposit>
  contracts: Order[]
  deliveries: number
  friends: Record<Zone, boolean>
  stats: { hits: number; crafts: number; crits: number; precise: number; specials: number; seconds: number }
}
export interface ToolCost {
  cost: Costs
  coins: number
  step: number
}
export interface Simulation {
  s: State
  /* if special use one-click bonus. precise = optional gold mark hit. Only items credited later via collect(). Coins and xp instant. */
  hit(special?: boolean, precise?: boolean): Strike
  collect(drop: Drop): void
  unlocked(z: Zone): boolean
  travel(z: Zone): boolean
  greet(): boolean
  /* return false on failed transactions. Number of batches, not output quantity */
  craft(id: Item, batches?: number): boolean
  complete(/* no arg for main, side contract index for optional side delivery */ side?: number): boolean
  improve(z: Zone): boolean
  learn(id: string): boolean
  toolCost(z: Zone): ToolCost | null
  damage(z: Zone): number
  /* level starts at 1. xp needed this level and already filled, for HUD */
  level(): { level: number; filled: number; total: number }
  /* in milliseconds */
  holdDelay(): number
  magnetDelay(): number
  /* chance 0..1 */
  critChance(): number
}
