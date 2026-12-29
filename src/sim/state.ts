import { zones, type Deposit, type Item, type State, type Zone } from './contract.ts'
import { firstStep, items, orders } from './catalog.ts'
import { offers } from './contracts.ts'
import { experience, hp, MAX_TOOL, perks, upgrade } from './economy.ts'

export const SAVE_VERSION = 1

export const isZone = (z: unknown): z is Zone => zones.includes(z as Zone)
export const isItem = (key: unknown): key is Item => typeof key === 'string' && Object.hasOwn(items, key)

export function deposit(zone: Zone, cleared: number): Deposit {
  const variant = cleared % hp[zone].length
  const max = hp[zone][variant]
  return { cleared, variant, max, hp: max }
}

function count(value: unknown, limit = 1e12) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.min(limit, Math.floor(value))) : 0
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}
}

function table<K extends string, V>(keys: readonly K[], read: (key: K) => V): Record<K, V> {
  return Object.fromEntries(keys.map((key) => [key, read(key)])) as Record<K, V>
}

/** Basic save envelope check. Values are independently normalised by loadState. */
export function isGameSave(input: unknown): boolean {
  const value = record(input)
  return (
    value.version === SAVE_VERSION &&
    isZone(value.zone) &&
    Number.isInteger(value.step) &&
    value.step === count(value.step, orders.length) &&
    Object.hasOwn(record(value.bag), 'wood') &&
    Object.hasOwn(record(value.nodes), 'forest')
  )
}

export function loadState(input: unknown, random: () => number): State {
  const source = isGameSave(input) ? record(input) : {}
  const step = count(source.step, orders.length)
  const zone = isZone(source.zone) && step >= firstStep(source.zone) ? source.zone : 'forest'
  const inventory = record(source.bag)
  const history = record(source.found)
  const tools = record(source.tools)
  const deposits = record(source.nodes)
  const friends = record(source.friends)
  const skills = record(source.perks)
  const stats = record(source.stats)
  const ids = Object.keys(items) as Item[]
  const xp = count(source.xp)
  let points = experience(xp).level - 1
  const ranks: Record<string, number> = {}
  for (const { id, max } of perks) {
    ranks[id] = count(skills[id], Math.min(max, points))
    points -= ranks[id]
  }
  const bag = table(ids, (key) => count(inventory[key]))
  const hits = count(stats.hits)

  return {
    version: SAVE_VERSION,
    step,
    zone,
    xp,
    points,
    perks: ranks,
    coins: count(source.coins),
    deliveries: count(source.deliveries),
    bag,
    found: table(ids, (key) => Math.max(bag[key], count(history[key]))),
    tools: table(zones, (z) => {
      let rank = count(tools[z], MAX_TOOL) || 1
      while (rank > 1 && upgrade(z, rank - 1)!.step > step) rank--
      return rank
    }),
    nodes: table(zones, (z) => {
      const current = record(deposits[z])
      const node = deposit(z, count(current.cleared))
      node.hp = count(current.hp, node.max) || node.max
      return node
    }),
    contracts: offers(step, random).restore(source.contracts),
    friends: table(zones, (z) => step >= firstStep(z) && friends[z] === true),
    stats: {
      hits,
      crafts: count(stats.crafts),
      crits: count(stats.crits, hits),
      precise: count(stats.precise, count(stats.crits, hits)),
      specials: count(stats.specials, hits),
      seconds:
        typeof stats.seconds === 'number' && Number.isFinite(stats.seconds)
          ? Math.max(0, Math.min(1e12, stats.seconds))
          : 0,
    },
  }
}
