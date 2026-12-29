/** Measure the first few harvests, with timestamps for spikes during a new source and long JS tasks. */
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { run } from './balance.ts'
import { createGame } from '../src/sim/index.ts'
const opts = Object.fromEntries(process.argv.slice(2).map((s) => s.split('=')))
const params = [
  '--enable-webgl',
  '--enable-unsafe-swiftshader',
  '--enable-gpu',
  '--ignore-gpu-blocklist',
  '--disable-background-timer-throttling',
]
if (opts.gpu === 'cpu') params.push('--use-angle=swiftshader')
const browser = await chromium.launch({ args: params })
const [width, height] = (opts.size ?? (opts.gpu === 'cpu' ? '1024x640' : '1440x880')).split('x').map(Number)
try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(opts.dpr ?? 1) })
  page.on('pageerror', (err) => console.error(err.message))
  await page.addInitScript(() => {
    window.timings = []
    window.frames = []
    let prev = 0
    requestAnimationFrame(function tick(t) {
      if (prev > 0) frames.push([Math.round(t), Math.round(t - prev)])
      prev = t
      requestAnimationFrame(tick)
    })
    const o = new PerformanceObserver((entries) => {
      for (const entry of entries.getEntries()) {
        timings.push([Math.round(entry.startTime), entry.name, Math.round(entry.duration)])
      }
    })
    o.observe({ entryTypes: ['longtask'] })
  })
  if (opts.zone) {
    let s
    run('active', 1, (state) => {
      if (state.step === 22) s = structuredClone(state)
    })
    const sim = createGame(s)
    if (!sim.travel(opts.zone)) throw Error('Unknown location')
    await page.addInitScript(
      (state) =>
        localStorage.setItem(
          'ambervale/save/v1',
          JSON.stringify({ game: 'Ambervale', timestamp: Date.now(), state, preferences: {} }),
        ),
      sim.s,
    )
  }
  await page.goto(
    opts.dev ? 'http://127.0.0.1:5189/' : pathToFileURL(process.env.QA_TARGET ?? 'private/qa.html').href,
  )
  await page.waitForFunction(() => window.game?.world?.time > 0.05, null, { timeout: 60000 })
  await page.waitForSelector('#boot', { state: 'detached' })
  await page.waitForTimeout(380)
  await page.evaluate((opts) => {
    const g = game,
      w = game.world
    const log = (target, key, threshold) => {
      const f = target[key].bind(target)
      target[key] = (...args) => {
        const t = performance.now(),
          result = f(...args),
          dt = performance.now() - t
        if (dt >= threshold) timings.push([Math.round(t), key, Number(dt.toFixed(2))])
        return result
      }
    }
    log(w, 'geometry', 1)
    log(w, 'source', 0)
    log(w.light, 'draw', 9)
    log(g.audio, 'start', 2)
    log(g, 'hit', 3)
    log(g.book, 'render', 2)
    log(g.hud, 'resize', 2)
    if (opts.quality) {
      g.pref.quality = opts.quality
      w.quality = opts.quality
      w.resize()
    }
    if (opts.quiet) g.pref.muted = true
    if (opts.skip === 'hero') w.hero.visible = false
    if (opts.skip === 'water') w.water.mesh.visible = false
    g.plantDue = 1e5
    timings.push([Math.round(performance.now()), 'started', 0])
  }, opts)
  await page.keyboard.down('Space')
  await page.waitForTimeout(Number(opts.duration ?? 15700))
  await page.keyboard.up('Space')
  if (opts.menus) {
    for (const k of (opts.menuorder || 'JCBKTM').split('').map((k) => (k === '!' ? 'Escape' : 'Key' + k))) {
      await page.evaluate((k) => timings.push([Math.round(performance.now()), k, 0]), k)
      await page.keyboard.press(k)
      await page.waitForTimeout(730)
    }
  }
  const out = await page.evaluate(() => {
    const first = timings.find((a) => a[1] === 'started')[0]
    const data = frames.filter(([t, d]) => t - d >= first - 1)
    const slow = data.filter(([, dt]) => dt > 40).map(([t, dt]) => [t - dt, 'frame', dt])
    return {
      hits: game.sim.s.stats.hits,
      sculptor: !!game.world.sculptor,
      preloaded: game.world.models.size,
      vertexCount: game.world.hero.geometry.attributes.position.count,
      fps: Math.round(((1000 * data.length) / (data.at(-1)[0] - first)) * 100) / 100,
      slow: slow.length,
      menus: timings
        .filter(([, step]) => /^(Key|Escape)/.test(step))
        .map(([t, step]) => [step, Math.max(0, ...data.filter(([a]) => a >= t && a < t + 700).map(([, d]) => d))]),
      stalls: [...timings, ...slow]
        .sort(([a], [b]) => a - b)
        .filter((a) => a[0] > first - 170)
        .slice(0, 55),
    }
  })
  console.log(JSON.stringify(out))
} finally {
  await browser.close()
}
