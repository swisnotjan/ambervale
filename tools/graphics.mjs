/** Exercise the WebGL renderer through real field, lens and harbor controls.
 * The starting state comes from the same harvest rules as the shipped game.
 * Run after build:qa. No user browser data is read. */
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { play, key } from './browser.mjs'
import { sail } from './harbor-balance.ts'
import { zones, lenses, createGame, invited } from '../src/sim/index.ts'

const mode = process.argv.includes('--high') ? 'high' : 'low'
const rounds = Number(process.env.SOAK_ROUNDS) || 6
const { page, go, read, ctx, click, verify, imageCheck, reload, fail, close, shot } = await play({
  debug: true,
  prefix: 'cycles-' + mode,
  size: { width: 1280, height: 800 },
})
const keypress = (code) => page.keyboard.press(code)
const frame = async (count = 3) =>
  page.evaluate(async (n) => {
    for (let i = 0; i < n; i++) await new Promise((ok) => requestAnimationFrame(ok))
  }, count)
const receipts = []
const graphicsWarnings = []
page.on('console', (m) => {
  if (m.type() === 'warning' && /INVALID_OPERATION|INVALID_VALUE|OUT_OF_MEMORY|INVALID_ENUM/.test(m.text())) {
    graphicsWarnings.push(m.text().slice(0, 170))
  }
})
async function sample(label) {
  await frame(4)
  const snap = await page.evaluate(() => {
    const g = game
    const info = g.world.gl.info
    return {
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs.length,
      nodes: document.querySelectorAll('*').length,
      models: g.world.models.size,
      parked: g.world.terrainCache.byteLength,
      budget: g.world.terrainCache.budget,
      drawCalls: info.render.calls,
      zone: g.sim.s.zone,
      port: g.port.active,
      stage: g.sim.s.step,
      lens: g.sim.s.harbor.lens,
      visible: g.world.canvas.width > 0 && !!g.world.canvas.offsetWidth,
      error: g.world.gl.getContext().getError(),
    }
  })
  assert.equal(snap.error, 0)
  assert(snap.parked >= 0 && snap.parked <= snap.budget)
  assert.equal(snap.stage, 30)
  assert.equal(snap.visible, true)
  assert.equal(snap.lens, 'lanterns')
  receipts.push({ label, ...snap })
  return snap
}
async function memory(dev) {
  await dev.send('HeapProfiler.collectGarbage')
  const count = await dev.send('Memory.getDOMCounters')
  const heap = await dev.send('Runtime.getHeapUsage')
  return {
    heap: Math.round(heap.usedSize / 104857.6) / 10,
    arrays: Math.round(heap.backingStorageSize / 104857.6) / 10,
    ...count,
  }
}
async function travel(i) {
  await keypress('Digit' + (i + 1))
  await page.waitForFunction(
    (z) => game.sim.s.zone === z && !game.busy && !document.querySelector('.veil'),
    zones[i],
  )
}
async function enter() {
  await keypress('KeyP')
  await page.waitForFunction(() => game.port.active && !game.busy && !document.querySelector('.veil'))
}
async function exit() {
  await keypress('KeyP')
  await page.waitForFunction(() => !game.port.active && !game.busy)
}
async function contextRoundTrip(name) {
  const available = await page.evaluate(() => {
    const canvas = game.world.canvas
    const e = game.world.gl.getContext().getExtension('WEBGL_lose_context')
    if (!e) return false
    canvas.addEventListener('webglcontextlost', () => setTimeout(() => e.restoreContext(), 300), { once: true })
    window.didRecover = false
    canvas.addEventListener(
      'webglcontextrestored',
      () => {
        window.didRecover = true
      },
      { once: true },
    )
    e.loseContext()
    return true
  })
  if (!available) {
    console.log('No lose_context extension')
    return
  }
  await page.waitForFunction(() => window.didRecover && !game.pauseFrame)
  await frame(18)
  await shot(name + '-after')
  const v = await sample(name)
  assert.equal(v.parked, 0, 'Detached meshes survived a context release')
  assert(v.geometries > 7 && v.textures >= 3 && v.drawCalls > 0)
  const picture = await page.screenshot()
  const rgb = await sharp(picture)
    .extract({ left: 145, top: 125, width: 975, height: 526 })
    .removeAlpha()
    .toBuffer()
  const colors = await sharp(rgb).stats()
  assert(
    colors.channels.every((c) => c.stdev > 11 && c.max > 135),
    'Missing scenery after context loss',
  )
  console.log(name, 'context restored', v.geometries, v.textures, v.programs)
}
try {
  const late = sail('friends', 117, 'rotate', 15).s
  const sim = createGame(late)
  for (const id of lenses.slice(1)) assert(sim.fitLens(id, true))
  const baseline = sim.s
  assert(sim.travel('forest'))
  sim.greet()
  for (let n = 0; !invited(baseline) && n < 400; n++) sim.hit().drops.forEach(sim.collect)
  assert(invited(baseline))
  await page.addInitScript(
    ([k, save]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(save))
    },
    [
      key,
      { game: 'Ambervale', timestamp: Date.now(), state: baseline, preferences: { motion: false, quality: mode } },
    ],
  )
  await go()
  const dev = await ctx.newCDPSession(page)
  const snapshots = []
  for (let n = 0; n < rounds; n++) {
    const t = Date.now()
    const byRegion = []
    for (let i = 0; i < zones.length; i++) {
      await travel(i)
      await enter()
      await keypress('KeyL')
      for (let j = 0; j < lenses.length; j++) {
        await keypress('Digit' + (j + 1))
        await frame(2)
        assert.equal(await page.evaluate(() => game.port.look), lenses[j])
      }
      await keypress('Escape')
      await keypress('Digit' + (i + 1))
      await frame(2)
      await keypress('ArrowLeft')
      await keypress('Equal')
      const atPort = await sample('bay ' + i)
      assert(atPort.port)
      await exit()
      const v = await sample('back ' + i)
      assert(!v.port)
      byRegion.push([v.geometries, v.textures, v.programs])
      if (n === 0 && i === 1) await shot('mine')
    }
    await travel(0)
    await frame(18)
    const snap = await sample('end ' + n)
    const usage = await memory(dev)
    const record = {
      round: n + 1,
      time: Math.round((Date.now() - t) / 100) / 10,
      byRegion,
      parkedMiB: Math.round(snap.parked / 104857.6) / 10,
      ...usage,
      geo: snap.geometries,
      textures: snap.textures,
      programs: snap.programs,
    }
    snapshots.push(record)
    console.log(JSON.stringify(record))
    assert.deepEqual((await read()).state.bag, baseline.bag)
    if (n > 0) {
      const base = snapshots[0]
      assert(
        snap.geometries <= base.geo + 2 && snap.textures <= base.textures && snap.programs <= base.programs + 1,
        'WebGL resources kept after a full circuit',
      )
    }
  }
  await contextRoundTrip('grove')
  await keypress('KeyV')
  await click('play-friend')
  await page.waitForSelector('#outing:visible')
  await frame(40)
  await contextRoundTrip('invitation')
  await keypress('Escape')
  await page.waitForSelector('#outing', { state: 'hidden' })
  await frame(6)
  assert.deepEqual((await read()).state.bonds, baseline.bonds)
  await sample('after invitation')
  await enter()
  await keypress('KeyL')
  await keypress('Digit5')
  await frame(6)
  await sample('before bay context')
  await contextRoundTrip('bay')
  await exit()
  await sample('back on land')
  for (let i = 1; i <= zones.length; i++) {
    await travel(i % zones.length)
    await sample('after context, travel ' + i)
  }
  const start = (await read()).state
  await keypress('Space')
  await page.waitForFunction((n) => game.sim.s.stats.hits === n + 1, start.stats.hits)
  await page.waitForFunction(
    (k) => JSON.parse(localStorage.getItem(k)).state.stats.hits === game.sim.s.stats.hits,
    key,
  )
  await reload()
  assert.equal((await read()).state.stats.hits, baseline.stats.hits + 1)
  await sample('after')
  await imageCheck()
  await shot('return')
  assert.deepEqual((await read()).state.harbor.collection, baseline.harbor.collection)
  verify()
  assert.deepEqual(graphicsWarnings.slice(0, 3), [])
  console.log(
    'Passed',
    rounds * zones.length,
    'island visits and',
    rounds * lenses.length * zones.length,
    'previews with',
    mode,
    'graphics.',
  )
} catch (e) {
  console.error(JSON.stringify(receipts.slice(-3)))
  await fail(e)
} finally {
  await close()
}
