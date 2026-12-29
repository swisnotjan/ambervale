/**
 * Audit the release DOM in an isolated browser. This covers machine-testable
 * conditions only. The canvas, gradients, artwork and target motion also
 * need visual and keyboard review. No audit code ships in the game.
 */
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { sail } from './harbor-balance.ts'
import { play } from './browser.mjs'
const touch = process.argv.includes('--touch')
const { go, page, verify, close, click, fail } = await play({
  touch,
  size: touch ? { width: 375, height: 667 } : { width: 1280, height: 800 },
  prefix: 'access',
})
const problems = new Map()
const seen = []
const press = (k) => page.keyboard.press(k)
const check = async (name) => {
  await page.waitForTimeout(330)
  const rows = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    })
    return result.violations.flatMap((v) =>
      v.nodes.map((n) => ({
        id: v.id,
        impact: v.impact,
        target: n.target.join(' '),
        explanation: n.failureSummary,
        element: n.html.slice(0, 200),
      })),
    )
  })
  for (const row of rows) {
    const id = row.id + ' / ' + row.target
    if (!problems.has(id)) problems.set(id, { ...row, views: [] })
    problems.get(id).views.push(name)
  }
  seen.push(name)
}
const scan = async (id) => {
  await click(id)
  await check(id)
}
try {
  await go()
  await page.addScriptTag({ path: createRequire(import.meta.url).resolve('axe-core/axe.min.js') })
  await check('arrival')
  for (const menu of ['bag', 'tools', 'perks', 'craft', 'orders', 'map', 'config']) {
    await scan(menu)
    if (menu === 'config') await scan('guide')
    await click('close')
  }
  await press('KeyH')
  await check('photo')
  await press('Escape')
  const s = sail('active', 117, 'rotate', 1).s
  await click('config')
  const save = { game: 'Ambervale', timestamp: Date.now(), state: s, preferences: { motion: false } }
  await page
    .locator('#import')
    .setInputFiles({ name: 'board.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(save)) })
  await click('accept')
  await page.waitForFunction(() => !document.querySelector('.veil') && document.querySelector('#panel').hidden)
  await check('returned')
  for (const menu of ['bag', 'tools', 'perks', 'craft', 'orders']) {
    await click(menu)
    await check('advanced-' + menu)
    if (menu === 'bag') await scan('cabinet')
    if (menu === 'orders') await scan('order:0')
    await click('close')
  }
  await click('bag')
  await scan('award')
  await click('close')
  await press('KeyP')
  await page.waitForSelector('#port:visible')
  await check('island')
  await page.locator('[data-port="lights"]').click()
  await check('lighthouse')
  await page.locator('[data-port="preview:blossom"]').click()
  await check('unlock')
  await page.locator('[data-port="preview:lanterns"]').click()
  await check('later-voyages')
  await press('Escape')
  await page.locator('[data-port="visit:forest"]').click()
  await page.locator('[data-port="paint"]').click()
  await check('color')
  await press('KeyP')
  await page.waitForSelector('#port', { state: 'hidden' })
  await press('KeyV')
  await click('play-friend')
  await page.waitForSelector('#outing:visible')
  await check('play')
  await press('Escape')
  verify()
  const file = 'qa/checks/access-' + (touch ? 'phone' : 'desktop') + '.json'
  fs.writeFileSync(file, JSON.stringify([...problems.values()], null, 2))
  const counts = {}
  for (const issue of problems.values()) counts[issue.id] = (counts[issue.id] ?? 0) + 1
  console.log('Checked', seen.length, 'states on', touch ? 'phone' : 'desktop', '· distinct findings', counts)
  if (problems.size) process.exitCode = 1
} catch (err) {
  await fail(err)
} finally {
  await close()
}
