/** End-to-end play on the release build. Reads only the visible clues, focusable
 * controls and saved state. No access to the game object or changes to time. */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'
import { invited, zones, outings } from '../src/sim/index.ts'

const touch = process.argv.includes('--touch')
const { page, go, reload, verify, imageCheck, read, shot, fail, close, click } = await play({
  touch,
  size: touch ? { width: 375, height: 667 } : { width: 1252, height: 765 },
  prefix: 'outings-' + (touch ? 'phone' : 'keys'),
  url: process.env.GAME_URL,
})
const profile = run('active', 317).final
const spots = page.locator('.spot')
const press = (k) => page.keyboard.press(k)
const wait = (f) => page.waitForFunction(f)
const point = async (n) => {
  const b = await spots.nth(n).boundingBox()
  if (!b) return
  const x = b.x + b.width * 0.5,
    y = b.y + b.height * 0.5
  if (touch) await page.touchscreen.tap(x, y)
  else await page.mouse.click(x, y)
}
const choose = (n, mouse = false) => (touch || mouse ? point(n) : press('Digit' + (n + 1)))
const pause = (ms) => page.waitForTimeout(ms)
const field = () => wait(() => document.querySelector('#outing').hidden && !document.querySelector('.veil'))
const waitForGame = async (z) => {
  await page.waitForSelector('#outing[data-region="' + z + '"]:visible')
  await imageCheck()
}
try {
  const data = {
    game: 'Ambervale',
    timestamp: Date.now(),
    state: profile,
    preferences: { motion: true, quality: 'low' },
  }
  await page.addInitScript(
    ([k, save]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(save))
    },
    [key, data],
  )
  await go()
  assert(!(await page.evaluate(() => window.game)))
  for (const [idx, z] of zones.entries()) {
    if ((await page.getAttribute('body', 'data-place')) !== z) {
      await press('Digit' + (idx + 1))
      await page.waitForFunction((z) => document.body.dataset.place === z, z)
      await field()
    }
    await pause(321)
    await press('KeyV')
    await page.locator('#invite').waitFor()
    if (idx === 0) {
      await shot('invite')
      await pause(553)
      await press('KeyV')
      await waitForGame(z)
      await press('Escape')
      await field()
      assert(invited((await read()).state, z), 'Dismissal spent a charge')
      await click('bag')
      await click('award')
      await click('companion:' + z)
      await shot('friend')
    }
    await click('play-friend')
    await waitForGame(z)
    const result = page.locator('.outing-won')
    if (z === 'forest') {
      let took = false
      for (let j = 0; j < 175; j++) {
        if (await result.isVisible()) break
        const n = await page.evaluate(() => [...document.querySelectorAll('.spot')].findIndex((x) => !x.hidden))
        if (n >= 0) {
          if (touch) await choose(n)
          else {
            const b = await spots.nth(n).boundingBox()
            if (b) await page.mouse.move(b.x + b.width * 0.51, b.y + b.height * 0.55)
          }
          if (!took) {
            await shot(z)
            took = true
          }
        }
        await pause(80)
      }
    } else if (z === 'mine') {
      for (let total = 2; total <= 4; total++) {
        // Observe frames in the page. A screenshot or a busy host can take
        // longer than the dark interval between two consecutive flashes.
        await wait(() => /Watch/.test(document.querySelector('.outing-rule').textContent))
        const listen = page.evaluate(
          () =>
            new Promise((resolve, reject) => {
              const route = []
              let previous
              const frame = () => {
                const rule = document.querySelector('.outing-rule')
                if (!rule || !document.querySelector('.outing-won').hidden)
                  return reject(new Error('Missed preview'))
                if (/Repeat/.test(rule.textContent)) return resolve(route)
                const stone = document.querySelector('.spot.glow')
                if (stone && stone !== previous) route.push(Number(stone.dataset.target))
                previous = stone
                requestAnimationFrame(frame)
              }
              frame()
            }),
        )
        if (total === 2) {
          await page.locator('.spot.glow').first().waitFor()
          await shot(z)
        }
        const match = await listen
        assert.equal(match.length, total)
        for (const n of match) {
          await choose(n)
          await wait(() => !document.querySelector('.spot.glow') || !document.querySelector('.outing-won').hidden)
          await pause(176)
        }
      }
    } else if (z === 'meadow') {
      await pause(876)
      await shot(z)
      const route = []
      for (let i = 0; i < 16; i++) {
        const flower = page.locator('.spot.glow')
        await flower.waitFor()
        const n = Number(await flower.getAttribute('data-target'))
        route.push(n)
        if (touch) await point(n)
        else {
          const b = await flower.boundingBox()
          await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.5, { steps: 4 })
          if (i % 8 === 0) await page.mouse.down()
          if (i % 8 === 7) await page.mouse.up()
        }
        await page.waitForFunction(
          (n) => !document.querySelector('[data-target="' + n + '"]').classList.contains('glow'),
          n,
        )
      }
      assert.equal(new Set(route.slice(0, 8)).size, 8)
    } else if (z === 'river') {
      for (let i = 0; i < 6; i++) {
        // Check the short bite on animation frames. A locator's backoff
        // would otherwise consume most of the player's reaction window.
        await wait(() => document.querySelector('.spot.bite'))
        if (touch) await page.touchscreen.tap(188, 336)
        else await press('Space')
        if (i === 2) await shot(z)
        await wait(() => !document.querySelector('.spot.bite') || !document.querySelector('.outing-won').hidden)
      }
    } else {
      await pause(932)
      const labels = await spots.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label').split(' ')[0]))
      assert.equal(new Set(labels).size, 4)
      await shot(z)
      await wait(() => /Match/.test(document.querySelector('.outing-rule').textContent))
      for (const value of new Set(labels)) {
        for (const [i, name] of labels.entries())
          if (value === name) {
            await choose(i, true)
            await pause(193)
          }
      }
    }
    await result.waitFor()
    const saved = (await read()).state
    const history = saved.bonds[z]
    assert.equal(history.rounds, 1)
    assert.equal(history.best, outings[z].goal)
    assert.equal(history.stars, 3)
    assert.equal(history.charge, 0)
    await shot(z + '-prize')
    console.log(z, JSON.stringify(history))
    await press('Escape')
    await field()
    if (z === 'meadow' || z === 'snow') {
      await reload()
      assert.deepEqual((await read()).state.bonds, saved.bonds)
    }
  }
  verify()
  console.log('All five outings passed on the shipping page, ' + (touch ? 'touch' : 'keyboard and mouse'))
} catch (err) {
  await fail(err)
} finally {
  await close()
}
