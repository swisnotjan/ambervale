/** Measure actual field switches, including the travel fade. No timing
 * threshold is imposed on software GPUs. Run after building the QA edition. */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'
import { createGame, zones } from '../src/sim/index.ts'

const touch = process.argv.includes('--touch')
const sim = createGame(run('active', 117).final)
if (sim.s.zone !== 'meadow') assert(sim.travel('meadow'))
const route = touch ? '14143235252' : '1234512345141412345'
const { page, go, click, read, verify, imageCheck, fail, close } = await play({
  debug: true,
  touch,
  prefix: touch ? 'travel-mobile' : 'travel',
  size: touch ? { width: 390, height: 844 } : { width: 1600, height: 900 },
})

function median(a) {
  const values = a.slice().sort((x, y) => x - y)
  const k = Math.floor(values.length / 2)
  return Math.round((values[k] + values[values.length - 1 - k]) / 2)
}

try {
  await page.addInitScript(
    ([k, save]) => localStorage.setItem(k, JSON.stringify(save)),
    [key, { game: 'Ambervale', timestamp: Date.now(), state: sim.s, preferences: { motion: true } }],
  )
  await go()
  await page.evaluate(() => {
    const w = game.world,
      h = game.hud
    const seen = new WeakSet([w.surface.geometry])
    const load = w.load.bind(w),
      transition = h.transition.bind(h)
    h.transition = (...args) => {
      window.trip = { start: performance.now() }
      return transition(...args)
    }
    w.load = (...args) => {
      const start = performance.now()
      load(...args)
      const g = w.surface.geometry
      Object.assign(window.trip, {
        load: performance.now() - start,
        reuse: seen.has(g),
        indices: g.index.count,
        vertices: g.attributes.position.count,
        radius: g.boundingSphere.radius,
        parked: w.terrainCache?.byteLength ?? 0,
        budget: w.terrainCache?.budget ?? 0,
      })
      seen.add(g)
    }
  })
  const results = []
  const visited = new Set(['meadow'])
  const shapes = new Map()
  let previous,
    current = 'meadow'
  for (const digit of route) {
    const dest = zones[Number(digit) - 1]
    await page.waitForTimeout(540)
    if (touch) {
      await click('map')
      await click('dest:' + dest)
      await click('go:' + dest)
    } else await page.keyboard.press('Digit' + digit)
    const result = await (
      await page.waitForFunction((z) => {
        if (game.sim.s.zone !== z || game.busy || document.querySelector('.veil') || !window.trip?.vertices)
          return false
        return {
          ...window.trip,
          duration: performance.now() - window.trip.start,
          error: game.world.gl.getContext().getError(),
        }
      }, dest)
    ).jsonValue()
    assert.equal(result.error, 0)
    assert.equal(result.indices, result.vertices * 1.5)
    assert(result.parked <= result.budget)
    if (shapes.has(dest)) assert.deepEqual(shapes.get(dest), [result.vertices, result.radius])
    shapes.set(dest, [result.vertices, result.radius])
    if (dest === previous && result.budget >= 40 * 1024 * 1024)
      assert(result.reuse, 'An immediate return rebuilt the previous region')
    results.push({ ...result, dest, again: visited.has(dest) })
    visited.add(dest)
    previous = current
    current = dest
  }
  await imageCheck()
  assert.equal(visited.size, zones.length)
  assert.deepEqual((await read()).state.bag, sim.s.bag)
  const revisits = results.filter((r) => r.again)
  const peak = Math.max(...results.map((r) => r.parked))
  console.log(
    touch ? 'Touch' : 'Desktop',
    JSON.stringify({
      trips: results.length,
      revisits: revisits.length,
      reused: revisits.filter((r) => r.reuse).length,
      repeatMs: median(revisits.map((r) => r.duration)),
      repeatLoadMs: median(revisits.map((r) => r.load)),
      parkedMiB: Math.round(peak / 104857.6) / 10,
    }),
  )
  const first = (await read()).state.stats.hits
  await page.keyboard.press('Space')
  await page.waitForFunction((n) => game.sim.s.stats.hits === n + 1, first)
  verify()
} catch (e) {
  await fail(e)
} finally {
  await close()
}
