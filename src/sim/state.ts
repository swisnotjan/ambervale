import { zones, type Deposit, type Item, type State, type Zone } from './contract.ts'
import { firstStep, items, orders } from './catalog.ts'
import { offers } from './contracts.ts'
import { charges, outings } from './friends.ts'
import { colorways, requirement } from './harbor.ts'
import { restoreLights } from './lights.ts'
import { curios, gilded } from './curios.ts'
import { experience, hp, MAX_TOOL, MAX_GILD, gildCost, MASTERY, perks, upgrade } from './economy.ts'

export const SAVE_VERSION = 1

export const isZone = (z: unknown): z is Zone => zones.includes(z as Zone)
export const isItem = (key: unknown): key is Item => typeof key === 'string' && Object.hasOwn(items, key)

export function deposit(zone: Zone, cleared: number): Deposit {
  const variant = cleared % hp[zone].length
  const max = hp[zone][variant] * (gilded(cleared) ? 4 : 1)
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
  const bonds = record(source.bonds)
  const skills = record(source.perks)
  const harbor = step === orders.length ? record(source.harbor) : {}
  const docks = record(harbor.docks)
  const collection = Array.isArray(source.curios) ? source.curios : []
  const stats = record(source.stats)
  const ids = Object.keys(items) as Item[]
  const xp = count(source.xp)
  const level = experience(xp).level
  let points = level - 1
  const ranks: Record<string, number> = {}
  for (const { id, max, mastery } of perks) {
    ranks[id] = mastery && level < MASTERY ? 0 : count(skills[id], Math.min(max, points))
    points -= ranks[id]
  }
  const bag = table(ids, (key) => count(inventory[key]))
  const hits = count(stats.hits)

  const state: State = {
    version: SAVE_VERSION,
    edition: 2,
    ...((source.edition === undefined || source.launchStep === step) && step >= 5 && step < orders.length
      ? { launchStep: step }
      : {}),
    step,
    zone,
    xp,
    points,
    perks: ranks,
    coins: count(source.coins),
    deliveries: count(source.deliveries),
    bag,
    found: table(ids, (key) => Math.max(bag[key], count(history[key]))),
    gilding: table(zones, () => 0),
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
    curios: curios.map((_, i) => (step >= firstStep(zones[Math.floor(i / 5)]) ? count(collection[i], 20) : 0)),
    harbor: {
      focus: isZone(harbor.focus) ? harbor.focus : 'forest',
      lens: 'day',
      collection: ['day'],
      docks: table(zones, (z) => {
        const entry = record(docks[z])
        const loads = count(entry.loads)
        const work = count(entry.work, requirement(z, loads).target)
        const color = count(entry.color, colorways.length - 1)
        return { loads, work, color: loads >= colorways[color].loads ? color : 0 }
      }),
    },
    bonds: table(zones, (z) => {
      const known = step >= firstStep(z)
      const b = known ? record(bonds[z]) : {}
      const rounds = friends[z] === true ? count(b.rounds) : 0
      const stars = count(b.stars, rounds * 3)
      const best = rounds ? count(b.best, outings[z].goal) : 0
      const charge = count(
        b.charge ?? (known && source.bonds === undefined && count(record(deposits[z]).cleared) >= 5 ? 20 : 0),
        charges({ rounds, stars }),
      )
      return { charge, rounds, stars, best }
    }),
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
  const gilds = record(source.gilding)
  restoreLights(state, harbor.lens, harbor.collection)
  for (const z of zones) {
    const target = count(gilds[z], MAX_GILD)
    while (state.gilding[z] < target) {
      const bill = gildCost(state, z)
      if (!bill || bill.loads > state.harbor.docks[z].loads) break
      state.gilding[z]++
    }
  }
  return state
}
