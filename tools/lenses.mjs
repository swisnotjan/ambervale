/**
 * Run against Ambervale.html or GAME_URL using player-facing controls.
 * The two saves are snapshots taken from the production economy.
 */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { sail } from './harbor-balance.ts'
import { glass, lenses, zones, createGame } from '../src/sim/index.ts'
import sharp from 'sharp'

const touch = process.argv.includes('--touch')
const dims = touch ? [375, 667] : [1280, 800]
const prefix = 'lights-' + (touch ? 'phone' : 'desk')
const { page, go, click, read, verify, imageCheck, shot, reload, fail, close } = await play({
  size: { width: dims[0], height: dims[1] },
  touch,
  prefix,
  url: process.env.GAME_URL,
})
const wait = (ms) => page.waitForTimeout(ms)
const field = () =>
  page.waitForFunction(
    () =>
      document.querySelector('#port').hidden &&
      !document.querySelector('.veil') &&
      document.querySelector('#panel').hidden,
  )
const press = (key) => page.keyboard.press(key)
const port = async (id) => {
  const b = page.locator('[data-port="' + id + '"]')
  await (touch ? b.tap() : b.click())
}
const resize = async ([width, height]) => {
  await page.setViewportSize({ width, height })
  await wait(367)
}
const lensesPanel = async () => {
  await page.waitForSelector('.lens-maker')
  await imageCheck()
  await wait(309)
  const issue = await page.evaluate(() => {
    const labels = [
      ...document.querySelectorAll(
        '#port button, .lens-price, .lens-action strong, .lens-action span, .lens-bill, .lens-maker',
      ),
    ]
    const bounds = labels.filter((e) => e.offsetWidth).map((e) => [e, e.getBoundingClientRect()])
    for (const [el, b] of bounds) {
      if (b.left < -0.5 || b.right > innerWidth + 0.5 || b.top < -0.5 || b.bottom > innerHeight + 0.5)
        return ['clipped', el.outerHTML.slice(0, 130)]
    }
    const items = bounds.filter(([e]) => e.matches('.lens-price')).map(([_, b]) => b)
    if (items.some((box, i) => i > 0 && box.left < items[i - 1].right - 1)) return ['prices overlap']
    const bars = document.querySelector('.lens-maker').getBoundingClientRect()
    for (const [el, b] of bounds) {
      if (el.closest('.lens-maker') && (b.left < bars.left - 0.5 || b.right > bars.right + 0.5))
        return ['overflow', el.outerHTML.slice(0, 120)]
    }
    return []
  })
  assert.deepEqual(issue, [])
}
const open = async () => {
  await press('KeyP')
  await page.waitForSelector('#port:visible')
  await wait(772)
}
const data = (s) => ({
  game: 'Ambervale',
  timestamp: Date.now(),
  state: s,
  preferences: { motion: false, quality: 'low' },
})
async function importGame(save) {
  await click('config')
  await page.locator('#import').setInputFiles({
    name: 'lights.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(data(save))),
  })
  await click('accept')
  await field()
}
async function coins() {
  const item = page.locator('.stock .art')
  await wait(525)
  const image = await item.screenshot({ scale: 'css' })
  const result = await sharp(image).removeAlpha().stats()
  assert(
    result.channels[0].max > 200 && result.channels[0].stdev > 33,
    'Coin disappeared after leaving the island',
  )
  const cnt = await page.locator('#num-coin').innerText()
  assert(cnt.length > 0)
}
try {
  let early
  const late = sail('friends', 117, 'rotate', 15, (s, phase) => {
    if (phase === 'shipped' && !early) early = structuredClone(s)
  }).s
  assert(early)
  await page.addInitScript(
    ([k, save]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(save))
    },
    [key, data(early)],
  )
  await go()
  assert(!(await page.evaluate(() => window.game)))
  await open()
  await port('lights')
  await port('preview:lanterns')
  await lensesPanel()
  assert.equal(
    await page
      .locator('.lens-goal')
      .textContent()
      .then((s) => s.trim()),
    '1 / 50 builds',
  )
  assert.equal(await page.locator('[data-port^="buy:"]').count(), 0)
  await shot('early')
  await port('overview')
  await port('exit')
  await field()
  const original = (await read()).state
  assert.equal(original.harbor.lens, 'day')
  assert.deepEqual(original.bag, early.bag)

  await importGame(late)
  const balance = createGame(late)
  await open()
  if (touch) await port('lights')
  else {
    const size = page.viewportSize()
    await page.mouse.click(size.width * 0.472, size.height * 0.36)
    await page.waitForSelector('.lens-maker', { timeout: 2400 })
  }
  await lensesPanel()
  for (const id of lenses.slice(1)) {
    await port('preview:' + id)
    await lensesPanel()
    const before = (await read()).state
    assert.deepEqual(before.bag, balance.s.bag, 'Preview spent materials')
    assert.equal(before.coins, balance.s.coins)
    assert.equal(before.harbor.lens, balance.s.harbor.lens)
    if (id === 'lanterns') {
      for (const size of touch ? [[320, 568], [568, 320], [667, 375], dims] : [[1024, 654], [1600, 900], dims]) {
        await resize(size)
        await lensesPanel()
        await shot('prices-' + size[0])
      }
    }
    assert(balance.fitLens(id, true))
    await port('buy:' + id)
    const after = (await read()).state
    assert.deepEqual(after.bag, balance.s.bag)
    assert.deepEqual(after.harbor, balance.s.harbor)
    assert.equal(after.coins, balance.s.coins)
    assert.equal(await page.locator('.lens-equipped').count(), 1)
    await shot('equipped-' + id)
  }
  await press('Escape')
  await port('exit')
  await field()
  await coins()
  await reload()
  assert.deepEqual((await read()).state.harbor, balance.s.harbor)
  for (const [n, z] of zones.entries()) {
    await press('Digit' + (n + 1))
    await page.waitForFunction(
      (zone) => document.body.dataset.place === zone && !document.querySelector('.veil'),
      z,
    )
    await wait(350)
    await imageCheck()
    await shot(z)
  }
  await open()
  await press('KeyL')
  await press('Digit1')
  await port('use:day')
  assert(balance.fitLens('day'))
  await port('preview:aurora')
  await port('exit')
  await field()
  await coins()
  await reload()
  const end = (await read()).state
  assert.equal(end.harbor.lens, 'day', 'An uncommitted preview persisted')
  assert.deepEqual(end.harbor, balance.s.harbor)
  assert.deepEqual(end.bag, balance.s.bag)
  assert.equal(end.coins, balance.s.coins)
  verify()
  console.log(
    'Checked',
    lenses.length,
    'lenses on',
    touch ? 'touch' : 'desktop',
    '· gates, preview, purchases, five fields, rotation, free return and reload',
  )
} catch (err) {
  await fail(err)
} finally {
  await close()
}
