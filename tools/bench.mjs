import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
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
const [width, height] = (opts.size ?? '1440x880').split('x').map(Number)
try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(opts.dpr ?? 1) })
  page.on('pageerror', (err) => console.error(err.message))
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text().slice(0, 480))
  })
  await page.addInitScript((k) => {
    const real = window.requestAnimationFrame.bind(window)
    window.captured = []
    window.requestAnimationFrame = function (cb) {
      return real((t) => {
        if (window.game && !window.firstDraw) window.firstDraw = performance.now()
        window.captured.push(t)
        cb(t)
      })
    }
  }, opts)
  await page.goto(
    opts.dev ? 'http://127.0.0.1:5189/' : pathToFileURL(process.env.QA_TARGET ?? 'private/qa.html').href,
  )
  await page.waitForFunction(() => window.game?.world?.time > 0.35, null, { timeout: 60000 })
  console.log(
    JSON.stringify(
      await page.evaluate(() => {
        const g = game.world.gl.getContext(),
          e = g.getExtension('WEBGL_debug_renderer_info')
        return {
          renderer: e && g.getParameter(e.UNMASKED_RENDERER_WEBGL),
          ms: window.firstDraw,
          device: devicePixelRatio,
        }
      }),
    ),
  )
  const n = Number(opts.n ?? (opts.gpu === 'cpu' ? 12 : 160))
  for (const zone of (opts.zones ?? 'forest,mine,meadow,river,snow').split(',')) {
    const step = await page.evaluate(
      ([zone, quality]) => {
        const g = window.game,
          s = g.sim.s
        g.pref.muted = true
        const t = performance.now()
        g.world.quality = quality ?? 'auto'
        if (s.zone !== zone) {
          s.step = 30
          g.sim.travel(zone)
          g.loadZone()
          g.hud.resize()
          g.hud.update()
        } else if (quality) g.world.resize()
        g.plantDue = 1e5
        return performance.now() - t
      },
      [zone, opts.quality],
    )
    if (opts.input) await page.keyboard.down('Space')
    await page.waitForTimeout(540)
    const data = await page.evaluate(async (n) => {
      const g = window.game,
        w = g.world,
        ds = []
      let last = performance.now(),
        time = last
      for (let i = 0; i < n; i++) {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        const next = performance.now()
        ds.push(next - last)
        last = next
        if (last - time > 15000) break
      }
      const fps = (1000 * ds.length) / (last - time)
      ds.sort((a, b) => a - b)
      const p = (q) => Number(ds[Math.floor((ds.length - 1) * q)].toFixed(2))
      return {
        fps: Number(fps.toFixed(2)),
        p50: p(0.5),
        p95: p(0.95),
        p99: p(0.99),
        max: p(1),
        samples: ds.length,
        triangles: w.surface.geometry.index.count / 3 + w.hero.geometry.index.count / 3,
        mem: w.gl.info.memory,
        clock: w.time,
        hits: g.sim.s.stats.hits,
      }
    }, n)
    console.log(zone, 'load', Math.round(step) + 'ms', JSON.stringify(data))
    if (opts.input) await page.keyboard.up('Space')
  }
} finally {
  await browser.close()
}
