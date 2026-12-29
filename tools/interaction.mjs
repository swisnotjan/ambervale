/**
 * Targeted tests on the QA build. Small fixtures are used for boundaries and late-game cases.
 * End-to-end playthroughs start from an empty inventory in campaign.mjs.
 */
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

const { page, go, reload, click, read, shot, imageCheck, verify, close, fail } = await play({
  debug: true,
  prefix: 'actions',
})
const press = (key) => page.keyboard.press(key)
const wait = (f) => page.waitForFunction(f)
const untilReady = () => wait(() => window.game.playing && window.game.world.ready && window.game.cooldown <= 0)
const input = (p) => page.mouse.click(p.x, p.y)
const stats = () => page.evaluate(() => window.game.sim.s.stats)
const spot = () => page.evaluate(() => window.game.world.target)
const travel = async (z) => {
  await press('Digit' + (['forest', 'mine', 'meadow', 'river', 'snow'].indexOf(z) + 1))
  await page.waitForFunction((zone) => window.game.sim.s.zone === zone && !window.game.busy, z)
}
const contextRestore = async () => {
  const supported = await page.evaluate(() => {
    const gl = window.game.world.gl.getContext()
    const ext = gl.getExtension('WEBGL_lose_context')
    if (!ext) return false
    window.restore = () => ext.restoreContext()
    ext.loseContext()
    return true
  })
  if (!supported) return
  await wait(() => window.game.pauseFrame)
  await page.waitForTimeout(260)
  await page.evaluate(() => window.restore())
  await wait(() => !window.game.pauseFrame)
  await page.waitForTimeout(420)
  const before = await stats()
  await input(await spot())
  await wait(() => window.game.world.loot.all.length)
  assert.equal((await stats()).hits, before.hits + 1)
  await shot('gpu-recovery')
}
try {
  await go()
  await page.evaluate(() => {
    window.game.plantDue = 1e4
  })
  await input(await spot())
  await wait(() => window.game.world.loot.all.some((x) => x.life > x.duration + 0.16 && x.grab < 0))
  const drop = await page.evaluate(() => {
    const d = window.game.world.loot.all[0]
    return { p: d.screen, n: d.drop.count, h: d.mesh.position.y }
  })
  assert.ok(drop.h < 0.65)
  assert.equal(await page.evaluate(() => window.game.sim.s.bag.wood), 0)
  const before = await page.evaluate(() => window.game.world.time)
  await page.mouse.move(drop.p.x, drop.p.y)
  await wait(() => window.game.sim.s.bag.wood > 0)
  assert.equal(await page.evaluate(() => window.game.sim.s.bag.wood), drop.n)
  assert.ok(
    (await page.evaluate(() => window.game.world.time)) - before < 1.1,
    'mouse pickup was slower than magnet',
  )
  await press('KeyE')
  await wait(() => !window.game.world.loot.all.length)
  await input(await spot())
  await page.mouse.move(8, 350)
  const t = await page.evaluate(() => window.game.world.time)
  await wait(() => !window.game.world.loot.all.length)
  assert.ok((await page.evaluate(() => window.game.world.time)) - t > 1.8)
  console.log('Ground, hover, auto-collection passed')
  await page.evaluate(() => {
    window.game.plantDue = 0.05
  })
  await wait(() => window.game.world.plant && window.game.world.planted > 0.4)
  const node = await page.evaluate(() => window.game.sim.s.nodes.forest)
  await input(await page.evaluate(() => window.game.world.crop))
  await press('KeyE')
  await wait(() => window.game.sim.s.bag.berry === 1)
  assert.equal((await stats()).specials, 1)
  assert.deepEqual(await page.evaluate(() => window.game.sim.s.nodes.forest), node)
  await page.evaluate(() => {
    window.game.plantDue = 0.05
  })
  await wait(() => window.game.world.plant)
  await page.evaluate(() => {
    window.game.plantSeconds = 0.14
  })
  await wait(() => !window.game.world.plant)
  await press('KeyF')
  assert.equal((await stats()).specials, 1)
  for (let n = 1; n <= 3; n++) {
    await untilReady()
    await page.evaluate(() => {
      window.game.aimAfter = 1
    })
    await press('Space')
    if (await page.evaluate(() => !window.game.mark)) {
      await untilReady()
      await press('Space')
    }
    await wait(() => window.game.mark)
    if (n === 2) await press('KeyQ')
    else await input(await page.evaluate(() => window.game.mark))
    assert.equal((await stats()).precise, n)
    if (n === 3) assert.equal(await page.locator('.cache-burst').count(), 1)
    await press('KeyE')
  }
  await wait(() => !window.game.world.loot.all.length)
  console.log('Bonus expiry, spark click, Q and third bonus passed')
  await untilReady()
  await page.mouse.move(...Object.values(await spot()))
  await page.mouse.down()
  await wait(() => window.game.sim.s.stats.hits >= 13)
  await page.mouse.up()
  const afterRelease = await stats()
  await page.waitForTimeout(660)
  assert.equal((await stats()).hits, afterRelease.hits)
  await press('KeyE')
  await wait(() => !window.game.world.loot.all.length)
  await click('task')
  await click('deliver')
  await page.evaluate(() => {
    window.game.sim.collect({ id: 'wood', count: 400 })
    window.game.refresh()
  })
  await click('prepare')
  await click('deliver')
  await click('order:0')
  await click('order:2')
  await click('pin')
  await press('Escape')
  const side = (await read()).state.contracts[2]
  await reload()
  assert.equal(await page.locator('.objective').textContent(), side.title)
  await press('KeyJ')
  assert.equal(await page.locator('.sender h3').textContent(), side.title)
  await page.evaluate(() => {
    const g = window.game
    for (const [id, count] of Object.entries(g.book.job.cost)) g.sim.collect({ id, count })
    g.refresh()
    g.book.render()
  })
  await click('deliver')
  const offer = await page.evaluate(() => window.game.book.job)
  assert.notEqual(offer.title, side.title)
  assert.equal((await read()).state.deliveries, 1)
  assert.equal((await read()).preferences.tracked, -1)
  await press('Escape')
  await press('KeyK')
  await click('skill:tempo')
  await press('Escape')
  assert.equal((await read()).state.perks.tempo, 1)
  await click('map')
  await click('dest:snow')
  await click('story')
  assert.equal(await page.locator('#panel-title').textContent(), 'Orders')
  await press('Escape')
  console.log('Right panel, planning, skills, locked route and repeat orders passed')
  await page.evaluate(() => {
    const g = window.game
    g.sim.s.step = 30
    g.book.pinned = 2
    g.refresh()
    g.persist()
  })
  await press('KeyJ')
  assert.equal(await page.evaluate(() => window.game.book.order), 2)
  await press('Escape')
  const states = []
  for (const z of ['mine', 'meadow', 'river', 'snow', 'forest']) {
    await travel(z)
    await page.waitForFunction((z) => window.game.audio.soundscape?.zone === z, z)
    await untilReady()
    await page.waitForFunction(() => window.game.petDelay < window.game.elapsed)
    await page.mouse.move(7, 300)
    const visitor = await page.evaluate(() => window.game.world.animal)
    await input(visitor)
    await page.waitForFunction((z) => window.game.sim.s.friends[z], z)
    const current = (await stats()).hits
    await input(await spot())
    assert.equal((await stats()).hits, current + 1)
    await page.evaluate(() => {
      window.game.plantDue = 0.01
    })
    await wait(() => window.game.world.plant)
    await press('KeyF')
    await press('KeyE')
    await wait(() => !window.game.world.loot.all.length)
    const result = await page.evaluate(async () => {
      const g = window.game
      const samples = [...g.audio.samples]
      const failed = []
      for (const [k, v] of samples) if (!(await v)) failed.push(k)
      return { location: g.sim.s.zone, failed, loaded: samples.length, mem: g.world.gl.info.memory }
    })
    assert.deepEqual(result.failed, [])
    states.push(result)
  }
  console.log('Sound bank and all biomes', states)
  await press('KeyB')
  await click('award')
  assert.equal(await page.locator('.friends .slot.met').count(), 5)
  await imageCheck()
  await shot('album')
  await press('Escape')
  await click('map')
  for (const z of ['mine', 'meadow', 'river', 'snow', 'forest']) {
    await click('dest:' + z)
    await click('view:' + z)
    await wait(() => !!window.game.finishView)
    await page.waitForTimeout(425)
    await page.locator('#leave-view').click()
    await wait(() => window.game.book.page === 'map' && !window.game.busy)
  }
  await press('Escape')
  await page.evaluate(async () => {
    const s = window.game.audio
    const names = [1, 2, 3, 4, 5].map((i) => 'music-' + i)
    for (const v of names) {
      const samples = await s.load(v)
      if (!samples || samples.duration < 30) throw Error('Missing track ' + v)
      s.samples.delete(v)
    }
  })
  await click('config')
  for (const mode of ['high', 'low', 'auto', 'low']) {
    await click('quality:' + mode)
    await page.waitForTimeout(160)
  }
  await click('close')
  await contextRestore()
  await press('KeyE')
  await click('config')
  await click('confirm')
  await click('reset')
  await wait(() => window.game?.sim?.s.step === 0)
  await page.waitForSelector('#place')
  assert.equal((await read()).preferences.tracked, -1)
  await imageCheck()
  verify()
  console.log('All music, hot quality changes, clean reset and browser checks passed')
} catch (e) {
  await fail(e)
} finally {
  await close()
}
