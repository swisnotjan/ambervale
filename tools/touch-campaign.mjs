/**
 * Black-box playthrough of the shipping single HTML file by touch or mouse.
 * No game instance, fixtures, clock changes, free materials, or private simulation API.
 * Read icons in the HUD and keep save checkpoints to reproduce long runs.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { performance } from 'node:perf_hooks'
import { play } from './browser.mjs'

const mouse = process.argv.includes('--mouse')
const dir = process.env.QA_OUT ?? (mouse ? 'qa/mouse-run' : 'qa/touch-run')
fs.mkdirSync(dir, { recursive: true })
const resume = process.argv.includes('--resume')
const started = performance.now()
const { page, go, reload, click, read, verify, close, fail, imageCheck } = await play({
  touch: !mouse,
  prefix: mouse ? 'mouse-campaign' : 'touch-campaign',
  size: mouse ? { width: 1366, height: 768 } : { width: 375, height: 667 },
})
const record = (...data) => {
  const row = [Math.round((performance.now() - started) / 1000) + 's', ...data].join(' ')
  fs.appendFileSync(dir + '/journey.log', row + '\n')
  console.log(row)
}
const sleep = (time) => page.waitForTimeout(time)
const screenshot = (label) => page.screenshot({ path: dir + '/' + label + '.png' })
const wait = (f) => page.waitForFunction(f)
const touch = ({ x, y }) => (mouse ? page.mouse.click(x, y) : page.touchscreen.tap(x, y))
const places = ['forest', 'mine', 'meadow', 'river', 'snow']
const raw = [
  ['wood', 'resin', 'amber', 'berry'],
  ['stone', 'ore', 'ruby', 'mushroom'],
  ['wheat', 'flax', 'honey', 'clover'],
  ['fish', 'reed', 'pearl', 'lotus'],
  ['ice', 'silver', 'opal', 'frost'],
]
const sourceOf = (item) => places[raw.findIndex((a) => a.includes(item))]
const hud = () =>
  page.evaluate(() => {
    const el = (s) => document.querySelector(s)
    const at = (s) => {
      const e = el(s)
      if (!e || e.hidden) return null
      const a = e.getBoundingClientRect()
      return { x: a.x + a.width / 2, y: a.y + a.height / 2 }
    }
    const id = Object.entries(window.amberAssets).find(([, url]) => url === el('#task .need img')?.src)?.[0]
    const plant = at('#bonus')
    if (plant) {
      const bubble = el('#bonus span').getBoundingClientRect()
      plant.x = bubble.left + bubble.width * 0.5
      plant.y = bubble.bottom + 41
    }
    return {
      place: document.body.dataset.place,
      need: id?.slice(4, -5),
      task: el('.objective').textContent,
      ready: el('#task').classList.contains('ready'),
      auto: el('#sticky').getAttribute('aria-pressed') === 'true',
      precision: at('#precision'),
      plant,
      open: el('#panel').hidden ? null : el('#panel').dataset.page,
      upgrades: !el('#nav-tools i').hidden,
      perks: Number(el('#nav-perks i').textContent),
      tutorial: el('#tutorial').textContent,
    }
  })
const onField = async () => {
  await wait(
    () =>
      document.querySelector('#panel')?.hidden &&
      !document.querySelector('.veil') &&
      !document.body.classList.contains('viewing'),
  )
  await sleep(128)
}
const checkpoint = async () => {
  const save = await read()
  fs.writeFileSync(dir + '/last.json', JSON.stringify(save))
  const s = save.state
  record(
    'order',
    s.step,
    s.zone,
    s.stats.hits + ' hits',
    s.stats.precise + ' sparks',
    s.stats.specials + ' plants',
    s.stats.crafts + ' crafts',
    JSON.stringify(s.tools),
  )
  return save
}
const improve = async (state) => {
  if (state.perks > 0) {
    await click('perks')
    for (let i = 0; i < state.perks; i++) {
      const target = await page.evaluate(() =>
        ['tempo', 'yield', 'find', 'finish', 'luck', 'bloom', 'magnet', 'twins', 'seeker', 'wild'].find((p) =>
          document.querySelector('[data-do="skill:' + p + '"]:enabled'),
        ),
      )
      if (!target) throw Error('Missing perk button')
      await click('skill:' + target)
    }
    await click('close')
    await onField()
  }
  if (state.upgrades) {
    await click('tools')
    const choices = await page.evaluate(() =>
      [...document.querySelectorAll('.tool-tray button:has(i)')].map((e) => e.dataset.do),
    )
    for (const choice of choices) {
      await click(choice)
      const place = choice.split(':')[1]
      const ready = await page.locator('[data-do="upgrade:' + place + '"]:enabled').count()
      if (ready) await click('upgrade:' + place)
    }
    await click('close')
    await onField()
  }
}
try {
  if (!resume) fs.writeFileSync(dir + '/journey.log', '')
  await go()
  assert.equal(await page.evaluate(() => !!window.game), false)
  if (resume) {
    await click('config')
    await page.locator('#import').setInputFiles(dir + '/last.json')
    await click('accept')
    await onField()
    record('Resumed from order', (await read()).state.step)
  } else {
    await screenshot('start')
    await click('config')
    if (!mouse) await click('quality:low')
    await click('toggle:continuous')
    await click('close')
    await onField()
    record(mouse ? 'Fresh mouse session' : 'Fresh phone session')
  }
  let step = (await read())?.state.step ?? 0
  let spins = 0
  const been = new Set()
  let sameOrder = 0
  while (step < 30) {
    if (spins++ > 4000 || sameOrder++ > 320)
      throw Error('Loop stalled at order ' + step + ': ' + JSON.stringify(await hud()))
    let state = await hud()
    if (state.open) throw Error('Unexpected menu ' + state.open)
    if (state.ready) {
      await click('task')
      if (await page.locator('[data-do="prepare"]').count()) {
        await click('prepare')
        if ([1, 3, 15, 21, 29].includes(step)) {
          await sleep(295)
          await screenshot('ready-' + (step + 1))
        }
      }
      await click('deliver')
      await page.waitForFunction((n) => JSON.parse(localStorage.getItem('ambervale/save/v1')).state.step > n, step)
      step++
      sameOrder = 0
      if ([4, 10, 16, 22, 30].includes(step)) {
        await page.locator('#landmark').waitFor()
        await sleep(750)
        await screenshot('restored-' + step)
        await wait(
          () =>
            !document.querySelector('#panel').hidden &&
            ['milestone', 'end'].includes(document.querySelector('#panel').dataset.page),
        )
        await imageCheck()
        await sleep(305)
        await screenshot('chapter-' + step)
        if (step < 30) await click('go:' + places[[4, 10, 16, 22].indexOf(step) + 1])
        else {
          assert.equal(await page.locator('#panel-title').textContent(), 'Beacon lit')
          await click('close')
        }
      } else await click('close')
      await onField()
      const save = await checkpoint()
      assert.equal(save.state.step, step)
      if ([4, 15, 22, 30].includes(step)) {
        await reload()
        await onField()
        assert.deepEqual((await read()).state.bag, save.state.bag)
        assert.equal((await read()).state.step, step)
      }
      continue
    }
    if (state.perks || state.upgrades) {
      await improve(state)
      continue
    }
    const target = sourceOf(state.need)
    if (!target) throw Error('HUD needs an unknown item ' + JSON.stringify(state))
    if (target !== state.place) {
      if (mouse) await page.locator('#place').click()
      else await page.locator('#place').tap()
      // On wide screens the name pin covers the centre of its illustration.
      await click((mouse ? 'dest:' : 'region:') + target)
      await click('go:' + target)
      await onField()
      await page.waitForFunction((zone) => document.body.dataset.place === zone, target)
      continue
    }
    if (!state.auto) {
      const size = page.viewportSize()
      await touch({ x: size.width * 0.5, y: size.height * 0.528 })
      await sleep(230)
    }
    state = await hud()
    if (state.auto && !been.has(state.place)) {
      await sleep(850)
      await screenshot('working-' + state.place)
      been.add(state.place)
    }
    for (let j = 0; j < 68; j++) {
      state = await hud()
      if (!state.auto || state.ready || state.perks || state.upgrades || sourceOf(state.need) !== state.place)
        break
      if (state.plant) await touch(state.plant)
      if (state.precision) await touch(state.precision)
      await sleep(530)
    }
  }
  await click('orders')
  await page.waitForSelector('.districts')
  await sleep(450)
  await screenshot('postgame')
  await click('close')
  await imageCheck()
  verify()
  const save = await read()
  assert.equal(save.state.step, 30)
  assert.ok(save.state.stats.precise > 3)
  assert.ok(save.state.stats.specials >= 5)
  record('PASSED', JSON.stringify(save.state.stats))
} catch (err) {
  record('FAILED', String(err).slice(0, 315))
  await screenshot('failure').catch(() => {})
  await fail(err)
} finally {
  await close()
}
