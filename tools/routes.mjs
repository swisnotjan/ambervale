/** Regression for the play arrow in Orders. A trip is a single explicit
 * commitment. It must not craft, pay, switch zones by itself or keep chopping. */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'
import { raw, zones, orders, planCraft } from '../src/sim/index.ts'
const samples = {}
run('hold', 91, (s) => {
  if ([4, 6].includes(s.step)) samples[s.step] = structuredClone(s)
})
const touch = process.argv.includes('--touch')
const { page, go, reload, click, read, verify, fail, close } = await play({
  touch,
  size: touch ? { width: 375, height: 667 } : { width: 1280, height: 800 },
  prefix: 'trip',
  url: process.env.GAME_URL,
})
const field = () =>
  page.waitForFunction(() => document.querySelector('#panel').hidden && !document.querySelector('.veil'))
const button = page.locator('#sticky')
const pressed = async () => (await button.getAttribute('aria-pressed')) === 'true'
const travelState = async (z) => await page.waitForFunction((z) => document.body.dataset.place === z, z)
const start = async (z) => {
  await click('task')
  await click('gather:' + z)
  await travelState(z)
  await field()
}
const bank = async () => {
  await click('config')
  const s = (await read()).state
  await click('close')
  return s
}
const load = async (step) => {
  const save = {
    game: 'Ambervale',
    timestamp: Date.now(),
    state: samples[step],
    preferences: { continuous: true, quality: 'low' },
  }
  await click('config')
  await page
    .locator('#import')
    .setInputFiles({ name: 'route.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(save)) })
  await click('accept')
  await field()
}
try {
  await go()
  assert(!(await page.evaluate(() => window.game)))
  await load(4)
  assert.equal((await read()).state.zone, 'forest')
  await start('mine')
  await page.waitForSelector('#sticky[aria-pressed="true"]')
  await page.waitForTimeout(665)
  await click('auto')
  assert(!(await pressed()))
  const part = await bank()
  assert.equal(part.step, 4)
  assert(part.stats.hits > samples[4].stats.hits)
  await reload()
  assert(!(await pressed()))
  await start('mine')
  await page.waitForSelector('#task.ready', { timeout: 61000 })
  assert(!(await pressed()))
  const s = await bank()
  assert.equal(s.zone, 'mine')
  assert.equal(s.step, 4)
  assert(s.bag.stone >= 60 && s.bag.ore >= 5)
  await page.waitForTimeout(1560)
  assert.equal((await bank()).stats.hits, s.stats.hits)
  await click('task')
  await click('deliver')
  await click('close')
  await load(6)
  const before = await read()
  const plan = planCraft(orders[6].cost, before.state.bag)
  const sources = zones.filter((z) => raw[z].some((id) => plan.needs[id]))
  assert(sources.length >= 2)
  await click('task')
  const name = await page.locator('footer .route').getAttribute('data-do')
  const [cmd, z] = name.split(':')
  assert.equal(cmd, 'gather')
  assert(sources.includes(z))
  await click(name)
  await travelState(z)
  await field()
  await page.waitForSelector('#sticky[aria-pressed="false"]', { timeout: 132000 })
  await page.waitForTimeout(3260)
  const end = await bank()
  assert.equal(end.step, 6)
  assert.equal(end.zone, z)
  assert.equal(end.stats.crafts, before.state.stats.crafts)
  const remaining = planCraft(orders[6].cost, end.bag).needs
  assert(!raw[z].some((id) => remaining[id]))
  assert(Object.keys(remaining).length)
  assert.equal(await page.locator('#task.ready').count(), 0)
  await click('task')
  await page.waitForSelector('footer [data-do^="gather:"]')
  assert.notEqual(await page.locator('footer .route').getAttribute('data-do'), name)
  assert.equal((await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key)).preferences.continuous, true)
  verify()
  console.log(
    touch ? 'Touch' : 'Desktop',
    'order trips passed · travel, interrupt, reload, finish, stop, multi-region handoff',
  )
} catch (err) {
  await fail(err)
} finally {
  await close()
}
