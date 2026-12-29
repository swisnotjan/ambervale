/** Regression checks for compact/landscape controls and endgame item counts. */
import { play } from './browser.mjs'
import { offers } from '../src/sim/contracts.ts'
import fs from 'node:fs'

const sizes =
  process.env.SIZES ??
  '320x568,344x760,360x640,375x667,380x810,381x800,390x844,412x915,428x926,450x879,455x780,512x800,540x720,568x320,640x360,690x500,740x360,768x1024,812x375,844x390,896x414,914x700,960x625,1000x640,1001x766,1024x768,1152x720,1231x768,1280x720,1366x768,1536x896,1920x1080,2560x1080'
const { page, go, verify, close, fail } = await play({
  debug: true,
  url: process.argv.includes('--dev') ? 'http://127.0.0.1:5189/' : undefined,
})
const all = {}
try {
  await go()
  await page.addStyleTag({
    content:
      'html.still *,html.still *:before,html.still *:after {transition:none!important;animation:none!important}',
  })
  await page.evaluate(
    (contracts) => {
      const g = window.game,
        s = g.sim.s
      g.pauseFrame = true
      g.pref.motion = false
      g.world.motion = false
      g.world.quality = 'low'
      // Layout fixtures alone. No WebGL frames are needed to measure the CSS.
      for (const key in s.bag) s.found[key] = s.bag[key] = 9876
      s.xp = 24150
      s.coins = 9788
      s.points = 6
      s.stats.precise = 26
      s.stats.hits = 4567
      s.deliveries = 25
      s.contracts = contracts
      g.hud.update(-1)
    },
    offers(29, () => 0.83).restore([]),
  )
  for (const size of sizes.split(',')) {
    const [width, height] = size.split('x').map(Number)
    await page.setViewportSize({ width, height })
    await page.evaluate(() => document.fonts.ready)
    const findings = await page.evaluate(
      ([original, trades]) => {
        const g = window.game,
          s = g.sim.s,
          h = g.hud,
          w = g.world,
          b = g.book
        const result = new Set()
        const rect = (sel) => {
          const el = document.querySelector(sel)
          if (!el) return null
          const r = el.getBoundingClientRect()
          return r.width * r.height === 0 ? null : r
        }
        const overlap = (selectors, state = '') => {
          for (let i = 0; i < selectors.length; i++) {
            const a = rect(selectors[i])
            if (!a) continue
            if (a.left < -0.5 || a.right > innerWidth + 0.5 || a.top < -0.5 || a.bottom > innerHeight + 0.5)
              result.add(state + selectors[i] + ' outside')
            for (let j = i + 1; j < selectors.length; j++) {
              const t = rect(selectors[j])
              if (!t) continue
              if (
                Math.min(a.right, t.right) - Math.max(a.left, t.left) > 0.9 &&
                Math.min(a.bottom, t.bottom) - Math.max(a.top, t.top) > 0.9
              )
                result.add(state + selectors[i] + ' <> ' + selectors[j])
            }
          }
        }
        w.resize()
        s.contracts = original
        b.pinned = -1
        b.ally = undefined
        s.xp = 24150
        s.tools.snow = 1
        s.coins = 9788
        s.points = 6
        for (const id in s.bag) s.bag[id] = 9876
        const starts = [3, 9, 15, 21, 29]
        const zones = ['forest', 'mine', 'meadow', 'river', 'snow']
        for (let i = 0; i < zones.length; i++) {
          const z = zones[i]
          s.step = starts[i]
          w.stage.zone = s.zone = z
          s.nodes[z].variant = 1
          g.book.show()
          h.update()
          h.setAuto(true)
          h.resize()
          h.sync(0, null)
          overlap(['#task', '#place', '#top-right', '#dock', '#vitals', '#spark-row', '#sticky'])
          const a = rect('.place-art'),
            label = rect('.place-name')
          if (a.right > label.left - 0.99) result.add('place-name margin')
          const top = rect('#place'),
            t = rect('#top-right')
          if (t.left - top.right < 6) result.add('top right gap <6 px')
          h.setAuto(false)
        }
        s.step = 29
        for (const id of ['lens', 'beacon', 'compass']) if (id in s.bag) s.bag[id] = 0
        for (const p of [
          'bag',
          'tools',
          'craft',
          'perks',
          'orders',
          'residents',
          'map',
          'config',
          'guide',
          'confirm',
          'award',
          'end',
          'milestone',
          'cabinet',
          'friends',
          'gild',
          'mastery',
          'building',
          'voyage',
          'fleet',
          'finished-map',
        ]) {
          b.recipe = 'board'
          b.batches = 123
          b.cursorZone = 'forest'
          b.justUnlocked = 'river'
          b.finishedZone = 'meadow'
          b.order = p === 'residents' ? 1 : -1
          const late = {
            friends: 'award',
            gild: 'tools',
            mastery: 'perks',
            building: 'orders',
            voyage: 'orders',
            fleet: 'orders',
            'finished-map': 'map',
          }
          if (p in late) {
            s.step = 30
            s.xp = 440000
            s.stats.seconds = 78218
            s.stats.hits = 204139
            s.stats.precise = 26897
            s.stats.crafts = 123029
            s.coins = 1102107
            s.points = 24
            s.contracts = trades
            b.ally = b.tool = s.harbor.focus = 'snow'
            s.friends.snow = true
            s.bonds.snow = { rounds: 23, charge: 300, best: 4, stars: 58 }
            s.tools.snow = 8
            s.gilding.snow = 4
            b.pinned = 1
            b.order = p === 'fleet' ? 1 : -1
            s.harbor.docks.snow.loads = p === 'voyage' ? 137 : 24
            for (const id in s.bag) s.bag[id] = 0
          } else if (p === 'cabinet') {
            s.curios.fill(20)
            b.curio = 24
          }
          b.show(p === 'residents' ? 'orders' : (late[p] ?? p))
          const panel = document.querySelector('#panel'),
            r = rect('#panel'),
            scroll = panel.querySelector('.scroll')
          if (r.left < -0.51 || r.top < -0.51 || r.right > innerWidth + 0.51 || r.bottom > innerHeight + 0.51)
            result.add(p + ' panel out')
          if (scroll.scrollWidth > scroll.clientWidth + 2) result.add(p + ' inner overflow')
          if (scroll.clientHeight < 86) result.add(p + ' scroll too short')
          for (const el of panel.querySelectorAll(
            'button,h2,h3,.quantity,.require,.choices,.pair,.stats,.item-info',
          )) {
            if (el.scrollWidth > el.clientWidth + 4 && el.clientWidth > 0)
              result.add(p + ' overflow ' + el.tagName + ' ' + el.className)
          }
          if (g.book.isBook && g.book.wide) {
            overlap(['#panel', '#place', '#top-right', '#task', '#dock'], 'open ')
          }
          if (p === 'bag') {
            const slot = panel.querySelector('.slot')
            const sticky = panel.querySelector('.bag-detail')
            if (
              getComputedStyle(sticky).position === 'sticky' &&
              scroll.clientHeight - sticky.clientHeight < slot.clientHeight + 10
            )
              result.add('bag sticky too tall')
          }
        }
        b.show()
        return [...result]
      },
      [offers(29, () => 0.83).restore([]), offers(30, () => 0.72).restore([])],
    )
    for (const message of findings) (all[message] ??= []).push(size)
  }
  verify()
  fs.writeFileSync('qa/checks/layout.json', JSON.stringify(all, null, 2))
  for (const [what, which] of Object.entries(all))
    console.log(what, '·', which.length, '·', which.slice(0, 7).join(' '))
  if (Object.keys(all).length) process.exitCode = 1
  else console.log('Passed', sizes.split(',').length, 'viewports from compact through ultrawide')
} catch (error) {
  await fail(error)
} finally {
  await close()
}
