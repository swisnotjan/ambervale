import { lenses, type Costs, type State, type Lens } from './contract.ts'
import { orders } from './catalog.ts'
import { totalBuilt, totalVoyages } from './harbor.ts'
import { canPay, spend } from './economy.ts'

type Glass = { name: string; builds: number; voyages: number; cost: Costs; coins: number }

// Optional cosmetics. All resources are drawn from existing stores. The
// lighting never changes the drop table, work requirements or tool power.
export const glass: Record<Lens, Glass> = {
  day: { name: 'Daylight', builds: 0, voyages: 0, cost: {}, coins: 0 },
  blossom: { name: 'First bloom', builds: 5, voyages: 0, cost: { resin: 240, ore: 125 }, coins: 600 },
  sunset: { name: 'Golden hour', builds: 15, voyages: 0, cost: { resin: 1300, reed: 950 }, coins: 2200 },
  moon: { name: 'Moonrise', builds: 30, voyages: 0, cost: { ice: 16000, resin: 4000 }, coins: 4800 },
  aurora: { name: 'Northern lights', builds: 50, voyages: 0, cost: { wood: 45000, ice: 36000 }, coins: 13000 },
  lanterns: { name: 'Lantern tide', builds: 50, voyages: 50, cost: { wood: 235000, ice: 128000 }, coins: 75000 },
}
export function availableGlass(s: State, id: Lens) {
  return (
    s.step === orders.length &&
    lenses.includes(id) &&
    totalBuilt(s) >= glass[id].builds &&
    totalVoyages(s) >= glass[id].voyages
  )
}
export function canFit(s: State, id: Lens) {
  return (
    availableGlass(s, id) &&
    (s.harbor.collection.includes(id) || (s.coins >= glass[id].coins && canPay(glass[id].cost, s.bag)))
  )
}
/** Preview uses no simulation action. Only an explicit purchase may spend. */
export function fit(s: State, id: Lens, purchase: boolean) {
  if (!canFit(s, id)) return false
  if (!s.harbor.collection.includes(id)) {
    if (purchase !== true) return false
    spend(glass[id].cost, s.bag)
    s.coins -= glass[id].coins
    s.harbor.collection.push(id)
  }
  s.harbor.lens = id
  return true
}

export function restoreLights(s: State, active: unknown, collection: unknown) {
  if (!Array.isArray(collection)) return
  const h = s.harbor
  for (const id of collection.slice(0, 32)) {
    if (!h.collection.includes(id) && availableGlass(s, id)) h.collection.push(id)
  }
  h.lens = h.collection.find((id) => id === active) ?? 'day'
}
