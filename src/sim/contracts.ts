import { type Costs, type Order, type Zone } from './contract.ts'
import { launchNames } from './legacy.ts'
import { firstStep, orders } from './catalog.ts'

type Request = Order & { from: number }
function request(
  zone: Zone,
  title: string,
  story: string,
  cost: Costs,
  coins: number,
  from = firstStep(zone),
): Request {
  return {
    zone,
    title,
    story,
    cost,
    coins,
    xp: Math.round(coins * 0.65),
    client: orders[firstStep(zone)].client,
    from,
  }
}

// Each board slot has a different purpose: local materials, workshop output and unusual finds.
// Offers never time out. They change independently and only after a successful delivery.
const requests = [
  [
    request('forest', 'Winter stores', 'I’m filling the woodshed while the logs are dry.', { wood: 38 }, 22),
    request(
      'forest',
      'Resin torches',
      'We’ll light the path all the way to the beehives.',
      { wood: 25, resin: 5 },
      26,
    ),
    request('mine', 'Dry boots', 'A little gravel will keep the mud off our boots.', { stone: 78 }, 38),
    request(
      'mine',
      'Dented mugs',
      'Our copper mugs came back from the last trip a little worse for wear.',
      { ore: 24 },
      55,
    ),
    request(
      'meadow',
      'For the finches',
      'If we fill the feeders now, the birds will stay through winter.',
      { wheat: 105, wood: 24 },
      68,
    ),
    request('meadow', 'Flax braids', 'The dolls at the fair need long braids of blue flax.', { flax: 36 }, 80),
    request('river', 'Supper for all', 'The pot’s on the fire. Just waiting on today’s catch.', { fish: 160 }, 88),
    request(
      'river',
      'Under cover',
      'Reeds for the boathouse roof, oak to hold them down.',
      { reed: 45, flax: 12 },
      110,
    ),
    request('snow', 'Windows of ice', 'We’ll cut clear windows for the snow huts.', { ice: 200 }, 98),
    request(
      'snow',
      'Mountain coins',
      'I’d like to stamp the outline of the ridge on silver coins for my friends.',
      { silver: 65 },
      150,
    ),
  ],
  [
    request('forest', 'Birdhouses', 'Little round windows for our first spring visitors.', { board: 5 }, 37),
    request(
      'forest',
      'Scrapwood table',
      'A small table made from offcuts will fit by the stove.',
      { board: 3, glue: 3 },
      42,
      2,
    ),
    request('mine', 'Stone bench', 'I’ve had enough of sitting on crates.', { brick: 6 }, 54, 5),
    request(
      'mine',
      'Cuckoo clock',
      'Let’s give the cuckoo a proper clock to call out lunchtime.',
      { gear: 3, board: 4 },
      118,
      8,
    ),
    request(
      'meadow',
      'The early shift',
      'If we mill the grain tonight the baker can sleep in.',
      { flour: 12 },
      73,
      11,
    ),
    request('meadow', 'Linen bags', 'Long handles make the walk home from market easier.', { cloth: 7 }, 100, 12),
    request('river', 'Mooring lines', 'An apple barge is coming in. Help me tie it up.', { rope: 6 }, 135, 17),
    request('river', 'Lunch break', 'The fishing crew earned a warm lunch today.', { meal: 12 }, 147, 18),
    request(
      'snow',
      'Lights in the window',
      'A lamp in every window will guide travelers home.',
      { lantern: 6 },
      198,
      25,
    ),
    request(
      'snow',
      'By the stars',
      'The children want to learn how to find north after dark.',
      { compass: 3 },
      225,
      27,
    ),
  ],
  [
    request(
      'forest',
      'Berry jam',
      'I found Gran’s recipe. All we need now are fresh raspberries.',
      { berry: 2 },
      75,
    ),
    request(
      'forest',
      'Drops of sunlight',
      'Amber in the handles will make our tools easier to spot in the grass.',
      { amber: 2 },
      60,
    ),
    request(
      'mine',
      'Living light',
      'I wonder if glowcaps will take root between the stones.',
      { mushroom: 3 },
      110,
    ),
    request('mine', 'Red signal', 'A few rubies will turn the signal lamps red at the bend.', { ruby: 3 }, 90),
    request(
      'meadow',
      'Good luck',
      'I’m pressing clovers to slip into letters to old friends.',
      { clover: 3 },
      125,
    ),
    request(
      'meadow',
      'A taste of summer',
      'A spoon of honey in your tea brings summer back to the mountains.',
      { honey: 4 },
      98,
    ),
    request(
      'river',
      'Painted oars',
      'We can dye the oars pink with a handful of lotus petals.',
      { lotus: 4 },
      160,
    ),
    request('river', 'River necklace', 'I’ll string the pearls from smallest to largest.', { pearl: 5 }, 115),
    request('snow', 'Winter garden', 'Up here, frostblooms under glass can last until spring.', { frost: 4 }, 185),
    request('snow', 'Pocket auroras', 'An opal for everyone spending winter on the ridge.', { opal: 6 }, 140),
  ],
]

// On relighting the beacon the residents start supplying the trading fleet.
// Old promises keep their exact price until delivered. Only the next offer in
// the same slot changes, so a saved or pinned request never moves out of reach.
const harborJobs: Request[][] = [
  [
    request(
      'forest',
      'Dock piles',
      'Oak holds up well under water. We’ll sink the piles at low tide.',
      { wood: 2200, stone: 760 },
      470,
      30,
    ),
    request(
      'forest',
      'Caulking',
      'The shipwrights are out of pitch. I can make some from fresh resin.',
      { resin: 245, wood: 850 },
      490,
      30,
    ),
    request(
      'mine',
      'Sea wall',
      'Another storm like that and the lower street will be under water.',
      { stone: 2650, ore: 95 },
      530,
      30,
    ),
    request(
      'mine',
      'Casting day',
      'The bell founders want the red ore from the back of the mine.',
      { ore: 270, silver: 62 },
      650,
      30,
    ),
    request(
      'meadow',
      'Seed grain',
      'Count out enough seed for three farms across the bay.',
      { wheat: 2350, flax: 115 },
      480,
      30,
    ),
    request(
      'meadow',
      'Sail loft',
      'We’ll weave the flax here. The reeds will keep it dry on the way over.',
      { flax: 260, reed: 81 },
      620,
      30,
    ),
    request(
      'river',
      'Fish market',
      'The market opens before sunrise. Pack the catch in ice.',
      { fish: 1950, ice: 780 },
      510,
      30,
    ),
    request(
      'river',
      'Fish traps',
      'Every boat in the fleet needs a set of wicker traps.',
      { reed: 238, wood: 720 },
      570,
      30,
    ),
    request(
      'snow',
      'Cold store',
      'Line the cellar with ice and seal the door with resin.',
      { ice: 2250, resin: 86 },
      535,
      30,
    ),
    request(
      'snow',
      'Mirror makers',
      'We need bright silver for the new signal mirrors.',
      { silver: 265, stone: 730 },
      630,
      30,
    ),
  ],
  [
    request(
      'forest',
      'Supply run',
      'Load the carts with crates for the coast road.',
      { wagon: 4, crate: 9 },
      675,
      30,
    ),
    request(
      'forest',
      'Hull repairs',
      'The whole fleet came home with split boards.',
      { board: 135, glue: 34, gear: 8 },
      715,
      30,
    ),
    request(
      'mine',
      'Safe moorings',
      'The new boats need anchors before they can leave the yard.',
      { anchor: 8, rope: 18 },
      830,
      30,
    ),
    request(
      'mine',
      'Drydock',
      'With good winches we can haul a ship clear of the water.',
      { winch: 3, brick: 54 },
      905,
      30,
    ),
    request(
      'meadow',
      'Launch feast',
      'The ship is ready. Tomorrow we’ll set tables along the quay.',
      { feast: 5, pie: 9 },
      960,
      30,
    ),
    request(
      'meadow',
      'Storm canvas',
      'Save the thickest cloth for the reefing lines.',
      { sail: 5, cloth: 24 },
      760,
      30,
    ),
    request(
      'river',
      'Night watch',
      'Oil, spare lamps and hot food for the harbor patrol.',
      { oil: 14, lantern: 11, meal: 17 },
      875,
      30,
    ),
    request(
      'river',
      'Chart room',
      'Give every navigator a compass and a pair of good lenses.',
      { compass: 5, lens: 9 },
      810,
      30,
    ),
    request(
      'snow',
      'Star school',
      'I’m teaching the apprentices to find their way by the stars.',
      { orrery: 2, glass: 40 },
      885,
      30,
    ),
    request('snow', 'Fog signals', 'Hang a bell on every buoy in the strait.', { bell: 13, wire: 32 }, 825, 30),
  ],
  [
    request(
      'forest',
      'Red pennants',
      'Raspberries make the finest dye for the signal flags.',
      { berry: 16, cloth: 20 },
      815,
      30,
    ),
    request(
      'forest',
      'Lucky charms',
      'An amber charm for each sailor making their first crossing.',
      { amber: 23, board: 31 },
      550,
      30,
    ),
    request(
      'mine',
      'Glow garden',
      'I’m planting a little glowcap garden under the wharf.',
      { mushroom: 18, stone: 950 },
      890,
      30,
    ),
    request(
      'mine',
      'Red glass',
      'The harbor lights need a deep red filter on the port side.',
      { ruby: 21, glass: 32 },
      610,
      30,
    ),
    request(
      'meadow',
      'Green ribbons',
      'A sprig of clover in every ribbon for the regatta.',
      { clover: 15, flax: 145 },
      810,
      30,
    ),
    request(
      'meadow',
      'Honey cakes',
      'The children on the islands have never tried our wheat cakes.',
      { honey: 26, flour: 74 },
      665,
      30,
    ),
    request(
      'river',
      'Lotus parade',
      'The first boat through the harbor gets a crown of lotus blooms.',
      { lotus: 16, reed: 124 },
      880,
      30,
    ),
    request(
      'river',
      'Pearl divers',
      'We’ll set a pearl in the handle of every diving knife.',
      { pearl: 24, ingot: 25 },
      680,
      30,
    ),
    request('snow', 'Blue wreaths', 'Frostblooms keep their color even at sea.', { frost: 15, rope: 11 }, 915, 30),
    request(
      'snow',
      'Polar lights',
      'Set moon opals around the observatory windows to catch the dawn.',
      { opal: 25, wire: 28 },
      735,
      30,
    ),
  ],
]
for (const [slot, pool] of requests.entries()) pool.push(...harborJobs[slot])

// Save IDs stay fixed when the displayed names change. Append new requests at
// the end of their pool so that both the initial aliases and v2 IDs still match.
for (const [slot, pool] of requests.entries()) {
  for (const [index, order] of pool.entries()) order.key = 'request-' + slot + '-' + index
}

function issue({ from: _from, ...order }: Request): Order {
  return { ...order, cost: { ...order.cost } }
}

export function offers(step: number, random: () => number) {
  function next(slot: number, previous?: string): Order {
    const board = step === orders.length ? harborJobs[slot] : requests[slot]
    const pool = board.filter((r) => r.from <= step && r.title !== previous)
    return issue(pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))])
  }

  return {
    next,
    restore(saved: unknown): Order[] {
      if (step < 2) return []
      return requests.map((pool, slot) => {
        // Only accept a known offer available at this stage. All values and strings
        // come from our catalog, even when the save was imported from a file.
        const value = Array.isArray(saved) ? saved[slot] : undefined
        const match = pool.find(
          (r, i) =>
            r.from <= step &&
            (r.key === value?.key ||
              (typeof value?.title === 'string' &&
                (r.title === value.title || launchNames[slot]?.[i] === value.title))),
        )
        return match ? issue(match) : next(slot)
      })
    },
  }
}
