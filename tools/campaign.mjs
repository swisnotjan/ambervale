/**
 * Full UI campaign on the QA copy. All gameplay mutations are browser input.
 * The player reads the same recipe plan and prices as the journal. No free inventory.
 * Runs in real time by default. The optional --fast pass advances animation time by 90ms per frame.
 */
import fs from 'node:fs'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { performance } from 'node:perf_hooks'
const accelerated = process.argv.includes('--fast')
const out = process.env.QA_OUT ?? (accelerated ? 'qa/fast' : 'qa/campaign')
fs.mkdirSync(out, { recursive: true })
const trace = []
const log = (...args) => {
  const text = [new Date().toISOString().slice(11, 19), ...args].join(' ')
  fs.appendFileSync(out + '/run.log', text + '\n')
  console.log(text)
}
fs.writeFileSync(out + '/run.log', '')
const path = pathToFileURL(process.env.QA_TARGET ?? 'private/qa.html').href
const browser = await chromium.launch({
  args: [
    '--enable-webgl',
    '--enable-unsafe-swiftshader',
    '--enable-gpu',
    '--ignore-gpu-blocklist',
    '--disable-background-timer-throttling',
  ],
})
const page = await browser.newPage({ viewport: { width: accelerated ? 982 : 1050, height: 670 } })
page.setDefaultTimeout(15500)
const errors = []
page.on('pageerror', (err) => {
  errors.push(err.message)
  log('ERROR', err.message.slice(0, 164))
})
page.on('console', (m) => {
  if (m.type() === 'error') {
    errors.push(m.text())
    log('console', m.text().slice(0, 125))
  }
})
const zones = ['forest', 'mine', 'meadow', 'river', 'snow']
const start = performance.now()
const see = () =>
  page.evaluate(() => {
    const g = window.game,
      sim = g.sim,
      s = sim.s,
      z = s.zone,
      b = g.book
    function due(z) {
      const bill = sim.toolCost(z)
      return (
        bill &&
        s.step >= bill.step &&
        s.coins >= bill.coins &&
        Object.entries(bill.cost).every(([k, n]) => s.bag[k] >= n)
      )
    }
    return {
      step: s.step,
      zone: z,
      level: sim.level().level,
      coins: s.coins,
      stats: s.stats,
      can: due(z),
      tiers: s.tools,
      perks: s.perks,
      points: s.points,
      needs: b.bill.needs,
      batches: b.bill.batches,
      page: b.page,
      auto: g.hold,
      plant: g.world.plant,
      mark: !!g.mark,
      ready: g.playing,
      delay: sim.holdDelay(),
      camera: g.world.base,
      sfx: g.audio.active,
      mem: g.world.gl.info.memory,
      loaded: g.audio.samples.size,
    }
  })
const raw = [
  ['wood', 'resin', 'amber', 'berry'],
  ['stone', 'ore', 'ruby', 'mushroom'],
  ['wheat', 'flax', 'honey', 'clover'],
  ['fish', 'reed', 'pearl', 'lotus'],
  ['ice', 'silver', 'opal', 'frost'],
]
const zoneOf = (k) => zones[raw.findIndex((a) => a.includes(k))]
const click = (key) =>
  page
    .locator('[data-do="' + key + '"]')
    .first()
    .click()
const shot = (name) => page.screenshot({ path: out + '/' + name + '.png' })
const sleep = (n) => page.waitForTimeout(n)
const close = async () => {
  if ((await see()).page) await page.keyboard.press('Escape')
}
const mark = async () => {
  const text = await page.evaluate(() => localStorage.getItem('ambervale/save/v1'))
  if (text) fs.writeFileSync(out + '/session.json', text)
}
const tick = async () => {
  if (accelerated) await sleep(115)
  else await sleep(900)
}
try {
  if (accelerated) {
    await page.addInitScript(() => {
      // Exercise exactly the same timer functions at 90 ms simulated time per displayed frame.
      const native = window.requestAnimationFrame.bind(window)
      let now = 0,
        start = null
      window.requestAnimationFrame = (callback) =>
        native((t) => {
          if (start !== t) {
            start = t
            now += 90
          }
          callback(now)
        })
    })
  }
  await page.goto(path)
  await page.waitForFunction(() => window.game?.world?.time > 0.3)
  await page.waitForFunction(() => document.fonts.status === 'loaded')
  log('Start, empty inventory', accelerated ? 'accelerated QA pass' : 'real time')
  await shot('start')
  await click('config')
  await click('quality:low')
  await close()
  const resume = process.argv.includes('--resume')
  if (resume) {
    await click('config')
    await page.locator('#import').setInputFiles(out + '/session-prev.json')
    await click('accept')
    await page.waitForFunction(() => window.game?.sim?.s?.step > 0 && !window.game?.book?.page)
  }
  for (let n = 0; n < 870; n++) {
    let v = await see()
    if (v.step === 30) break
    if (v.page === 'milestone') {
      await click('close')
      v = await see()
    }
    if (v.page) await close()
    const needs = Object.entries(v.needs)
    if (needs.length === 0) {
      await click('task')
      if (v.batches.length) await click('prepare')
      if ([0, 2, 3, 9, 15, 21, 28, 29].includes(v.step)) await shot('order-' + (v.step + 1))
      await click('deliver')
      await page.waitForFunction((step) => window.game.sim.s.step > step, v.step)
      await page.waitForFunction(() => !window.game.busy)
      await sleep(260)
      const u = await see()
      const record = {
        step: u.step,
        zone: u.zone,
        level: u.level,
        coins: u.coins,
        hits: u.stats.hits,
        specials: u.stats.specials,
        tiers: u.tiers,
        seconds: Math.round(u.stats.seconds),
        wall: Math.round((performance.now() - start) / 1000),
        mem: u.mem,
        sfx: u.sfx,
        loaded: u.loaded,
      }
      trace.push(record)
      log(JSON.stringify(record))
      fs.writeFileSync(out + '/orders.json', JSON.stringify(trace, null, 2))
      await mark()
      if ([4, 10, 16, 22, 30].includes(u.step)) await shot('chapter-' + u.step)
      if (u.step === 30) break
      await close()
      continue
    }
    const picks = needs.find(([id]) => zoneOf(id) === v.zone) ?? needs[0]
    const destination = zoneOf(picks[0])
    if (destination !== v.zone) {
      await page.keyboard.press('Digit' + (zones.indexOf(destination) + 1))
      await page.waitForFunction((z) => window.game.sim.s.zone === z && !window.game.busy, destination)
      v = await see()
      await sleep(550)
      if (!fs.existsSync(out + '/' + destination + '.png')) await shot(destination)
    }
    if (v.points > 0) {
      await page.keyboard.press('KeyK')
      for (let p = 0; p < v.points; p++) {
        const key = [
          'tempo',
          'yield',
          'find',
          'finish',
          'luck',
          'bloom',
          'magnet',
          'twins',
          'seeker',
          'wild',
        ].find((id, i) => v.perks[id] < [5, 6, 6, 6, 5, 4, 4, 10, 10, 10][i])
        if (!key) break
        await click('skill:' + key)
        v.perks[key]++
      }
      await close()
    }
    if (v.can) {
      await page.keyboard.press('KeyT')
      await click('upgrade:' + v.zone)
      await close()
      continue
    }
    const before = v.stats.hits
    await page.keyboard.down('Space')
    let stalled = 0,
      last = -1
    for (let i = 0; i < 500; i++) {
      await tick()
      v = await see()
      if (v.plant) await page.keyboard.press('KeyF')
      if (v.mark) await page.keyboard.press('KeyQ')
      if (last === v.stats.hits) stalled++
      else stalled = 0
      if (stalled > (accelerated ? 48 : 12)) throw Error('No more input taken at ' + JSON.stringify(v))
      last = v.stats.hits
      if (!Object.keys(v.needs).some((id) => zoneOf(id) === v.zone) || v.can || v.points) break
    }
    await page.keyboard.up('Space')
    await page.keyboard.press('KeyE')
    await sleep(accelerated ? 101 : 356)
    if (v.stats.hits <= before) throw Error('Missing harvest input')
    if (v.stats.hits - before > 101)
      log(
        '  ' + v.zone,
        '+' + (v.stats.hits - before) + ' hits,',
        Object.entries(v.needs)
          .map(([k, n]) => n + ' ' + k)
          .join(', '),
      )
  }
  const end = await see()
  if (end.step !== 30 || end.page !== 'end')
    throw Error('Campaign failed to reach epilogue: ' + JSON.stringify(end))
  await click('close')
  await sleep(500)
  await shot('beacon')
  await mark()
  await page.reload()
  await page.waitForFunction(() => window.game?.sim?.s.step === 30)
  const restored = await see()
  if (restored.stats.hits !== end.stats.hits) throw Error('Saved hit mismatch')
  await page.keyboard.press('KeyJ')
  await page.waitForSelector('.districts')
  await shot('postgame')
  log(
    'COMPLETE',
    JSON.stringify({
      elapsed: ((performance.now() - start) / 60000).toFixed(2),
      summary: end,
      errors: errors.length,
    }),
  )
  if (errors.length) throw Error('Browser errors: ' + errors.length)
} catch (e) {
  await shot('error').catch(() => {})
  await mark().catch(() => {})
  log('FAIL', e.stack?.slice(0, 1100))
  process.exitCode = 1
} finally {
  await browser.close()
}
