/** On a small screen, earn the very first decorations and test both switches and persistence. */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run, randomSeed } from './balance.ts'
import { canPay, createGame } from '../src/sim/index.ts'

let s
run('hold', 121, (state) => {
  if (state.step === 2) s = structuredClone(state)
})
const sim = createGame(s, randomSeed(98))
function swing() {
  const result = sim.hit()
  for (const d of result.drops) sim.collect(d)
}
for (let i = 0; i < 5; i++) {
  const cost = sim.s.contracts[0].cost
  while (!canPay(cost, sim.s.bag)) swing()
  if (i < 4) assert.ok(sim.complete(0))
}
while (sim.s.nodes.forest.hp !== sim.s.nodes.forest.max) swing()
assert.equal(sim.s.deliveries, 4)
const { page, go, reload, click, read, verify, imageCheck, shot, fail, close } = await play({
  debug: true,
  touch: true,
  size: { width: 375, height: 667 },
  prefix: 'festival-phone',
})
const current = () => page.evaluate(() => window.game.world.festival.visible)
try {
  const data = { game: 'Ambervale', timestamp: Date.now(), state: sim.s, preferences: {} }
  await page.addInitScript(
    ([k, save]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(save))
    },
    [key, data],
  )
  await go()
  assert.equal(await current(), false)
  await click('orders')
  await click('order:0')
  await page.getByText('Amber Grove · 4 / 5 requests').waitFor()
  await click('deliver')
  await page.getByText('Copper Grotto · 5 / 10 requests').waitFor()
  assert.equal(await current(), true)
  await click('toggle:garlands')
  assert.equal(await current(), false)
  await click('close')
  await reload()
  assert.equal((await read()).state.deliveries, 5)
  assert.equal(await current(), false)
  await click('config')
  await click('toggle:garlands')
  await click('close')
  assert.equal(await current(), true)
  await click('map')
  await page.locator('.map-items .festive').waitFor()
  await imageCheck()
  await shot('map')
  await click('close')
  await page.waitForFunction(() => window.game.world.ready && window.game.playing)
  const { x, y } = await page.evaluate(() => window.game.world.target)
  await page.touchscreen.tap(x, y)
  await page.waitForFunction(() => window.game.world.light.hero.uniforms.wear.value > 0)
  const hp = await page.evaluate(() => window.game.sim.s.nodes.forest.hp)
  await reload()
  const restored = await page.evaluate(() => {
    const g = window.game
    return {
      wear: g.world.light.hero.uniforms.wear.value,
      hp: g.sim.s.nodes.forest.hp,
      max: g.sim.s.nodes.forest.max,
    }
  })
  assert.equal(restored.hp, hp)
  assert.equal(restored.wear, 1 - hp / restored.max)
  assert.equal(await current(), true)
  await page.waitForFunction(() => window.game.world.models.size > 1)
  await shot('reload')
  verify()
  console.log('Touch: 5th request, map, both switches, wear, preloaded next model and reload passed')
} catch (e) {
  await fail(e)
} finally {
  await close()
}
