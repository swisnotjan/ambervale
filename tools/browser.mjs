import { chromium, firefox, webkit } from 'playwright'
import { pathToFileURL } from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'

export const key = 'ambervale/save/v1'
const root = 'qa/checks'
fs.mkdirSync(root, { recursive: true })

export async function play(options = {}) {
  const engine = options.browser ?? process.env.ENGINE ?? 'chromium'
  const touch = !!options.touch
  const prefix = options.prefix ?? engine + (touch ? '-phone' : '')
  const browser = await { chromium, firefox, webkit }[engine].launch(
    engine === 'chromium'
      ? {
          args: [
            '--enable-webgl',
            '--enable-unsafe-swiftshader',
            '--enable-gpu',
            '--ignore-gpu-blocklist',
            '--disable-background-timer-throttling',
          ],
        }
      : engine === 'firefox'
        ? { firefoxUserPrefs: { 'webgl.force-enabled': true, 'webgl.disabled': false } }
        : {},
  )
  const ctx = await browser.newContext({
    viewport: options.size ?? (touch ? { width: 390, height: 844 } : { width: 1280, height: 800 }),
    deviceScaleFactor: touch ? 2 : 1,
    hasTouch: touch,
    isMobile: touch && engine !== 'firefox',
    acceptDownloads: true,
  })
  const errors = [],
    requests = []
  const page = await ctx.newPage()
  const file = options.debug
    ? (process.env.QA_TARGET ?? 'private/qa.html')
    : (process.env.GAME_OUTPUT ?? 'Ambervale.html')
  const url = options.url ?? pathToFileURL(file).href
  page.setDefaultTimeout(engine === 'webkit' ? 38000 : 14500)
  page.on('pageerror', (err) => {
    errors.push(err.message)
    console.error(err.message.slice(0, 200))
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text().slice(0, 280))
      console.error('console', errors.at(-1))
    }
  })
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) requests.push(req.url())
  })
  if (url.startsWith('file:')) {
    // On Windows Playwright's WebKit offline flag also blocks the initial file:// navigation.
    if (engine === 'webkit') await ctx.route(/^https?:/i, (route) => route.abort())
    else await ctx.setOffline(true)
  }
  const ready = async () => {
    await page.locator('#place').waitFor()
    await page.waitForSelector('#boot', { state: 'detached' })
    await page.evaluate(async () => {
      await document.fonts.ready
    })
  }
  const go = async () => {
    await page.goto(url)
    await ready()
  }
  const reload = async () => {
    await page.reload()
    await ready()
  }
  const click = async (cmd) => {
    const locator = '[data-do="' + cmd + '"]'
    const panel = page.locator('#panel ' + locator)
    const button = ((await panel.count()) ? panel : page.locator(locator)).first()
    await (touch ? button.tap() : button.click())
  }
  const shot = async (label) => page.screenshot({ path: root + '/' + prefix + '-' + label + '.png' })
  const read = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key)
  const imageCheck = async () => {
    await page.waitForFunction(() => [...document.images].every((x) => x.complete))
    const invalid = await page.evaluate(() =>
      [...document.images].filter((el) => !el.naturalWidth).map((el) => el.src.slice(0, 80)),
    )
    assert.deepEqual(invalid, [])
  }
  const verify = () => {
    if (url.startsWith('file:')) assert.deepEqual(requests, [])
    assert.deepEqual(errors, [])
  }
  const close = () => browser.close()
  const fail = async (err) => {
    console.error(prefix, err.stack?.slice(0, 1150))
    await shot('failure').catch(() => {})
    process.exitCode = 1
  }
  return { page, ctx, browser, go, reload, ready, click, read, shot, imageCheck, verify, close, fail }
}
