import { raw, type State, type Drop, type Item, type Simulation, type Strike, type Zone } from './contract.ts'
import { firstStep, orders, recipes } from './catalog.ts'
import { gilded, findCurio, setStars } from './curios.ts'
import { charges, earnBundle, hearts } from './friends.ts'
import { homeBonus, project, recordWork, colorways } from './harbor.ts'
import { launchBills } from './legacy.ts'
import { offers } from './contracts.ts'
import { fit } from './lights.ts'
import {
  canPay,
  craftLimit,
  gildCost,
  readyToGild,
  critical,
  experience,
  interval,
  magnet,
  MAX_TOOL,
  MASTERY,
  perks,
  rare,
  spend,
  upgrade,
} from './economy.ts'
import { deposit, isItem, isZone, loadState } from './state.ts'

export * from './contract.ts'
export * from './harbor.ts'
export * from './friends.ts'
export * from './curios.ts'
export { glass, availableGlass, canFit } from './lights.ts'
export { locales, items, recipes, orders, firstStep } from './catalog.ts'
export {
  canPay,
  craftLimit,
  gildCost,
  readyToGild,
  MAX_GILD,
  levelThreshold,
  MASTERY,
  MAX_LEVEL,
  MAX_TOOL,
  perks,
  perkText,
  planCraft,
} from './economy.ts'
export { isGameSave, SAVE_VERSION } from './state.ts'

export function storyOrder(state: Pick<State, 'step' | 'launchStep'>) {
  const order = orders[state.step]
  return order && state.launchStep === state.step && launchBills[state.step]
    ? { ...order, cost: launchBills[state.step] }
    : order
}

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
    const bond = s.bonds[z]
    bond.charge = Math.min(charges(bond), bond.charge + (special ? 6 : 1))

    if (special) {
      s.stats.specials++
      recordWork(s, z, true, false, false, node.variant, false, 0)
      const drops = [
        { id: plant, count: 1 + rank.bloom },
        { id: extra, count: 3 + rank.wild * 2 },
      ]
      const coins = 5 + rank.bloom
      const xp = 9
      reward(coins, xp)
      return { damage: 1, crit: false, broken: true, shower: false, drops, coins, xp }
    }

    const crit = precise || random() < critical(rank.luck) + s.gilding[z] * 0.03
    if (crit) s.stats.crits++
    // Missed sparks never consume progress. Every third aimed hit releases a cache from this area.
    if (precise) s.stats.precise++
    const shower = precise && s.stats.precise % 3 === 0
    const power = damage(z) * (crit ? 2 : 1)
    node.hp -= power
    const broken = node.hp <= 0
    const variant = node.variant
    const shiny = gilded(node.cleared)
    const boost = (homeBonus(s.harbor.docks[z].loads) + 2 * hearts(bond)) / 100

    // A hit always produces something, even before a source is depleted.
    // At mastery, add a guaranteed unit even on nodes where ranks 7 and 8 take
    // the same number of swings to clear.
    let amount = 1 + Math.floor((s.tools[z] - 1) / 2) + Number(s.tools[z] === MAX_TOOL)
    if (crit) amount++
    if (random() < rank.yield * 0.1) amount++
    if (broken) amount += 2 + variant + rank.finish + s.gilding[z]
    if (shower) amount += 3 + s.tools[z]
    if (shiny) amount += broken ? 25 : 2
    if (boost > 0) amount += Math.floor(amount * boost + random())
    const drops: Drop[] = [{ id: base, count: amount }]
    const chance = 0.09 + rank.find * 0.03 + (variant === 1 ? 0.13 : 0)
    if (broken || random() < chance || shower || shiny) {
      const bonus = 1 + Number(broken && variant > 0) + Number(shower) + (shiny && broken ? 3 : 0)
      const extraChance = boost + setStars(s, z) * 0.01
      drops.push({ id: extra, count: bonus + (extraChance ? Math.floor(bonus * extraChance + random()) : 0) })
    }
    // Even a perfectly unlucky player gets a local rare every two full cycles.
    if ((broken && node.cleared % 8 === 7) || random() < rare(rank.find) * (variant === 3 ? 1.5 : 1)) {
      drops.push({ id: treasure, count: 1 })
    }
    if (rank.twins && random() < rank.twins * 0.01) for (const d of drops) d.count *= 2
    const curio = shiny && broken ? findCurio(s, z, node.cleared, random) : undefined
    if (curio !== undefined) s.curios[curio]++
    recordWork(s, z, false, precise, broken, variant, shiny, drops.find((d) => d.id === treasure)?.count ?? 0)
    const coins = (broken ? 1 + variant : 0) + Number(precise) + (shiny && broken ? 24 : 0)
    const xp = 1 + (broken ? 2 : 0) + Number(precise)
    reward(coins, xp)
    if (broken) s.nodes[z] = deposit(z, node.cleared + 1)
    return {
      damage: power,
      crit,
      broken,
      shower,
      drops,
      coins,
      xp,
      ...(shiny ? { gilded: true } : {}),
      ...(curio !== undefined ? { curio } : {}),
    }
  }

  function travel(z: Zone): boolean {
    if (!unlocked(z)) return false
    s.zone = z
    return true
  }
  function finishOuting(score: number) {
    const drops = earnBundle(s, score)
    if (drops) for (const d of drops) collect(d)
    return drops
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
    const order = side === undefined ? storyOrder(s) : s.contracts[side]
    if (!order || !canPay(order.cost, s.bag)) return false
    spend(order.cost, s.bag)
    reward(order.coins, order.xp)
    if (side === undefined) {
      delete s.launchStep
      s.step++
      if (s.step === 2) s.contracts = offers(s.step, random).restore([])
    } else {
      s.deliveries++
      s.contracts[side] = offers(s.step, random).next(side, order.title)
    }
    return true
  }

  function focus(z: Zone) {
    if (!isZone(z) || s.step !== orders.length) return false
    s.harbor.focus = z
    return true
  }
  function repaint(z: Zone, color: number) {
    if (
      !isZone(z) ||
      s.step !== orders.length ||
      !Number.isInteger(color) ||
      !colorways[color] ||
      s.harbor.docks[z].loads < colorways[color].loads
    )
      return false
    s.harbor.docks[z].color = color
    return true
  }
  function ship() {
    if (s.step !== orders.length) return false
    const order = project(s),
      data = order.project
    if (data.done < data.target || data.fee > s.coins || !canPay(order.cost, s.bag)) return false
    const dock = s.harbor.docks[order.zone]
    if (dock.loads >= 1e12) return false
    spend(order.cost, s.bag)
    s.coins -= data.fee
    reward(order.coins, order.xp)
    dock.work = 0
    dock.loads++
    return true
  }
  function gild(z: Zone) {
    if (!isZone(z) || s.step !== orders.length || !readyToGild(s, z)) return false
    const bill = gildCost(s, z)!
    spend(bill.cost, s.bag)
    s.coins -= bill.coins
    s.gilding[z]++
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
    if (!perk || (perk.mastery && level().level < MASTERY) || s.points < 1 || s.perks[id] >= perk.max) return false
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
    finishOuting,
    craft,
    complete,
    focus,
    ship,
    gild,
    repaint,
    fitLens: (id, purchase = false) => fit(s, id, purchase),
    improve,
    learn,
    toolCost,
    damage,
    level,
    holdDelay: () => interval(s.perks.tempo),
    magnetDelay: () => magnet(s.perks.magnet),
    critChance: () => critical(s.perks.luck) + s.gilding[s.zone] * 0.03,
  }
}
