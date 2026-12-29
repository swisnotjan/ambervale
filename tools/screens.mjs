/** Isolated inspection of graphics/layout by injecting fixtures into a non-production build. */
import fs from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { deposit } from '../src/sim/state.ts'
import { offers } from '../src/sim/contracts.ts'
const args = Object.fromEntries(process.argv.slice(2).map((s) => s.split('=')))
const out = 'qa/' + (args.out ?? 'gallery')
const modes = (args.modes ?? 'biomes').split(',')
const errors = []
const zones = ['forest', 'mine', 'meadow', 'river', 'snow']
const start = [0, 4, 10, 16, 22, 30]
fs.mkdirSync(out, { recursive: true })
const gpuArgs = [
  '--enable-webgl',
  '--enable-unsafe-swiftshader',
  '--disable-background-timer-throttling',
  '--ignore-gpu-blocklist',
  '--enable-gpu',
]
if (args.gpu === 'cpu') gpuArgs.push('--use-angle=swiftshader')
const browser = await chromium.launch({ args: gpuArgs })
let page
try {
  const wait = (n) => page.waitForTimeout(n)
  const snap = async (name) => {
    await page.screenshot({ path: out + '/' + name + '.png' })
    return out + '/' + name + '.png'
  }
  async function sheet(files, dest = 'all', w = 600, col = 2) {
    const blocks = []
    let top = 0
    for (let i = 0; i < files.length; i += col) {
      let h = 0
      for (let n = i; n < Math.min(i + col, files.length); n++) {
        const { data, info } = await sharp(files[n])
          .resize({ width: w })
          .removeAlpha()
          .png()
          .toBuffer({ resolveWithObject: true })
        h = Math.max(h, info.height)
        blocks.push({ input: data, top, left: (n - i) * (w + 4) })
      }
      top += h + 4
    }
    await sharp({ create: { width: col * (w + 4) - 4, height: top - 4, channels: 3, background: '#252527' } })
      .composite(blocks)
      .png()
      .toFile(out + '/' + dest + '.png')
  }
  const size = (s) => {
    const [width, height] = s.split('x').map(Number)
    return { width, height }
  }
  const load = async (s = '1536x896', touch = false) => {
    if (page) await page.close()
    page = await browser.newPage({
      viewport: size(s),
      deviceScaleFactor: Number(args.dpr ?? 1),
      hasTouch: touch,
      isMobile: touch,
    })
    page.on('pageerror', (e) => {
      errors.push(e.message)
      console.error(e.message, e.stack)
    })
    page.on('console', (m) => {
      if (m.type() === 'error') {
        errors.push(m.text())
        console.error(m.text().slice(0, 320))
      }
    })
    if (!args.dev) await page.context().setOffline(true)
    await page.goto(
      !args.dev ? pathToFileURL(process.env.QA_TARGET ?? 'private/qa.html').href : 'http://127.0.0.1:5189/',
      { waitUntil: 'domcontentloaded' },
    )
    await page.waitForFunction(() => window.game?.world?.time > 0.25)
    await page.evaluate(
      async ({ clean, qual }) => {
        const g = window.game
        g.plantDue = 1e5
        await document.fonts.ready
        if (clean) document.getElementById('ui').style.visibility = 'hidden'
        if (qual) {
          g.world.quality = qual
          g.world.resize()
        }
      },
      { clean: !!args.clean, qual: args.quality },
    )
  }
  const setZone = async (index, restored = false, variant = 0, rich = false) => {
    const node = deposit(zones[index], variant)
    if (args.wear) node.hp = Math.max(1, Math.round(node.max * (1 - Number(args.wear))))
    const contracts = offers(start[index + Number(restored)], () => 0.5).restore([])
    const info = await page.evaluate(
      ({ index, restored, node, rich, zones, start, contracts, requests, evening }) => {
        const g = window.game,
          z = zones[index],
          s = g.sim.s
        g.book.show()
        s.step = start[index + Number(restored)]
        g.sim.travel(z)
        s.nodes[z] = node
        s.contracts = contracts
        s.deliveries = requests
        if (evening) g.world.still = 148
        if (rich) {
          for (const key in s.bag) s.found[key] = s.bag[key] = Math.floor(Math.random() * 91 + 1)
          s.xp = 563
          s.coins = 1730
          s.points = 6
        }
        const before = performance.now()
        g.loadZone()
        g.world.screenShift = 0
        g.world.targetOffset = 0
        g.world.aim = 'empty'
        g.plantDue = 1e5
        g.hud.resize()
        g.hud.update(-1)
        return [
          z,
          (performance.now() - before).toFixed(0) + 'ms',
          g.world.surface.geometry.index.count / 3,
          g.world.hero.geometry.index.count / 3,
        ]
      },
      {
        index,
        restored,
        node,
        rich,
        zones,
        start,
        contracts,
        requests: Number(args.requests ?? 0),
        evening: !!args.evening,
      },
    )
    console.log(...info)
    await wait(Number(args.pause ?? 550))
  }
  if (modes.includes('biomes')) {
    await load(args.size)
    const files = []
    for (const z of args.list?.split(',') ?? zones) {
      await setZone(zones.indexOf(z), !!args.up, Number(args.variant ?? 0), !!args.rich)
      if (args.plant)
        await page.evaluate(() => {
          window.game.plantSeconds = 10
          window.game.world.bonus(true, 1)
        })
      if (args.hit) await page.keyboard.down('Space')
      if (args.plant || args.hit) await wait(1240)
      files.push(await snap(z))
      if (args.hit) await page.keyboard.up('Space')
    }
    if (files.length > 1) await sheet(files, 'worlds', Number(args.w ?? 656))
  }
  if (modes.includes('landmarks')) {
    await load(args.size ?? '1280x800')
    const files = []
    for (const z of args.list?.split(',') ?? zones) {
      await setZone(zones.indexOf(z), true)
      await page.evaluate((zone) => {
        window.game.command('view:' + zone)
      }, z)
      await page.waitForFunction(() => window.game.world.viewing)
      await wait(966)
      files.push(await snap('view-' + z))
      await page.keyboard.press('Escape')
      await page.waitForFunction(() => window.game.book.page === 'map' && !window.game.busy)
    }
    await sheet(files, 'postcards', Number(args.w ?? 484), Number(args.col ?? 2))
  }
  if (modes.includes('tree')) {
    await load(args.size ?? '1344x840')
    const files = []
    for (const angle of args.angles?.split(',').map(Number) ?? [
      -0.911, -0.68, -0.46, -0.32, -0.17, 0, 0.2, 0.41, 0.62,
    ]) {
      await page.evaluate((a) => {
        const w = window.game.world
        w.hero.rotation.y = a + 0.207
        w.light.shadowDirty = true
      }, angle)
      await wait(164)
      const p = await snap('tree' + files.length)
      const { width, height } = await sharp(p).metadata()
      const d = Math.round(height * 0.81),
        left = Math.round((width - d) / 2)
      const file = out + '/crop' + files.length + '.png'
      await sharp(p).extract({ left, top: 0, width: d, height: d }).toFile(file)
      files.push(file)
    }
    await sheet(files, 'angles', Number(args.w ?? 390), 3)
  }
  if (modes.includes('variants')) {
    await load(args.size ?? '1344x840')
    for (const zone of args.list?.split(',') ?? ['forest']) {
      const files = []
      for (let i = 0; i < 4; i++) {
        await setZone(zones.indexOf(zone), !!args.up, i)
        files.push(await snap(zone + i))
      }
      await sheet(files, zone + '-variants', Number(args.w ?? 640))
    }
  }
  if (modes.includes('pages')) {
    await load(args.size ?? '1366x768')
    if (args.rich) await setZone(4, true, 1, true)
    const files = []
    for (const p of (args.tabs ?? 'bag,tools,craft,perks,orders,map,config,guide,award').split(',')) {
      await page.evaluate((p) => {
        const g = window.game
        g.book.show()
        g.command(p)
      }, p)
      await wait(515)
      files.push(await snap(p))
    }
    if (files.length > 1) await sheet(files, 'windows', Number(args.w ?? 512), 3)
  }
  if (modes.includes('devices')) {
    await load('1200x720')
    const files = []
    for (const s of (
      args.sizes ?? '320x568,360x780,390x844,768x1024,844x390,1000x640,1280x720,1920x1080,2560x1080,3440x1440'
    ).split(',')) {
      if (!page) await load(s)
      await page.setViewportSize(size(s))
      await wait(400)
      files.push(await snap('screen-' + s))
    }
    await sheet(files, 'views', Number(args.w ?? 360), Number(args.col ?? 3))
  }
  if (errors.length) process.exitCode = 1
} finally {
  await browser.close()
}
