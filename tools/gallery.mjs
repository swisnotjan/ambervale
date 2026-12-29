/**
 * Save unretouched screenshots of the release build. All later checkpoints come
 * from a reproducible campaign with normal resource costs and unlocks.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { createGame, locales } from '../src/sim/index.ts'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'
import { sail } from './harbor-balance.ts'

const states = []
run('hold', 121, (s) => (states[s.step] = structuredClone(s)))
const width = 1536,
  height = 896
const folder = 'docs/images'
fs.mkdirSync(folder, { recursive: true })
const { page, go, reload, verify, click, imageCheck, fail, close } = await play({
  size: { width, height },
  prefix: 'gallery',
})
const wait = (t) => page.waitForTimeout(t)
async function snap(name) {
  await imageCheck()
  await sharp(await page.screenshot())
    .webp({ quality: 93, effort: 5 })
    .toFile(folder + '/' + name + '.webp')
  console.log(name)
}
async function location(zone, step) {
  const sim = createGame(states[step])
  assert.ok(sim.travel(zone))
  const save = { game: 'Ambervale', timestamp: Date.now(), state: sim.s, preferences: { quality: 'auto' } }
  await page.evaluate((s) => sessionStorage.setItem('testSave', JSON.stringify(s)), save)
  await reload()
  assert.ok((await page.locator('#place').textContent()).includes(locales[zone].name))
  await wait(395)
}
try {
  await page.addInitScript((k) => {
    const raw = sessionStorage.getItem('testSave')
    if (raw) {
      localStorage.setItem(k, raw)
      sessionStorage.removeItem('testSave')
    }
  }, key)
  await go()
  await page.mouse.move(8, 503)
  await wait(680)
  await snap('forest')
  for (const [zone, step, y, taps] of [
    ['mine', 4, 0.53, 3],
    ['meadow', 10, 0.51, 0],
    ['river', 16, 0.53, 0],
    ['snow', 22, 0.47, 2],
  ]) {
    await location(zone, step)
    await page.mouse.move(width * 0.5, height * y)
    for (let i = 0; i < taps; i++) {
      await page.mouse.click(width * 0.5, height * y)
      await wait(155)
    }
    await wait(taps ? 550 : 330)
    await snap(zone)
    await page.mouse.move(9, 503)
  }
  for (const [zone, step, name, code] of [
    ['forest', 13, 'orders', 'KeyJ'],
    ['meadow', 16, 'bag', 'KeyB'],
    ['river', 20, 'craft', 'KeyC'],
    ['river', 22, 'map', 'KeyM'],
  ]) {
    await location(zone, step)
    await page.keyboard.press(code)
    await page.locator('#panel').waitFor()
    await wait(620)
    await snap(name)
  }
  const captain = createGame(sail('active', 117, 'rotate', 1).s)
  for (const [z, color] of [
    ['forest', 0],
    ['mine', 3],
    ['meadow', 4],
    ['river', 5],
    ['snow', 2],
  ]) {
    assert(captain.repaint(z, color))
  }
  states[30] = captain.s
  await location('forest', 30)
  await click('bag')
  await click('cabinet')
  await wait(424)
  await snap('curios')
  await click('close')
  await page.keyboard.press('KeyP')
  await page.waitForSelector('#port:visible')
  await wait(1425)
  await snap('amberport')
  await page.locator('[data-port="visit:meadow"]').click()
  await wait(1090)
  await page.locator('[data-port="paint"]').click()
  await wait(462)
  await snap('bakery')
  verify()
} catch (error) {
  await fail(error)
} finally {
  await close()
}
