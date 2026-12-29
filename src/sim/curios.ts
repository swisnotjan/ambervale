import { zones, type State, type Zone } from './contract.ts'

/** One illustrated set per biome. Array indices are saved, so keep the order stable. */
export const curios = [
  { icon: 'relic-cap', name: 'Toadstool twins', detail: 'Mira carved the pair from one knot of wood.' },
  { icon: 'relic-acorn', name: 'Acorn locket', detail: 'A tiny tree is etched inside the cap.' },
  { icon: 'relic-ocarina', name: 'Clay whistle', detail: 'Sounds like the first bird awake in the grove.' },
  { icon: 'relic-round', name: 'Forester’s mark', detail: 'The oldest ring dates back to the first beacon.' },
  { icon: 'relic-carving', name: 'Amber tail', detail: 'The carving feels warm, even in a snowstorm.' },
  { icon: 'relic-geode', name: 'Violet geode', detail: 'The oldest miners insist it was hollow yesterday.' },
  { icon: 'relic-lamp', name: 'Blue lantern', detail: 'A cool flame, steady even underground.' },
  { icon: 'relic-beetle', name: 'Copper beetle', detail: 'Tap its wings and tiny wheels start turning.' },
  { icon: 'relic-fossil', name: 'Spiral fossil', detail: 'The valley was once the floor of a warm sea.' },
  { icon: 'relic-canary', name: 'Clockwork canary', detail: 'A turn of the key buys a bar of song.' },
  { icon: 'relic-poppy', name: 'Harvest poppies', detail: 'Pressed between the pages of a mill ledger.' },
  { icon: 'relic-wreath', name: 'Daisy crown', detail: 'Woven for the first dance after harvest.' },
  { icon: 'relic-pot', name: 'Pocket garden', detail: 'Someone carried this little pot all the way north.' },
  { icon: 'relic-bee', name: 'Honeybee pin', detail: 'A gift from the beekeeper to the miller.' },
  { icon: 'relic-mill', name: 'Wind-up mill', detail: 'Turn the sails to open a tiny flour drawer.' },
  { icon: 'relic-conch', name: 'Dawn shell', detail: 'Hold it to your ear for the sound of the harbor.' },
  { icon: 'relic-decoy', name: 'Painted duck', detail: 'Savva’s first decoy. Even the ducks liked it.' },
  { icon: 'relic-helm', name: 'Diving helmet', detail: 'There’s still a little sand in the seams.' },
  { icon: 'relic-vase', name: 'Wave vase', detail: 'A harbor potter painted the tide at dawn.' },
  { icon: 'relic-bottle', name: 'Bottled ship', detail: 'The little sails are stitched from scraps of linen.' },
  { icon: 'relic-snowman', name: 'Snow friend', detail: 'A bit of coal and an old scarf go a long way.' },
  { icon: 'relic-flake', name: 'Winter star', detail: 'A single snowflake cut from glacier glass.' },
  { icon: 'relic-bear', name: 'Opal bear', detail: 'The colors shift when the moon rises.' },
  { icon: 'relic-astrolabe', name: 'Star dial', detail: 'Veya used this to chart a path through the fog.' },
  { icon: 'relic-globe', name: 'Northern lights', detail: 'A whole winter night inside a glass ball.' },
]
export const starsAt = [1, 3, 7, 12, 20] as const
export const curioRank = (count: number) => starsAt.filter((n) => count >= n).length
export const localStart = (zone: Zone) => zones.indexOf(zone) * 5
export const setStars = (s: Pick<State, 'curios'>, z: Zone) => {
  const offset = localStart(z)
  let stars = 0
  for (let i = offset; i < offset + 5; i++) stars += curioRank(s.curios[i])
  return stars
}
export const gilded = (cleared: number) => cleared >= 11 && (cleared - 11) % 37 === 0

/** A gilded find never rolls an already complete item. First and every fifth
 * event prefer the least developed curio, bounding unlucky streaks across saves. */
export function findCurio(s: State, z: Zone, cleared: number, random: () => number) {
  const first = localStart(z)
  const sure = ((cleared - 11) / 37) % 5 === 0
  if (!sure && random() >= 0.35 + 0.03 * s.perks.seeker) return
  const counts = s.curios.slice(first, first + 5)
  const low = Math.min(...counts)
  if (low >= starsAt[starsAt.length - 1]) return
  const weights = counts.map((n, i) => (n >= 20 ? 0 : sure ? Number(n === low) : [1, 0.9, 0.72, 0.56, 0.4][i]))
  let pick = Math.min(0.9999999, random()) * weights.reduce((v, t) => t + v, 0)
  for (const [i, w] of weights.entries()) if ((pick -= w) < 0) return first + i
}
