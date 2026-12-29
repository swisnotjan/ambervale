/**
 * Long browser playthrough from a completed and mastered campaign. No inventory
 * writes or direct method calls on the game. Like campaign --fast, this advances
 * the animation clock by 90 ms per frame and uses the same keys as a player.
 * Save after every transaction. Pass the session.json path to resume a run.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'
import {
  zones,
  items,
  readyToGild,
  perks,
  totalBuilt,
  totalVoyages,
  finalLoad,
  curioRank,
  MAX_LEVEL,
} from '../src/sim/index.ts'

const source = process.argv[2] ?? 'qa/postgame/session.json'
assert.equal(JSON.parse(fs.readFileSync(source)).state.step, 30, 'Complete the beacon first')
const out = process.env.QA_OUT ?? 'qa/voyages'
fs.mkdirSync(out, { recursive: true })
const goal = Number(process.env.SAIL_GOAL ?? 5)
const log = (...args) => {
  const line = [new Date().toISOString().slice(11, 19), ...args].join(' ')
  fs.appendFileSync(out + '/run.log', line + '\n')
  console.log(line)
}
const { page, go, click, read, verify, imageCheck, fail, close, reload } = await play({
  debug: true,
  prefix: 'voyages',
  size: { width: 958, height: 632 },
})
const press = (key) => page.keyboard.press(key)
const wait = (f) => page.waitForFunction(f)
const ready = () => wait(() => window.game.playing && !window.game.book.page && window.game.world.ready)
const pause = (ms) => page.waitForTimeout(ms)
const exit = async () => {
  await press('Escape')
  await ready()
}
const view = () =>
  page.evaluate(() => {
    const g = window.game,
      s = g.sim.s
    return {
      z: s.zone,
      points: s.points,
      coins: s.coins,
      hits: s.stats.hits,
      special: g.world.plant,
      mark: !!g.mark,
      auto: g.auto,
      job: g.goal,
      bill: g.book.bill,
      level: g.sim.level().level,
      seconds: Math.round(s.stats.seconds),
      gild: s.gilding,
      loads: s.harbor.docks,
    }
  })
const state = () => page.evaluate(() => window.game.sim.s)
const screenshot = async (name) => {
  await imageCheck()
  await page.screenshot({ path: out + '/' + name + '.png' })
}
const checkpoint = async (label, saveAs) => {
  const save = await read()
  if (!save) return
  const s = save.state,
    where = s.harbor.focus
  const data = {
    label,
    focus: where,
    shipments: zones.map((z) => s.harbor.docks[z].loads),
    built: totalBuilt(s),
    voyages: totalVoyages(s),
    gilding: zones.map((z) => s.gilding[z]),
    coins: s.coins,
    stars: s.curios.reduce((sum, n) => sum + curioRank(n), 0),
    skills: Object.values(s.perks).reduce((a, b) => a + b, 0),
    hits: s.stats.hits,
    sparks: s.stats.precise,
    plants: s.stats.specials,
    seconds: Math.round(s.stats.seconds),
  }
  fs.writeFileSync(out + '/session.json', JSON.stringify(save))
  if (saveAs) fs.writeFileSync(out + '/' + saveAs + '.json', JSON.stringify(save))
  log(JSON.stringify(data))
  return data
}
const focus = async (z) => {
  const v = await view()
  if (v.job.zone === z && v.job.project) return
  await press('KeyJ')
  if (!v.job.project) await click('order:main')
  await click('focus:' + z)
  await exit()
  assert.equal((await view()).job.zone, z)
}
const train = async () => {
  const s = await state()
  if (!s.points) return
  await press('KeyK')
  for (let n = s.points; n; n--) {
    const next = perks.find((p) => s.perks[p.id] < p.max)
    assert(next)
    await click('skill:' + next.id)
    s.perks[next.id]++
  }
  await exit()
  assert.equal((await state()).points, 0)
}
const gild = async () => {
  const s = await state()
  const z = zones.find((x) => readyToGild(s, x))
  if (!z) return
  await press('KeyT')
  if (s.zone !== z) await click('tool:' + z)
  await click('gild:' + z)
  await exit()
  assert.equal((await state()).gilding[z], s.gilding[z] + 1)
  await checkpoint('Gilded ' + z)
}
const needed = (v) => {
  const home = v.job.zone,
    p = v.job.project
  assert(p)
  const list = new Set(Object.keys(v.bill.needs).map((key) => items[key].zone))
  if (p.done < p.target || v.coins < p.fee) list.add(home)
  return list.has(v.z) ? v.z : [...list][0]
}
const harvest = async (z) => {
  let v = await view()
  if (v.z !== z) await press('Digit' + (zones.indexOf(z) + 1))
  await page.waitForFunction((z) => window.game.sim.s.zone === z && !window.game.busy, z)
  await ready()
  v = await view()
  const start = v.hits
  if (!v.auto) await press('KeyA')
  let stuck = 0
  for (let sample = 0; sample < 3100; sample++) {
    const prev = v.hits
    await pause(74)
    v = await view()
    if (needed(v) !== z || v.points || v.hits - start >= 625) break
    if (!v.auto) await press('KeyA')
    if (v.special) await press('KeyF')
    if (v.mark) await press('KeyQ')
    stuck = prev === v.hits ? stuck + 1 : 0
    assert(stuck < 72, 'Stalled at ' + JSON.stringify(v))
  }
  if (v.auto) await press('KeyA')
  await press('KeyE')
  await pause(156)
  const got = (await view()).hits - start
  assert(got > 0, 'Expected at least one swing')
  if (got > 120)
    log(
      '  ' + z + ' +' + got,
      'hits',
      v.job.project.done + '/' + v.job.project.target,
      JSON.stringify(v.bill.needs),
    )
  if (got >= 600) fs.writeFileSync(out + '/session.json', JSON.stringify(await read()))
}
const ship = async (v) => {
  const z = v.job.zone,
    p = v.job.project,
    number = v.loads[z].loads + 1
  await press('KeyJ')
  await page.waitForSelector('.districts')
  if (v.bill.batches.length) await click('prepare')
  await click('ship')
  await page.waitForFunction(([z, n]) => window.game.sim.s.harbor.docks[z].loads === n, [z, number])
  const finished = !p.voyage && p.load + 1 === p.total
  if (finished) {
    await wait(() => window.game.port.active)
    await pause(210)
    if ([1, 8, 17, 25].includes(number)) await screenshot(z + '-' + number)
    await press('KeyP')
    await ready()
  } else await exit()
  const info = await checkpoint(v.job.title)
  assert(info)
  const count = info.shipments.reduce((a, b) => a + b, 0)
  if ([1, 25, 50, 75, 100, 124, 125, 130, 150].includes(count)) {
    fs.copyFileSync(out + '/session.json', out + '/load-' + count + '.json')
    await reload()
    await ready()
    const saved = await state()
    assert.equal(saved.stats.hits, info.hits)
    assert.deepEqual(
      zones.map((z) => saved.harbor.docks[z].loads),
      info.shipments,
    )
  }
  verify()
  await gild()
}
try {
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame.bind(window)
    let time = 0,
      last = null
    window.requestAnimationFrame = (cb) =>
      raf((t) => {
        if (last !== t) {
          last = t
          time += 90
        }
        cb(time)
      })
  })
  await go()
  await click('config')
  await page.locator('#import').setInputFiles(source)
  await click('accept')
  await wait(() => window.game.sim.s.step === 30 && !window.game.book.page)
  await ready()
  const before = await state()
  assert(
    zones.every((z) => before.tools[z] === 8),
    'Run qa:postgame to max tools first',
  )
  await checkpoint('Start')
  for (let turn = 0; turn < 4500; turn++) {
    await train()
    const v = await view()
    const min = Math.min(...zones.map((z) => v.loads[z].loads))
    if (min >= finalLoad + goal) break
    const z = zones.find((z) => v.loads[z].loads === min)
    await focus(z)
    const snapshot = await view(),
      area = needed(snapshot)
    if (area) await harvest(area)
    else await ship(snapshot)
  }
  await train()
  await reload()
  await ready()
  const last = await checkpoint('Finished', 'finished')
  assert.equal(last.built, 50)
  assert(last.voyages >= goal * 5)
  assert.equal(last.skills, MAX_LEVEL - 1)
  await press('KeyP')
  await wait(() => window.game.port.active)
  await pause(812)
  await screenshot('homecoming')
  await press('KeyP')
  await ready()
  await press('KeyB')
  await click('award')
  await screenshot('records')
  verify()
  log('COMPLETE', last.built, 'buildings', last.voyages, 'voyages')
} catch (err) {
  await checkpoint('Failure', 'failure').catch(() => {})
  log('FAIL', err.stack?.slice(0, 1000))
  await fail(err)
} finally {
  await close()
}
