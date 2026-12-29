import {
  zones,
  type Zone,
  type Item,
  type State,
  type Project,
  type Costs,
  type Order,
  type Work,
} from './contract.ts'
import { locales, firstStep, orders } from './catalog.ts'

type Building = [title: string, story: string, ...materials: Item[]]
export const works: Record<Zone, Building[]> = {
  forest: [
    ['Timber lodge', 'I kept the cart moving all winter. Time to give the crew a roof.', 'board', 'glue', 'brick'],
    ['Cedar shingles', 'A steeper roof will shed the rain before it touches the oak.', 'crate', 'ingot', 'oil'],
    ['Log yard', 'A dry stack by the lodge means the saw can run all year.', 'board', 'rope', 'anchor'],
    ['Saw shed', 'Help me set a second roof over the saw and the workbench.', 'gear', 'board', 'cloth'],
    [
      'Carpenter’s bench',
      'A bench by the door will give visitors a place to try their hand.',
      'wagon',
      'glue',
      'wire',
    ],
    ['Lamp lane', 'Let’s light the walk home after the late shift.', 'lantern', 'crate', 'oil'],
    ['Loft window', 'We’ll sleep under the eaves and wake with the sun.', 'lens', 'board', 'sail'],
    [
      'Apple trees',
      'A pair of trees for the first shade of spring. The fruit is for Lada.',
      'crate',
      'pie',
      'rope',
    ],
    ['Wagon stop', 'A new cart should bring the whole hillside within reach.', 'wagon', 'winch', 'oil'],
    ['Foresters’ guild', 'When the green pennant goes up, our carpenters can sail.', 'beacon', 'wagon', 'feast'],
  ],
  mine: [
    ['Stone hearth', 'One good forge is all we need to get the first tools out.', 'brick', 'ingot', 'glue'],
    ['Copper awning', 'I’d like to keep the rain off the bellows this time.', 'ingot', 'board', 'wire'],
    ['Anvil court', 'We’ll raise an anvil by the fire. Mind the sparks.', 'anchor', 'brick', 'oil'],
    ['Foundry walls', 'A stone shell around the furnace will hold the heat after dark.', 'brick', 'gear', 'glass'],
    ['Chain hoist', 'My back could use a break. Let’s rig a little crane.', 'winch', 'anchor', 'crate'],
    ['Twin flues', 'We need a second chimney before I light both fires.', 'brick', 'lantern', 'wire'],
    ['Tool store', 'Our best tools deserve better than a crate by the door.', 'wagon', 'anchor', 'sail'],
    ['Ruby windows', 'A pane of red glass can turn a north wall into a sunset.', 'glass', 'compass', 'oil'],
    ['Ore tram', 'A short track will carry the ore down to the furnace.', 'gear', 'winch', 'board'],
    ['Foundry seal', 'Every bar we ship from now on will bear this mark.', 'orrery', 'anchor', 'crate', 'feast'],
  ],
  meadow: [
    ['Harbor bakery', 'I can smell the first loaf already. Let’s raise the bakehouse.', 'flour', 'board', 'brick'],
    ['Flower boxes', 'The bees came with us. They’ll need flowers close by.', 'pie', 'crate', 'glass'],
    ['Bread stall', 'Warm rolls for the morning boats, fresh pies when they return.', 'feast', 'cloth', 'board'],
    [
      'Mill tower',
      'The breeze is stronger above the rooftops. We’ll build up to meet it.',
      'wagon',
      'brick',
      'cloth',
    ],
    [
      'Windmill sails',
      'Watch the wind catch the cloth. We’re ready to grind our own grain.',
      'sail',
      'gear',
      'oil',
    ],
    ['Cooling room', 'A cool side room will keep the dough from rising too soon.', 'flour', 'glass', 'crate'],
    ['Wheat garden', 'A little patch of gold will remind us of home.', 'rope', 'pie', 'winch'],
    ['Field guardian', 'An old coat and some straw ought to fool the crows.', 'cloth', 'bell', 'wagon'],
    ['Flour cart', 'We can feed the whole fleet if we get this cart rolling.', 'wagon', 'flour', 'feast'],
    [
      'Golden vane',
      'Set the vane toward the sea. The bakers are joining the fleet.',
      'sail',
      'orrery',
      'pie',
      'crate',
    ],
  ],
  river: [
    ['First pier', 'A dock deep enough for a loaded boat. That’s where we start.', 'rope', 'board', 'anchor'],
    ['Boathouse', 'Give me a place to mend a hull out of the rain.', 'sail', 'oil', 'brick'],
    [
      'Mooring posts',
      'Tie the large boats here. The little ones can stay in the shallows.',
      'rope',
      'anchor',
      'crate',
    ],
    ['Blue skiff', 'One nimble boat for the short run between ships.', 'sail', 'board', 'oil'],
    ['Dockside crane', 'We’ll lift the cargo right off the deck.', 'winch', 'gear', 'rope'],
    ['Fish market', 'I’m saving a corner for fresh bread from the bakery.', 'feast', 'ice', 'board'],
    ['Net racks', 'After a day at sea even a net needs a rest.', 'rope', 'oil', 'cloth'],
    ['Signal tower', 'Our lookout will see the fleet long before the bell rings.', 'lens', 'lantern', 'sail'],
    ['Quay lights', 'Hang a lamp at each mooring. No more guessing in the mist.', 'lantern', 'oil', 'compass'],
    [
      'Ocean cutter',
      'We’ve built a ship that can cross the open sea. Pick a heading.',
      'sail',
      'winch',
      'feast',
      'beacon',
    ],
  ],
  snow: [
    [
      'Hilltop lookout',
      'The harbor needs a watchtower. I saved the highest rock for us.',
      'glass',
      'wire',
      'brick',
    ],
    ['Copper dome', 'A round roof will turn with the stars.', 'wire', 'glass', 'gear'],
    ['Sky telescope', 'Set the big lens facing east. There’s a new star to follow.', 'lens', 'gear', 'crate'],
    ['Flagstone path', 'Give the night watch a sure footing on the climb.', 'brick', 'bell', 'lantern'],
    ['Chart room', 'We’ll spread the old charts here and draw in the new islands.', 'compass', 'sail', 'board'],
    ['Star lamps', 'A row of small lamps will trace the shape of the northern sky.', 'lantern', 'bell', 'oil'],
    ['Summit steps', 'The instruments will be easier to carry up a gentler slope.', 'glass', 'winch', 'wagon'],
    ['Moon garden', 'The garden will catch the moonlight even on a winter night.', 'bell', 'glass', 'pie'],
    ['Second tower', 'Two telescopes can measure how far the light has traveled.', 'lens', 'compass', 'anchor'],
    [
      'Clockwork sky',
      'When the planets start turning, every ship will know its way home.',
      'orrery',
      'beacon',
      'feast',
    ],
  ],
}

// The first two buildings go up in a single trip. Later projects are split
// into deliveries so that a short visit can end on a permanent step.
export const thresholds = [1, 2, 4, 6, 8, 11, 14, 17, 21, 25] as const
export const finalLoad = thresholds[thresholds.length - 1]
export function stage(loads: number) {
  let n = 0
  while (n < thresholds.length && loads >= thresholds[n]) n++
  return n
}
export const built = (s: State, z: Zone) => stage(s.harbor.docks[z].loads)
export const voyages = (loads: number) => Math.max(0, loads - finalLoad)
export const totalBuilt = (s: State) => zones.reduce((sum, z) => sum + built(s, z), 0)
export const totalVoyages = (s: State) => zones.reduce((sum, z) => sum + voyages(s.harbor.docks[z].loads), 0)
export const homeIcon = { forest: 'lodge', mine: 'forge', meadow: 'bakery', river: 'wharf', snow: 'dome' }
export const homeName = { forest: 'Lodge', mine: 'Foundry', meadow: 'Bakery', river: 'Docks', snow: 'Observatory' }
export const colorways = [
  { name: 'Original', loads: 0, color: 0 },
  { name: 'Juniper', loads: 1, color: 0x427357 },
  { name: 'Terra cotta', loads: 4, color: 0xb54b2b },
  { name: 'Lagoon', loads: 8, color: 0x218687 },
  { name: 'Sunflower', loads: 14, color: 0xe6962d },
  { name: 'Heather', loads: 21, color: 0x854d7e },
  { name: 'Midnight', loads: 26, color: 0x254375 },
  { name: 'Blossom', loads: 30, color: 0xd97971 },
  { name: 'Pearl', loads: 40, color: 0xe4ddbe },
]
export const homeBonus = (loads: number) =>
  Math.min(finalLoad, loads) * 2 + Math.floor(12 * Math.log2(1 + voyages(loads) / 5))

const destinations: Building[] = [
  ['Saltwind Isles', 'The islanders need supplies before the next tide.', 'sail', 'crate', 'lantern'],
  ['Far Lantern', 'Take fresh lenses to the last light on the coast.', 'lens', 'winch', 'oil'],
  ['Pearl Market', 'A merchant has offered us first pick of the new wares.', 'compass', 'feast', 'bell'],
  ['The Red Cliffs', 'Carry the new equipment up to the cliffside mines.', 'anchor', 'wagon', 'wire'],
  ['Starfall Bay', 'The other keepers sent word. They’ve seen our light.', 'beacon', 'sail', 'feast'],
  ['Honeysong', 'The harvest fair opens tonight on the southern shore.', 'pie', 'crate', 'lantern'],
  ['Glass Harbor', 'Their glassworkers need a hand rebuilding the docks.', 'glass', 'rope', 'gear'],
  ['Winter Passage', 'Break through the pack ice to reach the northern fleet.', 'orrery', 'sail', 'oil'],
  ['Twin Rivers', 'Two towns share this stretch of water. Bring enough for both.', 'wagon', 'feast', 'bell'],
  ['Amber Shoals', 'Sound the shallows on the old treasure route.', 'compass', 'winch', 'crate'],
]

// Approximate units per minute in an equipped valley. A mixed load is split
// across materials, with quantities rounded for a readable work order.
const perMinute: Costs = {
  board: 195,
  glue: 48,
  brick: 135,
  ingot: 50,
  gear: 19,
  flour: 160,
  cloth: 64,
  crate: 24,
  pie: 20,
  anchor: 10,
  wagon: 5.7,
  rope: 32,
  meal: 57,
  oil: 30,
  sail: 4.7,
  feast: 4.8,
  bell: 19,
  wire: 58,
  glass: 92,
  lantern: 22,
  lens: 15,
  compass: 6.9,
  winch: 3.2,
  beacon: 0.8,
  orrery: 2.9,
  ice: 1900,
}
const loadTime = [1.6, 3.8, 6.1, 8.4, 10.8, 13.2, 15.8, 18.3, 21, 24]
const local: Record<Zone, Item[]> = {
  forest: ['crate', 'board', 'glue', 'wagon'],
  mine: ['anchor', 'brick', 'gear', 'ingot'],
  meadow: ['pie', 'flour', 'cloth', 'sail'],
  river: ['oil', 'rope', 'meal', 'feast'],
  snow: ['bell', 'wire', 'glass', 'lens'],
}
const traveling: Item[] = ['rope', 'ingot', 'flour', 'wire', 'board', 'pie', 'anchor', 'crate', 'bell', 'oil']
function rounded(n: number) {
  const step = n >= 800 ? 25 : n >= 200 ? 10 : n >= 80 ? 5 : 1
  return Math.max(1, Math.round(n / step) * step)
}
function supplies(z: Zone, loads: number, bill: Building, route: Project) {
  const cargo = bill.slice(2) as Item[]
  const offset = zones.indexOf(z)
  if (route.voyage || route.load > 0) {
    // Retain a district specialty. Rotate imports for each additional shipment.
    const extra = local[z][(loads + offset) % 4]
    if (!cargo.includes(extra)) cargo[0] = extra
    const alternatives = traveling.filter((id) => !cargo.includes(id))
    const slot = 1 + (loads % (cargo.length - 1))
    cargo[slot] = alternatives[(loads * 3 + offset) % alternatives.length]
  }
  const time = route.voyage
    ? 19 + ((route.voyage * 11 + offset) % 9) + Math.log2(route.voyage)
    : loadTime[route.stage]
  const cost: Costs = {}
  for (const [i, id] of cargo.entries()) {
    const weight = i === 0 ? 0.42 : 0.58 / (cargo.length - 1)
    cost[id] = rounded(perMinute[id]! * time * weight)
  }
  return cost
}

export function requirement(z: Zone, loads: number) {
  const offset = zones.indexOf(z)
  const n = stage(loads)
  const count = voyages(loads)
  const voyage = n === thresholds.length ? count + 1 : 0
  const previous = n === 0 ? 0 : thresholds[n - 1]
  const total = voyage ? 1 : thresholds[n] - previous
  const load = voyage ? 0 : loads - previous
  const duration = voyage ? 17 + Math.min(10, Math.floor(Math.log2(voyage))) : loadTime[n]
  // Local field work is earned independently on every active district.
  // Non-random alternatives and guaranteed drops keep every goal reachable.
  const types: Work[] = ['gather', 'variety', 'rare', 'gather', 'gilded', 'variety', 'gather', 'rare']
  const work = loads === 0 ? 'gather' : types[(loads + offset * 3) % types.length]
  const variant = (Math.floor(loads / 2) + offset) % 4
  const rate = work === 'variety' ? 5 : work === 'rare' ? 5 : work === 'gilded' ? 0.55 : 65
  const target = rounded(rate * duration)
  const fee = voyage ? 0 : rounded(55 * duration)
  return { stage: n, load, total, voyage, work, target, variant, fee }
}
export function project(s: State, z: Zone = s.harbor.focus): Order & { project: Project } {
  const entry = s.harbor.docks[z]
  const req = requirement(z, entry.loads)
  const part = { ...req, done: entry.work }
  const index = zones.indexOf(z)
  const cargo = part.voyage
    ? destinations[(part.voyage - 1 + index * 3) % destinations.length]
    : works[z][part.stage]
  return {
    zone: z,
    title: cargo[0],
    story: cargo[1],
    client: orders[firstStep(z)].client,
    cost: supplies(z, entry.loads, cargo, part),
    project: part,
    coins: part.voyage ? 1500 + Math.min(part.voyage * 75, 5000) : 0,
    xp: part.voyage ? 1000 : 200 + part.stage * 80,
  }
}
export function fieldName(z: Zone, job: Project) {
  if (job.work === 'variety') return locales[z].sources[job.variant]
  if (job.work === 'rare') return ['Amber', 'Ruby', 'Honey', 'Pearl', 'Moon opal'][zones.indexOf(z)]
  if (job.work === 'gilded') return 'Gilded sources'
  return 'Harvest'
}
/** A friend's real rare items count toward a local shipment. Wins also
 * earn harvest points, but never claim that a particular node was cleared. */
export function recordFriendWork(s: State, z: Zone, stars: number) {
  if (s.step !== orders.length) return
  const dock = s.harbor.docks[z],
    req = requirement(z, dock.loads)
  const amount = req.work === 'gather' ? stars * 12 : req.work === 'rare' ? stars : 0
  dock.work = Math.min(req.target, dock.work + amount)
}
export function recordWork(
  s: State,
  z: Zone,
  bonus: boolean,
  precise: boolean,
  broken: boolean,
  variant: number,
  shiny: boolean,
  rare: number,
) {
  if (s.step !== orders.length) return
  const dock = s.harbor.docks[z],
    req = requirement(z, dock.loads)
  if (dock.work >= req.target) return
  let amount = 0
  if (req.work === 'gather') amount = bonus ? 12 : precise ? 5 : 1
  else if (req.work === 'variety') amount = Number(broken && !bonus && variant === req.variant)
  else if (req.work === 'rare') amount = rare
  else if (req.work === 'gilded') amount = Number(broken && shiny && !bonus)
  dock.work = Math.min(req.target, dock.work + amount)
}
