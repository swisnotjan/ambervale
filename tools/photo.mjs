/** Camera input, actual downloaded PNG and a round trip to harvesting. */
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { play } from './browser.mjs'

const engine = process.env.ENGINE ?? 'chromium'
for (const touch of [false, true]) {
  const mode = engine + (touch ? '-photo-touch' : '-photo')
  const { ctx, page, go, click, read, verify, shot, fail, close } = await play({
    touch,
    prefix: mode,
    size: touch ? { width: 360, height: 720 } : { width: 1320, height: 840 },
  })
  const press = (k) => page.keyboard.press(k)
  const tool = (id) => page.locator('[data-photo="' + id + '"]')
  const tap = (id) => (touch ? tool(id).tap() : tool(id).click())
  const zoom = async () => parseInt(await tool('reset').textContent())
  const image = async (name) => {
    const event = page.waitForEvent('download')
    await tap('capture')
    const file = await event
    assert.match(file.suggestedFilename(), /^Ambervale-forest-.*\.png$/)
    const saved = 'qa/checks/' + mode + '-' + name + '.png'
    await file.saveAs(saved)
    const frame = sharp(saved)
    const info = await frame.metadata()
    const canvas = await page.locator('#world').evaluate((el) => [el.width, el.height])
    assert.deepEqual([info.width, info.height], canvas)
    const stats = await frame.stats()
    assert.ok(stats.entropy > 4 && stats.channels[0].stdev > 22)
    return saved
  }
  try {
    await go()
    await click('config')
    if (touch) await click('quality:low')
    await click('photo')
    await page.locator('#photo:visible').waitFor()
    await page.waitForTimeout(475)
    assert.equal(await zoom(), 100)
    assert.equal(await page.locator('#hud').isVisible(), false)
    await shot('controls')
    await image('clean')
    if (touch && engine === 'chromium') {
      const cdp = await ctx.newCDPSession(page)
      const input = (type, points) =>
        cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
      await input('touchStart', [
        [142, 275],
        [220, 275],
      ])
      await input('touchMove', [
        [120, 275],
        [242, 275],
      ])
      await input('touchMove', [
        [86, 275],
        [277, 275],
      ])
      await input('touchEnd', [])
      await page.waitForTimeout(212)
      assert.ok((await zoom()) > 163)
      await input('touchStart', [[145, 300]])
      await input('touchMove', [[280, 180]])
      await input('touchEnd', [])
    } else if (!touch) {
      await page.mouse.move(455, 420)
      await page.mouse.wheel(0, -242)
      await page.waitForFunction(() => parseInt(document.querySelector('[data-photo=reset]').textContent) > 100)
      await tap('in')
      await tap('in')
      await page.mouse.move(400, 430)
      await page.mouse.down()
      await page.mouse.move(932, 382, { steps: 9 })
      await page.mouse.up()
    } else {
      await tap('in')
      await tap('in')
    }
    await press('Space')
    await press('KeyB')
    assert.ok((await zoom()) > 130)
    await shot('zoomed')
    await image('closer')
    await tap('reset')
    assert.equal(await zoom(), 100)
    await page.waitForFunction(() => document.querySelector('#photo').classList.contains('quiet'))
    if (touch) await page.touchscreen.tap(185, 370)
    else await page.mouse.move(327, 325)
    await page.waitForFunction(() => !document.querySelector('#photo').classList.contains('quiet'))
    await tap('exit')
    await page.locator('#hud:visible').waitFor()
    assert.equal((await read()).state.stats.hits, 0)
    await press('KeyH')
    await press('Equal')
    await press('ArrowRight')
    assert.equal(await zoom(), 125)
    await press('Escape')
    await press('Space')
    await page.waitForFunction(() => Number(document.querySelector('#num-wood').textContent) > 0)
    await click('config')
    assert.equal((await read()).state.stats.hits, 1)
    verify()
    console.log(mode, 'zoom, pan, two PNG files, idle controls, shortcuts and return to chopping passed')
  } catch (error) {
    await fail(error)
  } finally {
    await close()
  }
}
