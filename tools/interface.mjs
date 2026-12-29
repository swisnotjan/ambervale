/**
 * Repeat the v1 audit path on the shipping page, with a clean storage context
 * and ordinary pointer input. Save unretouched comparison shots with --docs.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { play } from './browser.mjs'
const files = [
  '01-arrival',
  '02-harvest',
  '03-bag',
  '04-tools',
  '05-craft',
  '06-skills',
  '07-orders',
  '08-ready',
  '09-followup',
  '10-map',
  '11-pocket',
  '12-pocket-craft',
  '13-settings',
  '14-help',
]
const folder = process.argv.includes('--docs') ? 'docs/audit' : 'qa/interface'
fs.mkdirSync(folder, { recursive: true })
const { page, go, click, read, verify, imageCheck, fail, close, reload } = await play({
  size: { width: 1402, height: 876 },
  prefix: 'review',
  url: process.env.GAME_URL,
})
const pause = (ms) => page.waitForTimeout(ms)
const field = () => page.waitForFunction(() => document.querySelector('#panel').hidden)
const saved = async () => await read()
const capture = async (i, ms = 313) => {
  await pause(ms)
  await imageCheck()
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  const labels = await page.evaluate(() =>
    [
      document.body.innerText,
      ...[...document.querySelectorAll('[aria-label],[data-tip]')].map((e) =>
        [e.getAttribute('aria-label'), e.dataset.tip].join(' '),
      ),
    ].join(' '),
  )
  assert(!/[а-яё]/i.test(labels), 'Untranslated text at ' + i)
  const name = files[i - 1]
  const bytes = await page.screenshot()
  await sharp(bytes)
    .webp({ quality: 91, effort: 4 })
    .toFile(folder + '/v2-' + name + '.webp')
  console.log(name)
}
const expectStock = async (id) => assert(await page.locator('[data-do="select:' + id + '"]').isVisible())
try {
  await go()
  assert(!(await page.evaluate(() => window.game)))
  await page.mouse.move(8, 411)
  await capture(1, 582)
  const dock = page.locator('#dock')
  assert.equal(await dock.locator('button').count(), 5)
  const before = await dock.boundingBox()
  assert(!(await page.locator('#sticky').isVisible()))
  await page.mouse.click(701, 471)
  await capture(2, 155)
  await click('bag')
  await capture(3)
  await expectStock('wood')
  const after = await dock.boundingBox()
  assert(Math.abs(before.x - after.x) < 1)
  await click('tools')
  await capture(4)
  await click('craft')
  await capture(5)
  await click('perks')
  await capture(6)
  await click('orders')
  await capture(7)
  const gather = page.locator('footer [data-do="go:forest"]')
  await gather.click()
  await field()
  await page.mouse.move(701, 471)
  await page.mouse.down()
  await page.waitForSelector('#task.ready', { timeout: 20000 })
  await page.mouse.up()
  await page.mouse.move(8, 404)
  await capture(8, 732)
  await click('task')
  await click('deliver')
  await capture(9, 574)
  assert.equal((await saved()).state.step, 1)
  await click('close')
  assert(await page.locator('#sticky').isVisible())
  await click('map')
  await capture(10)
  assert.equal(await page.locator('.map-art button').count(), 5)
  await click('close')
  await page.setViewportSize({ width: 375, height: 667 })
  await capture(11, 532)
  await click('craft')
  await capture(12)
  await click('close')
  await click('config')
  await capture(13)
  await click('guide')
  await capture(14)
  await click('close')
  await click('auto')
  assert.equal(await page.locator('#sticky').getAttribute('aria-pressed'), 'true')
  await click('auto')
  await click('task')
  await click('gather:forest')
  await field()
  await page.waitForSelector('#task.ready', { timeout: 36000 })
  assert.equal(await page.locator('#sticky').getAttribute('aria-pressed'), 'false')
  await click('task')
  await click('prepare')
  await click('deliver')
  await click('close')
  await reload()
  assert.equal((await saved()).state.step, 2)
  assert(!(await page.locator('#tutorial').textContent()))
  assert.equal(await page.locator('#sticky').getAttribute('aria-pressed'), 'false')
  verify()
  console.log('Checked 14 views, two orders, a return visit, and the shipping build')
} catch (err) {
  await fail(err)
} finally {
  await close()
}
