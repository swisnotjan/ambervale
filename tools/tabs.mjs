/**
 * Hold a stale window open while the active one progresses. Neither a normal
 * storage event nor a missed event (e.g. suspended tab) may cause a rollback.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

for (const events of [true, false]) {
  const game = await play({ prefix: events ? 'tabs' : 'tabs-suspended' })
  const { ctx, page, go, reload, click, read, verify, fail, close } = game
  try {
    if (!events)
      await page.addInitScript(() => window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true))
    await go()
    await click('config')
    await click('close')
    const first = await read()
    assert.equal(first.state.stats.hits, 0)
    const active = await ctx.newPage()
    const issues = []
    active.on('pageerror', (err) => issues.push(err.message))
    await active.goto(page.url())
    await active.waitForSelector('#place')
    await active.waitForSelector('#boot', { state: 'detached' })
    await active.bringToFront()
    await active.keyboard.down('Space')
    await active.waitForFunction(() => Number(document.getElementById('num-wood')?.textContent) >= 9)
    await active.keyboard.up('Space')
    await active.keyboard.press('KeyE')
    await active.locator('#task').click()
    await active.locator('[data-do="deliver"]').click()
    await active.keyboard.press('Escape')
    await active.close()
    await page.bringToFront()
    assert.deepEqual(issues, [])
    const newer = await read()
    assert.equal(newer.state.step, 1)
    if (events) await page.locator('#top-right .config.manual').waitFor()
    await page.keyboard.press('Space')
    await page.waitForFunction(() => Number(document.getElementById('num-wood')?.textContent) > 0)
    await click('config')
    await page.getByText('Только вручную', { exact: true }).waitFor()
    assert.deepEqual(await read(), newer)
    const event = page.waitForEvent('download')
    await click('export')
    const save = JSON.parse(fs.readFileSync(await (await event).path(), 'utf8'))
    assert.equal(save.state.step, 0)
    assert.equal(save.state.stats.hits, 1)
    assert.ok(save.state.bag.wood >= 1)
    await click('close')
    await reload()
    assert.deepEqual((await read()).state, newer.state)
    assert.equal(await page.locator('#top-right .config.manual').count(), 0)
    verify()
    console.log('Older tab can download its own snapshot and cannot erase the new one. Storage events:', events)
  } catch (error) {
    await fail(error)
  } finally {
    await close()
  }
}
