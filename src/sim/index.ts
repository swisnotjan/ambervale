import { raw, type Drop, type Item, type Simulation, type Strike, type Zone } from './contract.ts'
import { firstStep, orders, recipes } from './catalog.ts'
import { offers } from './contracts.ts'
import {
  canPay,
  craftLimit,
  critical,
  experience,
  interval,
  magnet,
  MAX_TOOL,
  perks,
  rare,
  spend,
  upgrade,
} from './economy.ts'
import { deposit, isItem, isZone, loadState } from './state.ts'

export * from './contract.ts'
export { locales, items, recipes, orders, firstStep } from './catalog.ts'
export { canPay, craftLimit, levelThreshold, MAX_LEVEL, MAX_TOOL, perks, perkText, planCraft } from './economy.ts'
export { isGameSave, SAVE_VERSION } from './state.ts'

export function createGame(saved?: unknown, random: () => number = Math.random): Simulation {
  const s = loadState(saved, random)

  function unlocked(z: Zone) {
    return isZone(z) && s.step >= firstStep(z)
  }
  function toolCost(z: Zone) {
    return isZone(z) ? upgrade(z, s.tools[z]) : null
  }
  function damage(z: Zone) {
    return s.tools[z]
  }
  function level() {
    return experience(s.xp)
  }
  function reward(coins: number, xp: number) {
    const before = level().level
    s.coins += coins
    s.xp += xp
    s.points += level().level - before
  }

  function collect({ id, count }: Drop) {
    if (!isItem(id) || !Number.isSafeInteger(count) || count < 1 || !Number.isSafeInteger(s.found[id] + count))
      return
    s.bag[id] += count
    s.found[id] += count
  }

  function hit(special = false, precise = false): Strike {
    const z = s.zone
    const node = s.nodes[z]
    const [base, extra, treasure, plant] = raw[z]
    const rank = s.perks
    s.stats.hits++

    if (special) {
      s.stats.specials++
      const drops = [
        { id: plant, count: 1 + rank.bloom },
        { id: extra, count: 3 },
      ]
      const coins = 5 + rank.bloom
      const xp = 9
      reward(coins, xp)
      return { damage: 1, crit: false, broken: true, shower: false, drops, coins, xp }
    }

    const crit = precise || random() < critical(rank.luck)
    if (crit) s.stats.crits++
    // Missed sparks never consume progress. Every third aimed hit releases a cache from this area.
    if (precise) s.stats.precise++
    const shower = precise && s.stats.precise % 3 === 0
    const power = damage(z) * (crit ? 2 : 1)
    node.hp -= power
    const broken = node.hp <= 0
    const variant = node.variant

    // A hit always produces something, even before a source is depleted.
    // At mastery, add a guaranteed unit even on nodes where ranks 7 and 8 take
    // the same number of swings to clear.
    let amount = 1 + Math.floor((s.tools[z] - 1) / 2) + Number(s.tools[z] === MAX_TOOL)
    if (crit) amount++
    if (random() < rank.yield * 0.1) amount++
    if (broken) amount += 2 + variant + rank.finish
    if (shower) amount += 3 + s.tools[z]
    const drops: Drop[] = [{ id: base, count: amount }]
    const chance = 0.09 + rank.find * 0.03 + (variant === 1 ? 0.13 : 0)
    if (broken || random() < chance || shower) {
      drops.push({ id: extra, count: 1 + Number(broken && variant > 0) + Number(shower) })
    }
    // Even a perfectly unlucky player gets a local rare every two full cycles.
    if ((broken && node.cleared % 8 === 7) || random() < rare(rank.find) * (variant === 3 ? 1.5 : 1)) {
      drops.push({ id: treasure, count: 1 })
    }
    const coins = (broken ? 1 + variant : 0) + Number(precise)
    const xp = 1 + (broken ? 2 : 0) + Number(precise)
    reward(coins, xp)
    if (broken) s.nodes[z] = deposit(z, node.cleared + 1)
    return { damage: power, crit, broken, shower, drops, coins, xp }
  }

  function travel(z: Zone): boolean {
    if (!unlocked(z)) return false
    s.zone = z
    return true
  }
  function greet() {
    if (s.friends[s.zone]) return false
    s.friends[s.zone] = true
    return true
  }

  function craft(id: Item, batches = 1): boolean {
    const recipe = recipes.find((r) => r.id === id)
    if (
      !recipe ||
      recipe.step > s.step ||
      !Number.isSafeInteger(batches) ||
      batches < 1 ||
      batches > craftLimit(recipe, s.bag)
    )
      return false
    spend(recipe.cost, s.bag, batches)
    collect({ id, count: recipe.count * batches })
    s.stats.crafts += batches
    reward(0, batches)
    return true
  }

  function complete(side?: number): boolean {
    if (side !== undefined && (!Number.isInteger(side) || side < 0 || side >= s.contracts.length)) return false
    const order = side === undefined ? orders[s.step] : s.contracts[side]
    if (!order || !canPay(order.cost, s.bag)) return false
    spend(order.cost, s.bag)
    reward(order.coins, order.xp)
    if (side === undefined) {
      s.step++
      if (s.step === 2) s.contracts = offers(s.step, random).restore([])
    } else {
      s.deliveries++
      s.contracts[side] = offers(s.step, random).next(side, order.title)
    }
    return true
  }

  function improve(z: Zone): boolean {
    const bill = toolCost(z)
    if (!bill || bill.step > s.step || bill.coins > s.coins || !canPay(bill.cost, s.bag)) return false
    spend(bill.cost, s.bag)
    s.coins -= bill.coins
    s.tools[z]++
    return true
  }

  function learn(id: string): boolean {
    const perk = perks.find((p) => p.id === id)
    if (!perk || s.points < 1 || s.perks[id] >= perk.max) return false
    s.points--
    s.perks[id]++
    return true
  }

  return {
    s,
    hit,
    collect,
    unlocked,
    travel,
    greet,
    craft,
    complete,
    improve,
    learn,
    toolCost,
    damage,
    level,
    holdDelay: () => interval(s.perks.tempo),
    magnetDelay: () => magnet(s.perks.magnet),
    critChance: () => critical(s.perks.luck),
  }
}
