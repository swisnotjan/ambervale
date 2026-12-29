/** Keyboard-only navigation on the release build. Exercise a late game state with normal recipes. */
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'

let state
run('collector', 21, (s) => {
  if (s.step === 29) state = structuredClone(s)
})
const save = { game: 'Ambervale', timestamp: Date.now(), state, preferences: {} }
const issues = []
for (const size of [
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 1024, height: 690 },
]) {
  const { page, go, verify, fail, close } = await play({ size, prefix: 'keys-' + size.width })
  const press = (k) => page.keyboard.press(k)
  const panel = page.locator('#panel')
  const checkLabels = async (parent) => {
    const missing = await page
      .locator(parent + ' button:visible')
      .evaluateAll((elements) =>
        elements
          .filter(
            (el) =>
              !/[a-zа-яё]/i.test((el.getAttribute('aria-label') || el.innerText).trim()) &&
              !/^×\d+$/.test(el.innerText),
          )
          .map((el) => el.dataset.do),
      )
    if (missing.length) issues.push([size.width, 'name', parent, missing])
  }
  const audit = async (code) => {
    await press(code)
    await panel.waitFor()
    const name = await panel.getAttribute('data-page')
    await checkLabels('#panel')
    assert.equal(await panel.evaluate((el) => !el.inert && el.contains(document.activeElement)), true)
    if (name === 'map') {
      // Pin positions must be usable while the panorama is still downloading.
      const bounds = await panel.locator('.panorama').evaluate((image) => {
        image.removeAttribute('src')
        return image.getBoundingClientRect().height
      })
      if (bounds < 90) issues.push([size.width, 'map awaiting image', bounds])
    }
    const modal = (await panel.getAttribute('aria-modal')) === 'true'
    if (modal) {
      if (name === 'config') {
        // A scroll event can arrive just after Tab has focused the last
        // control. The disappearing arrow must not take focus with it.
        const test = await panel.evaluate(async (root) => {
          const area = root.querySelector('.scroll')
          const arrow = root.querySelector('.more-content')
          const settle = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
          const previous = area.style.maxHeight
          area.style.maxHeight = '276px'
          await settle()
          if (arrow.hidden) return 'hidden early'
          arrow.focus({ preventScroll: true })
          area.scrollTop = area.scrollHeight
          await settle()
          const result =
            arrow.hidden && root.contains(document.activeElement)
              ? true
              : {
                  hidden: arrow.hidden,
                  active: document.activeElement?.outerHTML.slice(0, 55),
                  height: area.clientHeight,
                  content: area.scrollHeight,
                  y: area.scrollTop,
                }
          area.style.maxHeight = previous
          area.scrollTop = 0
          area.focus({ preventScroll: true })
          await settle()
          return result
        })
        if (test !== true) issues.push([size.width, 'config arrow focus', test])
      }
      const ids = new Set()
      const number = await panel.locator('button:enabled:visible:not([tabindex="-1"]),input:visible').count()
      for (let n = 0; n < number + 2; n++) {
        await press('Tab')
        const item = await page.evaluate(() => {
          const el = document.activeElement,
            root = document.getElementById('panel')
          const r = el.getBoundingClientRect()
          const front = document.elementFromPoint(r.left + r.width * 0.5, r.top + r.height * 0.5)
          return {
            id: el.dataset.do ?? el.dataset.range ?? el.id ?? el.className,
            tab: root.contains(el),
            seen: el.contains(front),
            cover: el.contains(front) ? '' : front?.className,
          }
        })
        if (!item.tab || !item.seen) issues.push([size.width, name, n, item])
        ids.add(item.id)
      }
      if (!ids.size) throw Error('No controls for ' + name)
      await press('Shift+Tab')
      assert.equal(await panel.evaluate((el) => el.contains(document.activeElement)), true)
    }
    await press('Escape')
    await panel.waitFor({ state: 'hidden' })
  }
  try {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(([k, save]) => localStorage.setItem(k, JSON.stringify(save)), [key, save])
    await go()
    assert.equal(await panel.evaluate((el) => el.hidden && !el.inert && !el.childElementCount), true)
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('still')), true)
    await checkLabels('#hud')
    for (const code of ['KeyB', 'KeyT', 'KeyC', 'KeyK', 'KeyJ', 'KeyM', 'Escape', 'F1']) await audit(code)
    await press('KeyV')
    await press('Escape')
    await press('Escape')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'world')
    verify()
    console.log(size.width, 'modal focus, Tab, reverse Tab, hotkeys and reduced motion checked')
  } catch (error) {
    await fail(error)
  } finally {
    await close()
  }
}
console.log('Controls to check:', JSON.stringify(issues))
if (issues.length) process.exitCode = 1
