/**
 * Drive the production rules through all milestones. Then open the real game
 * and use the UI to confirm the final counts and launch a further voyage.
 */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { sail } from './harbor-balance.ts'
import { randomSeed } from './balance.ts'
import {
  createGame,
  items,
  zones,
  MAX_GILD,
  MAX_LEVEL,
  project,
  raw,
  hearts,
  curioRank,
  gildCost,
  canPay,
  planCraft,
  totalVoyages,
  totalBuilt,
  colorways,
} from '../src/sim/index.ts'

const rawTime = process.argv.includes('--full-colors') ? 15 : 5
const seed = 117
function earn() {
  const { s: progress } = sail('friends', seed, 'rotate', rawTime)
  const sim = createGame(progress, randomSeed(seed + 915))
  const { s } = sim
  // Top off the final goldwork, requests and the next ship by harvesting,
  // with regular chances to aim at a spark or pick an occasional plant.
  const start = s.stats.hits
  function gather(z) {
    if (s.zone !== z) {
      assert(sim.travel(z))
      s.stats.seconds += 5
    }
    const timedPlant = s.stats.hits % 113 === 0
    const action = sim.hit(timedPlant, !timedPlant && s.stats.hits % 8 === 5)
    action.drops.forEach(sim.collect)
    s.stats.seconds += timedPlant ? 0.85 : action.broken ? 0.44 : 0.235
    assert(s.stats.hits - start < 500000, 'Stalled while completing the collection')
  }
  function supply(cost) {
    const target = planCraft(cost, s.bag)
    for (const [id, n] of Object.entries(target.needs)) {
      const have = s.bag[id] + n
      while (s.bag[id] < have) gather(items[id].zone)
    }
    for (const b of target.batches) assert(sim.craft(b.id, b.batches))
    assert(canPay(cost, s.bag))
  }
  while (s.deliveries < 25) {
    const side = s.deliveries % 3
    supply(s.contracts[side].cost)
    assert(sim.complete(side))
  }
  for (const z of zones) {
    while (s.gilding[z] < MAX_GILD) {
      const cost = gildCost(s, z)
      assert(cost && s.harbor.docks[z].loads >= cost.loads)
      supply(cost.cost)
      while (s.coins < cost.coins) gather(z)
      assert(sim.gild(z))
    }
    if (rawTime >= 15) assert(sim.repaint(z, colorways.length - 1))
    assert.equal(hearts(s.bonds[z]), 5)
    assert.equal(s.gilding[z], MAX_GILD)
    for (const id of raw[z]) assert(s.found[id] > 0)
  }
  assert.equal(sim.level().level, MAX_LEVEL)
  assert.equal(s.points, 0)
  assert(s.curios.every((n) => curioRank(n) === 5))
  assert.equal(totalBuilt(s), 50)
  assert.equal(totalVoyages(s), rawTime * 5)
  assert.equal(Object.keys(items).filter((id) => s.found[id] > 0).length, 45)
  assert(sim.focus('snow'))
  const order = project(s)
  supply(order.cost)
  while (s.harbor.docks[order.zone].work < order.project.target) gather(order.zone)
  assert.deepEqual(createGame(s).s, s)
  console.log('Earned', s.stats.hits, 'total hits,', s.deliveries, 'requests,', totalVoyages(s), 'voyages')
  return s
}
const s = earn()
const { page, go, click, read, verify, imageCheck, shot, reload, fail, close } = await play({
  size: { width: 1296, height: 810 },
  prefix: 'collection-' + rawTime,
  url: process.env.GAME_URL,
})
try {
  const data = { game: 'Ambervale', timestamp: Date.now(), state: s, preferences: { quality: 'low' } }
  await page.addInitScript(
    ([k, save]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(save))
    },
    [key, data],
  )
  await go()
  assert(!(await page.evaluate(() => window.game)))
  await click('bag')
  await click('award')
  await page.waitForSelector('.trophy.done')
  const missing = await page.locator('.trophy:not(.done) h4').allTextContents()
  assert.deepEqual(missing, [])
  assert.equal(await page.locator('.trophy.done').count(), 22)
  await imageCheck()
  await page.waitForTimeout(358)
  await shot('awards')
  await page.locator('.trophy').last().scrollIntoViewIfNeeded()
  await shot('mastery')
  await click('close')
  await click('orders')
  await page.locator('[data-do="ship"]').waitFor()
  const reward = await page.locator('.reward').innerText()
  assert(reward.includes('+') && !reward.includes('XP'), 'Only spendable rewards at the level cap')
  await shot('fleet')
  await click('ship')
  await click('close')
  await reload()
  const saved = (await read()).state
  assert.equal(totalVoyages(saved), rawTime * 5 + 1)
  assert.equal(saved.coins, s.coins + project(s).coins)
  assert.notEqual(project(saved).title, project(s).title)
  assert.deepEqual(saved.gilding, s.gilding)
  assert.deepEqual(saved.bonds, s.bonds)
  assert.deepEqual(saved.curios, s.curios)
  for (const z of zones) assert.equal(saved.harbor.docks[z].color, s.harbor.docks[z].color)
  verify()
  console.log('Passed 22/22 milestones, 45 goods, mastery, all stars and hearts, next voyage and reload')
} catch (err) {
  await fail(err)
} finally {
  await close()
}
