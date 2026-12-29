/** Exercise the release controls at the first plot, partial builds, the 50th
 * upgrade, and a voyage. Fixtures are snapshots of actual simulated runs. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { play } from './browser.mjs'
import { sail } from './harbor-balance.ts'
import {
  totalBuilt,
  totalVoyages,
  project,
  readyToGild,
  zones,
  finalLoad,
  createGame,
  planCraft,
} from '../src/sim/index.ts'
const touch = process.argv.includes('--touch')
const { page, go, click, read, verify, imageCheck, shot, reload, fail, close } = await play({
  touch,
  size: touch ? { width: 375, height: 667 } : { width: 1402, height: 876 },
  prefix: 'port-' + (touch ? 'phone' : 'desk'),
  url: process.env.GAME_URL,
})
const press = (k) => page.keyboard.press(k)
const pause = (ms) => page.waitForTimeout(ms)
const field = () =>
  page.waitForFunction(
    () =>
      !document.querySelector('.veil') &&
      document.querySelector('#port').hidden &&
      document.querySelector('#panel').hidden,
  )
const port = async (name) => {
  const button = page.locator('[data-port="' + name + '"]')
  await (touch ? button.tap() : button.click())
}
const island = async () => {
  await page.waitForSelector('#port:visible')
  await imageCheck()
  await pause(547)
}
const snap = {}
const take = (name, s) => (snap[name] = structuredClone(s))
const run = sail('active', 117, 'rotate', 16, (s, phase) => {
  const z = s.harbor.focus,
    d = s.harbor.docks[z]
  if (phase === 'gathered' && z === 'forest' && !d.loads) take('first', s)
  if (phase === 'crafted') {
    if (z === 'meadow' && d.loads === 2) take('middle', s)
    if (z === 'snow' && d.loads === finalLoad - 1) take('final', s)
    if (z === 'forest' && d.loads === finalLoad) take('voyage', s)
  }
  if (phase === 'shipped' && !snap.gild && readyToGild(s, z)) take('gild', s)
  // The next load can look complete if both sides are rounded to 10.7k.
  if (phase === 'shipped' && z === 'forest' && d.loads === 6) {
    const sim = createGame(s, () => 0.5)
    assert(sim.focus('mine') && sim.travel('mine'))
    const bag = sim.s.bag
    const goal = bag.stone + planCraft(project(sim.s).cost, bag).needs.stone
    for (let n = 0; n < 3000 && Math.floor(bag.stone / 100) < Math.floor(goal / 100); n++) {
      sim.hit().drops.forEach(sim.collect)
    }
    assert(bag.stone >= 10000 && bag.stone < goal && Math.floor(bag.stone / 100) === Math.floor(goal / 100))
    take('stone', sim.s)
  }
})
take('fleet', run.s)
const load = async (name) => {
  const state = snap[name]
  assert(state)
  await click('config')
  const file = {
    game: 'Ambervale',
    timestamp: Date.now(),
    state,
    preferences: { quality: touch ? 'low' : 'auto' },
  }
  await page
    .locator('#import')
    .setInputFiles({ name: 'route.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) })
  await click('accept')
  await page.waitForFunction(
    (t) => JSON.parse(localStorage.getItem('ambervale/save/v1')).state.stats.hits === t,
    state.stats.hits,
  )
  await field()
}
const order = async () => {
  await click('orders')
  await page.waitForSelector('.districts')
}
const inPort = async (label) => {
  await pause(296)
  await shot(label)
}
try {
  await go()
  assert(!(await page.evaluate(() => window.game)))
  await press('KeyP')
  assert(!(await page.locator('#port').isVisible()))
  await load('first')
  await order()
  await click('order:0')
  await click('order:1')
  await click('pin')
  await click('close')
  await reload()
  assert.equal((await read()).preferences.tracked, 1)
  await click('task')
  await page.waitForSelector('.requests')
  await click('order:main')
  await click('pin')
  await click('close')
  assert.equal((await read()).preferences.tracked, -1)
  await order()
  await click('harbor')
  await island()
  await shot('empty')
  await port('visit:forest')
  await inPort('clearing')
  await port('order')
  await page.waitForSelector('.districts')
  await click('prepare')
  await pause(518)
  await shot('blueprint')
  await click('ship')
  await island()
  const first = (await read()).state
  assert.equal(totalBuilt(first), 1)
  assert.equal(first.harbor.docks.forest.loads, 1)
  await shot('timber-lodge')
  await port('paint')
  await port('color:4')
  assert.equal((await read()).state.harbor.docks.forest.color, 0)
  await port('color:1')
  assert.equal((await read()).state.harbor.docks.forest.color, 1)
  await inPort('painted')
  await port('overview')
  await port('visit:snow')
  await port('order')
  assert.equal((await read()).state.harbor.focus, 'snow')
  await click('close')
  await reload()
  assert.equal((await read()).state.harbor.docks.forest.color, 1)
  await click('map')
  await click('harbor')
  await island()
  await port('exit')
  await field()
  await load('stone')
  const foundry = snap.stone
  const remaining = planCraft(project(foundry).cost, foundry.bag).needs.stone
  assert.equal(await page.locator('#task .need strong').innerText(), remaining + ' more')
  await shot('last-stones')
  await click('task')
  await click('gather:mine')
  await field()
  await page.waitForFunction(
    () =>
      document.querySelector('#task .need span')?.innerText !== 'Stone' &&
      document.querySelector('#sticky').getAttribute('aria-pressed') === 'false',
  )
  await page.waitForFunction(
    (n) => JSON.parse(localStorage.getItem('ambervale/save/v1')).state.bag.stone >= n,
    foundry.bag.stone + remaining,
  )
  await load('middle')
  await order()
  await click('ship')
  await page.waitForSelector('.districts')
  const step = (await read()).state
  assert.equal(step.harbor.docks.meadow.loads, 3)
  assert.equal(project(step).project.load, 1)
  assert.equal(totalBuilt(step), totalBuilt(snap.middle))
  await click('close')
  await load('gild')
  await click('tools')
  const name = snap.gild.harbor.focus
  await click('tool:' + name)
  await inPort('gilding')
  await click('gild:' + name)
  assert.equal((await read()).state.gilding[name], snap.gild.gilding[name] + 1)
  await click('close')
  await load('final')
  await order()
  await inPort('last-project')
  await click('ship')
  await island()
  assert.equal(totalBuilt((await read()).state), 50)
  await inPort('complete')
  await press('Escape')
  await pause(910)
  await shot('island')
  const [png] = await Promise.all([page.waitForEvent('download'), port('photo')])
  const content = fs.readFileSync(await png.path())
  assert.equal(content.toString('hex', 0, 8), '89504e470d0a1a0a')
  assert(content.length > 16000)
  if (touch) {
    await page.setViewportSize({ width: 667, height: 375 })
    await pause(681)
    await shot('landscape')
  }
  for (const z of zones) {
    await port('visit:' + z)
    await pause(831)
    await shot('visit-' + z)
    await port('overview')
  }
  await press('ArrowRight')
  await press('Equal')
  if (!touch) {
    await page.mouse.move(719, 437)
    await page.mouse.down()
    await page.mouse.move(281, 375, { steps: 10 })
    await page.mouse.up()
    await page.mouse.wheel(0, -95)
  } else {
    const cdp = await page.context().newCDPSession(page)
    const send = (type, points) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
    await send('touchStart', [
      [223, 188],
      [369, 181],
    ])
    await send('touchMove', [
      [208, 180],
      [389, 183],
    ])
    await send('touchMove', [
      [184, 152],
      [444, 214],
    ])
    await send('touchEnd', [])
  }
  await inPort('camera')
  await port('reset')
  await port('exit')
  if (touch) await page.setViewportSize({ width: 375, height: 667 })
  await load('voyage')
  await order()
  await inPort('voyages')
  await click('ship')
  assert.equal(totalVoyages((await read()).state), 1)
  await click('close')
  await load('fleet')
  await press('KeyP')
  await island()
  await port('visit:meadow')
  await port('paint')
  await port('color:8')
  await inPort('pearl')
  await press('Escape')
  await press('Escape')
  await press('Escape')
  await field()
  await reload()
  const game = (await read()).state
  assert.equal(game.harbor.docks.meadow.color, 8)
  assert.equal(totalVoyages(game), 80)
  assert.equal(totalBuilt(game), 50)
  assert.deepEqual(game.bag, snap.fleet.bag)
  await imageCheck()
  verify()
  console.log(
    'Passed',
    touch ? 'touch' : 'desktop',
    '· campaign, port, first and last buildings, gilding, voyages, repaint, camera and reload',
  )
} catch (err) {
  await fail(err)
} finally {
  await close()
}
