/** Production, offline. Only browser controls, UI, exported save and standard Web APIs. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { play, key } from './browser.mjs'

const modes = process.argv.includes('--touch')
  ? [true]
  : process.argv.includes('--desktop')
    ? [false]
    : [false, true]
for (const touch of modes) {
  const { page, go, reload, ready, click, read, shot, imageCheck, verify, close, fail } = await play({ touch })
  const press = (k) => page.keyboard.press(k)
  const txt = (selector) => page.locator(selector).first().textContent()
  const number = async (selector) => Number((await txt(selector)).replace(/\s/g, ''))
  const waitWood = (n) =>
    page.waitForFunction((n) => Number(document.getElementById('num-wood').textContent) >= n, n, {
      timeout: 25000,
    })
  const observe = async () =>
    page.addInitScript(() => {
      const Native = window.AudioContext
      if (!Native) {
        window.plainSounds = []
        window.Audio = new Proxy(window.Audio, {
          construct(target, args) {
            const el = Reflect.construct(target, args)
            window.plainSounds.push(el)
            return el
          },
        })
        return
      }
      window.AudioContext = class extends Native {
        constructor(opts) {
          super(opts)
          window.inspected = this
        }
        createMediaElementSource(tag) {
          const src = super.createMediaElementSource(tag)
          window.song = tag
          window.meter = this.createAnalyser()
          src.connect(window.meter)
          return src
        }
        createDynamicsCompressor() {
          const comp = super.createDynamicsCompressor()
          window.outputMeter = this.createAnalyser()
          comp.connect(window.outputMeter)
          return comp
        }
      }
      window.peak = (m) => {
        if (!m) return 0
        const data = new Float32Array(m.fftSize)
        m.getFloatTimeDomainData(data)
        return data.reduce((n, k) => Math.max(n, Math.abs(k)), 0)
      }
    })
  try {
    await observe()
    // Exercise older browsers that still need the atob path.
    if (touch)
      await page.addInitScript(() => {
        delete Uint8Array.fromBase64
      })
    await go()
    await imageCheck()
    const result = await page.evaluate(() => ({
      debug: !!window.game,
      assets: Object.keys(window.amberAssets).length,
      warm: Object.values(Object.getOwnPropertyDescriptors(window.amberAssets)).filter((d) =>
        d.value?.startsWith('blob:'),
      ).length,
      portable: !document.getElementById('recordings'),
      english:
        document.documentElement.lang === 'en' &&
        document.fonts.check('700 18px Lora', 'Amber Grove') &&
        document.fonts.check('600 16px Nunito', 'First logs'),
      fonts: document.fonts.size,
    }))
    assert.equal(result.debug, false)
    assert.ok(result.assets >= 175 && result.portable && result.english && result.fonts >= 2)
    assert.ok(result.warm > 0 && result.warm < result.assets / 3)
    assert.equal(await number('#num-wood'), 0)
    await shot('new')
    const { width: w, height: h } = page.viewportSize()
    const hit = () => (touch ? page.touchscreen.tap(w * 0.5, h * 0.54) : page.mouse.click(w * 0.5, h * 0.54))
    await hit()
    await waitWood(1)
    await page.waitForFunction(() =>
      window.plainSounds
        ? window.plainSounds[0]?.currentTime > 0.08 &&
          window.plainSounds.some((el) => el.loop && el.currentTime > 0.08) &&
          window.plainSounds.some((el) => el.ended)
        : window.inspected?.state === 'running' &&
          window.song?.currentTime > 0.08 &&
          window.peak(window.meter) > 0.0001 &&
          window.peak(window.outputMeter) > 0.0001,
    )
    console.log(
      touch ? 'Touch' : 'Desktop',
      result,
      await page.evaluate(() =>
        window.plainSounds
          ? { native: window.plainSounds.length, music: window.plainSounds[0].currentTime }
          : { music: window.song.currentTime, outputPeak: window.peak(window.outputMeter) },
      ),
    )
    await click('map')
    await click('dest:mine')
    await imageCheck()
    assert.equal(await page.locator('[data-do="go:mine"]:enabled').count(), 0)
    await click('close')
    if (touch) {
      await click('config')
      await click('toggle:continuous')
      await click('close')
      await hit()
      await waitWood(10)
      await click('auto')
      assert.equal(await page.locator('#sticky').getAttribute('aria-pressed'), 'false')
      await click('task')
      await click('deliver')
      await click('close')
      await click('bag')
      await click('filter:3')
      await click('select:amber')
      assert.match(await txt('.item-info h3'), /Amber/i)
      await imageCheck()
      await shot('item')
      await click('close')
      await page.setViewportSize({ width: 844, height: 390 })
      await click('tools')
      await imageCheck()
      await shot('rotated')
      await click('close')
      await page.setViewportSize({ width: 390, height: 844 })
      await reload()
      const a = await read()
      assert.equal(a.state.step, 1)
      assert.equal(a.preferences.continuous, true)
      assert.equal(a.state.found.wood - a.state.bag.wood, 8)
    } else {
      await click('mute')
      await page.waitForFunction(() =>
        window.plainSounds ? window.plainSounds[0].volume === 0 : window.peak(window.outputMeter) < 0.00001,
      )
      await click('mute')
      await page.waitForFunction(() =>
        window.plainSounds ? window.plainSounds[0].volume > 0 : window.peak(window.outputMeter) > 0.001,
      )
      await page.mouse.move(8, 345)
      await page.keyboard.down('Space')
      await waitWood(34)
      await page.keyboard.up('Space')
      await press('KeyE')
      await click('task')
      await click('deliver')
      await press('Escape')
      await press('KeyT')
      await click('upgrade:forest')
      await press('Escape')
      await press('KeyC')
      await click('make')
      await click('catalogue')
      await imageCheck()
      await shot('craft')
      await press('Escape')
      await click('config')
      await click('quality:low')
      await click('toggle:motion')
      await page.locator('[data-range="music"]').focus()
      await press('ArrowRight')
      await click('guide')
      await imageCheck()
      await click('config')
      const pending = page.waitForEvent('download')
      await click('export')
      const download = await pending
      const path = await download.path()
      const saved = JSON.parse(fs.readFileSync(path, 'utf8'))
      assert.equal(saved.state.step, 1)
      assert.equal(saved.state.bag.board, 1)
      assert.equal(saved.state.tools.forest, 2)
      assert.equal(saved.state.found.wood - saved.state.bag.wood, 30)
      assert.equal(saved.preferences.music, 49)
      assert.equal(saved.preferences.quality, 'low')
      await click('confirm')
      await click('reset')
      await page.waitForFunction(
        () => document.querySelector('#num-wood')?.textContent === '0' && !document.querySelector('.veil'),
      )
      await ready()
      assert.equal((await read()).state.step, 0)
      await click('config')
      await page.locator('#import').setInputFiles({
        name: 'invalid.json',
        mimeType: 'application/json',
        buffer: Buffer.from('{"wrongGame":true}'),
      })
      await page.getByText('Couldn’t load file').first().waitFor()
      assert.equal((await read()).state.step, 0)
      await page.locator('#import').setInputFiles(path)
      await click('accept')
      await page.waitForFunction(
        () => Number(document.querySelector('#num-wood')?.textContent) > 0 && !document.querySelector('.veil'),
      )
      await ready()
      const loaded = await read()
      assert.deepEqual(loaded.state, saved.state)
      assert.deepEqual(loaded.preferences, saved.preferences)
      await hit()
      await reload()
      const a = await read()
      assert.equal(a.state.stats.hits, saved.state.stats.hits + 1)
      assert.ok(a.state.bag.wood > saved.state.bag.wood)
      await reload()
      assert.deepEqual((await read()).state.bag, a.state.bag)
      await page.evaluate((k) => {
        localStorage.setItem(k + '/backup', localStorage.getItem(k))
        localStorage.setItem(k, 'bad data')
      }, key)
      await reload()
      assert.equal(await number('#num-wood'), a.state.bag.wood)
      await click('config')
      await click('close')
    }
    const files = await page.evaluate(() => {
      const pairs = Object.entries(window.amberAssets)
      return pairs.every(([name, url]) => url.startsWith('blob:') && window.amberAssets[name] === url)
    })
    assert.equal(files, true)
    verify()
    console.log(touch ? 'Touch' : 'Desktop', 'offline checks passed')
  } catch (e) {
    await fail(e)
  } finally {
    await close()
  }
}
