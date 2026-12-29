/**
 * Emulate a static host in a subdirectory. Playwright intercepts every URL, no server or
 * connection needed. Also exercise denied persistence, disabled WebGL and worker fallback.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

const root = path.resolve('dist')
const url = 'https://game.invalid/local/valley/'
const targets = new Set()
const bad = []
const mounts = async (ctx) => {
  await ctx.route(/^https?:/, async (route) => {
    const name = route.request().url()
    const rel = name.startsWith(url) ? decodeURIComponent(name.slice(url.length)) : null
    const location = path.resolve(root, rel || 'index.html')
    if (rel === null || !location.startsWith(root + path.sep) || !fs.existsSync(location)) {
      bad.push(name)
      return route.abort()
    }
    targets.add(rel)
    return route.fulfill({ path: location })
  })
}
const byte = (n) => Number(n.replace(/\s/g, ''))
const hosted = await play({ url, prefix: 'host' })
try {
  const { ctx, page, go, click, read, verify, reload, imageCheck, shot } = hosted
  await mounts(ctx)
  await go()
  await imageCheck()
  assert.equal(await page.evaluate(() => !!window.game || !!window.amberAssets), false)
  const waitWood = (n) =>
    page.waitForFunction((n) => Number(document.getElementById('num-wood').textContent) >= n, n)
  await page.keyboard.down('Space')
  await waitWood(9)
  await page.keyboard.up('Space')
  await page.keyboard.press('KeyE')
  await click('task')
  await click('deliver')
  await click('close')
  await reload()
  assert.equal((await read()).state.step, 1)
  await click('map')
  await imageCheck()
  await shot('map')
  await click('close')
  assert.ok([...targets].some((f) => f.endsWith('.woff2')))
  assert.ok(targets.has('audio/music-1.mp3'))
  assert.ok(targets.has('audio/amb-forest.mp3'))
  assert.ok(targets.has('art/valley.webp'))
  assert.deepEqual(bad, [])
  verify()
  console.log('Static subfolder deployment passed, local requests', targets.size)
} catch (e) {
  await hosted.fail(e)
} finally {
  await hosted.close()
}

const limited = await play({ url, prefix: 'restricted', size: { width: 368, height: 664 }, touch: true })
try {
  const { page, ctx, go, click, shot, verify, reload } = limited
  await mounts(ctx)
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('Denied', 'SecurityError')
      },
    })
    Object.defineProperty(window, 'Worker', {
      value: class {
        constructor() {
          throw new DOMException('Disabled', 'SecurityError')
        }
      },
    })
  })
  await go()
  await page.getByText('Автосохранение недоступно', { exact: true }).waitFor()
  await page.touchscreen.tap(184, 356)
  await page.waitForFunction(() => Number(document.querySelector('#num-wood')?.textContent) > 0)
  const amount = byte(await page.locator('#num-wood').textContent())
  await click('config')
  await page.getByText('Хранилище недоступно').waitFor()
  const pending = page.waitForEvent('download')
  await click('export')
  const file = await (await pending).path()
  assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).state.bag.wood, amount)
  await reload()
  assert.equal(byte(await page.locator('#num-wood').textContent()), 0)
  await click('config')
  await page.locator('#import').setInputFiles(file)
  await page.getByText('Изменения останутся', { exact: false }).waitFor()
  await shot('confirm')
  await click('accept')
  await page.waitForFunction((n) => Number(document.querySelector('#num-wood')?.textContent) === n, amount)
  await page.waitForSelector('#panel', { state: 'hidden' })
  await click('config')
  await click('toggle:continuous')
  await click('close')
  await page.touchscreen.tap(184, 356)
  await page.waitForFunction(() => document.querySelector('.vital-caption b').textContent === 'Золотой дуб')
  await click('stop')
  await shot('next')
  assert.deepEqual(bad, [])
  verify()
  console.log('Manual save, import and second oak with blocked storage and worker passed')
} catch (e) {
  await limited.fail(e)
} finally {
  await limited.close()
}

const browser = await chromium.launch()
try {
  const ctx = await browser.newContext({ viewport: { width: 374, height: 666 } })
  await mounts(ctx)
  const page = await ctx.newPage()
  const faults = []
  page.on('pageerror', (err) => faults.push(err.message))
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : real.call(this, type, ...args)
    }
  })
  await page.goto(url)
  await page.getByText('Для игры нужен WebGL 2', { exact: false }).waitFor({ timeout: 8000 })
  await page.screenshot({ path: 'qa/checks/no-webgl.png' })
  await page.setViewportSize({ width: 568, height: 320 })
  const button = page.getByRole('button', { name: 'Повторить' })
  const rect = await button.boundingBox()
  assert.ok(rect && rect.y >= 0 && rect.y + rect.height <= 320)
  await Promise.all([page.waitForEvent('load'), button.click()])
  await button.waitFor()
  assert.deepEqual(faults, [])
  console.log('WebGL 2 diagnostic and retry button passed')
  if (!process.env.GAME_OUTPUT) {
    const local = await browser.newPage({ viewport: { width: 900, height: 645 } })
    await local.context().setOffline(true)
    await local.goto(pathToFileURL('dist/index.html').href)
    await local.getByText('Это сборка для сайта.', { exact: false }).waitFor()
    const portable = pathToFileURL('Ambervale.html').href
    await local.goto(pathToFileURL('index.html').href, { waitUntil: 'commit' })
    await local.waitForURL(portable)
    await local.locator('#place').waitFor()
    assert.ok(await local.evaluate(() => !!window.amberAssets && !window.game))
    console.log('Project index opens the standalone edition and the local web folder shows launch guidance')
  }
} finally {
  await browser.close()
}
