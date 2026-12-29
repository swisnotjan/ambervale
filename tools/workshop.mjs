/** Regression for small screens. Travel to sub-recipes, assemble a batch and keep the footer actionable. */
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

const { page, go, click, read, shot, imageCheck, verify, close, fail } = await play({
  debug: true,
  touch: true,
  size: { width: 375, height: 667 },
  prefix: 'workshop',
})
const gap = (n) => page.waitForTimeout(n)
const observe = async (name) => {
  await gap(280)
  await imageCheck()
  await shot(name)
  const data = await page.evaluate(() => {
    const button = document.querySelector('#panel footer .action'),
      alert = document.querySelector('.notice')
    const r = button.getBoundingClientRect(),
      t = alert?.getBoundingClientRect()
    const hit = document.elementFromPoint(r.x + r.width * 0.5, r.y + r.height * 0.5)?.closest('[data-do]')
    return {
      visible: hit === button,
      notice: !!t,
      covered: t && t.top < r.bottom && t.bottom > r.top,
      room: t ? t.top >= 0 && t.bottom <= innerHeight : true,
    }
  })
  assert.ok(data.visible && !data.covered && data.room, JSON.stringify(data))
}
try {
  await go()
  await page.evaluate(() => {
    const g = window.game
    for (const [id, count] of Object.entries({ wood: 81, resin: 30 })) g.sim.collect({ id, count })
    g.refresh()
  })
  await click('task')
  await click('deliver')
  await observe('01')
  await click('material:board')
  await click('amount:need')
  assert.equal(await page.locator('.quantity b').textContent(), '4')
  await click('make')
  await gap(155)
  await shot('single')
  await click('return')
  assert.equal(await page.evaluate(() => window.game.book.page), 'orders')
  await click('deliver')
  await observe('02')
  await page.evaluate(() => {
    const g = window.game
    g.sim.collect({ id: 'wood', count: 140 })
    g.sim.s.coins += 100
    g.refresh()
  })
  await click('prepare')
  await observe('03')
  await click('deliver')
  await observe('04')
  assert.equal((await read()).state.step, 3)
  await click('down')
  await page.waitForFunction(() => document.querySelector('.scroll').scrollTop > 8)
  await gap(600)
  await shot('scrolled')
  await click('order:0')
  await click('order:1')
  await click('material:board')
  const count = await page.evaluate(() => window.game.book.job.cost.board)
  await click('amount:need')
  assert.equal(Number(await page.locator('.quantity b').textContent()), count)
  await click('return')
  assert.equal(await page.evaluate(() => window.game.book.order), 1)
  await click('close')
  await page.evaluate(() => {
    const g = window.game
    g.sim.s.step = 30
    g.sim.s.coins = 25000
    for (const key in g.sim.s.bag) g.sim.s.found[key] = g.sim.s.bag[key] = 2400
    g.refresh()
  })
  await click('tools')
  for (let i = 2; i <= 8; i++) {
    await click('upgrade:forest')
    await gap(183)
    if ([3, 4, 7, 8].includes(i)) await shot('rank' + i)
    const tier = i >= 7 ? '-3' : i >= 4 ? '-2' : ''
    const match = await page.evaluate(
      (tier) => document.querySelector('.swing img').src === window.amberAssets['art/axe' + tier + '.webp'],
      tier,
    )
    assert.ok(match)
  }
  await click('close')
  await click('bag')
  await click('filter:2')
  await click('select:beacon')
  await click('recipe:beacon')
  await click('return')
  assert.equal(await page.evaluate(() => window.game.book.selected), 'beacon')
  await gap(350)
  await shot('selected')
  await click('close')
  await click('bag')
  await click('award')
  await click('companion:mine')
  await imageCheck()
  await gap(360)
  await shot('album')
  await click('go:mine')
  await page.waitForFunction(() => window.game.sim.s.zone === 'mine' && !window.game.busy)
  await page.evaluate(() => {
    const g = window.game
    g.sim.s.step = 4
    g.sim.s.nodes.mine = { cleared: 1, hp: 11, max: 17, variant: 1 }
    g.sim.s.stats.hits = 121
    g.sim.s.stats.crits = 8
    g.sim.s.stats.precise = 3
    g.sim.s.bag.stone = 21
    g.sim.s.bag.ore = 1
    g.refresh()
    g.persist()
  })
  await page.setViewportSize({ width: 320, height: 568 })
  await page.reload()
  await page.waitForFunction(() => window.game?.world?.time > 0.5)
  await page.evaluate(() => document.fonts.ready)
  await gap(185)
  const bar = await page.locator('#spark-row').boundingBox()
  const dock = await page.locator('#dock').boundingBox()
  assert.ok(bar && bar.y + bar.height < dock.y)
  await shot('narrow-reload')
  await page.setViewportSize({ width: 667, height: 375 })
  await click('task')
  await gap(405)
  await shot('landscape')
  const top = await page.locator('.require').first().boundingBox()
  const footer = await page.locator('footer').boundingBox()
  assert.ok(top.y + top.height < footer.y)
  await click('close')
  await page.setViewportSize({ width: 375, height: 667 })
  await click('map')
  await click('region:meadow')
  assert.equal(await page.evaluate(() => window.game.book.cursorZone), 'meadow')
  await imageCheck()
  await shot('map')
  verify()
  console.log(
    'Compact quest footer, recipe quantities, mobile crafting, all axe ranks, bag and journal navigation passed',
  )
} catch (e) {
  await fail(e)
} finally {
  await close()
}
