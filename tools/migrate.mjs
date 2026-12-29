/**
 * Upgrade a real 1.0 or 2.0 web game in place, including the offline
 * edition. Supply its Ambervale-web.zip and optionally a matching save.
 * The loopback server only returns entries from the two release manifests.
 */
import http from 'node:http'
import fs from 'node:fs'
import { once } from 'node:events'
import path from 'node:path'
import { unzipSync } from 'fflate'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'
const archive = process.argv[2] ?? 'private/legacy/launch-web.zip'
const saveFile = process.argv[3]
const launch = unzipSync(fs.readFileSync(archive))
const next = Object.fromEntries(
  fs
    .readdirSync('dist', { recursive: true })
    .filter((name) => fs.statSync(path.join('dist', name)).isFile())
    .map((name) => [name.split(path.sep).join('/'), fs.readFileSync(path.join('dist', name))]),
)
assert(launch['ambervale-sw.js'] && next['ambervale-sw.js'])
const entries = (f) => new TextDecoder().decode(f['ambervale-sw.js']).match(/revision="(\w+)"/)[1]
const oldID = entries(launch),
  newID = entries(next)
assert.notEqual(oldID, newID)
const priorLanguage = JSON.parse(new TextDecoder().decode(launch['manifest.webmanifest'])).lang
assert(['ru', 'en'].includes(priorLanguage))
const type = {
  '.html': 'text/html; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.mp3': 'audio/mpeg',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}
let live = launch,
  partial = false
const scope = '/ambervale/'
const server = http.createServer((req, res) => {
  const name = new URL(req.url, 'http://127.0.0.1').pathname
  if (name === '/probe') {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end('<!doctype html><link rel="icon" href="data:,"><title>Release check</title>')
    return
  }
  const rel = name.slice(scope.length) || 'index.html'
  if (!name.startsWith(scope) || !Object.hasOwn(live, rel)) {
    res.writeHead(404)
    res.end()
    return
  }
  if (partial && rel.endsWith('art/light-moon.webp')) {
    res.writeHead(503)
    res.end()
    return
  }
  const file = live[rel]
  res.writeHead(200, {
    'Content-Type': type[path.extname(rel)],
    'Cache-Control': 'no-store',
    'Content-Length': file.byteLength,
  })
  res.end(file)
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const host = 'http://127.0.0.1:' + server.address().port
const url = host + scope
const { ctx, page, go, click, read, verify, reload, fail, close, shot, imageCheck } = await play({
  url,
  prefix: 'upgrade',
})
const worker = () =>
  page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration()
    return {
      active: reg?.active?.state,
      waiting: reg?.waiting?.state,
      buckets: (await caches.keys()).filter((k) => k.startsWith('ambervale:')),
    }
  })
const install = () =>
  page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration()
    await reg.update()
    const w = reg.installing ?? reg.waiting
    if (!w) return 'none'
    return await new Promise((resolve) => {
      const finish = () => {
        if (w.state !== 'installing') resolve(w.state)
      }
      w.addEventListener('statechange', finish)
      finish()
    })
  })
try {
  await go()
  assert.equal(await page.locator('html').getAttribute('lang'), priorLanguage)
  assert(!(await page.evaluate(() => window.game)))
  await click('config')
  await click('offline')
  await page.waitForFunction(() => navigator.serviceWorker.controller)
  assert((await worker()).buckets.some((k) => k.endsWith(oldID)))
  if (saveFile) {
    await page.locator('#import').setInputFiles(saveFile)
    await click('accept')
    await page.waitForFunction(() => document.querySelector('#panel').hidden && !document.querySelector('.veil'))
  } else {
    await click('close')
    await page.keyboard.down('Space')
    await page.waitForFunction(() => Number(document.getElementById('num-wood').textContent) > 9)
    await page.keyboard.up('Space')
    await click('task')
    await click('deliver')
    await click('close')
  }
  const before = await read()
  assert(before.state.step >= 1)
  assert.equal(before.state.edition, priorLanguage === 'ru' ? undefined : 2)
  await shot('launch')
  live = next
  partial = true
  assert.equal(await install(), 'redundant')
  assert.equal((await worker()).active, 'activated')
  await ctx.setOffline(true)
  await reload()
  assert.equal(await page.locator('html').getAttribute('lang'), priorLanguage)
  assert.deepEqual((await read()).state.bag, before.state.bag)
  await ctx.setOffline(false)
  partial = false
  assert.equal(await install(), 'installed')
  assert.equal((await worker()).waiting, 'installed')
  await page.goto(host + '/probe')
  await page.waitForFunction(async (url) => {
    const reg = await navigator.serviceWorker.getRegistration(url)
    return reg?.active?.state === 'activated' && !reg.waiting && !reg.installing
  }, url)
  await ctx.setOffline(true)
  await go()
  await imageCheck()
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  assert.deepEqual(
    (await worker()).buckets.map((k) => k.split(':').at(-1)),
    [newID],
  )
  await shot('arrival')
  await click('config')
  await click('toggle:numbers')
  await click('toggle:numbers')
  await click('close')
  const after = await read()
  assert.equal(after.state.edition, 2)
  assert.equal(after.state.harbor.lens, before.state.harbor?.lens ?? 'day')
  assert.deepEqual(after.state.harbor.collection, before.state.harbor?.collection ?? ['day'])
  if (priorLanguage === 'en') {
    for (const key of ['curios', 'gilding', 'bonds', 'contracts', 'nodes'])
      assert.deepEqual(after.state[key], before.state[key], key)
    assert.deepEqual(after.state.harbor.docks, before.state.harbor.docks)
    assert.equal(after.state.harbor.focus, before.state.harbor.focus)
  }
  for (const key of ['step', 'zone', 'coins', 'xp', 'deliveries', 'tools', 'friends']) {
    assert.deepEqual(after.state[key], before.state[key], key)
  }
  for (const key of ['bag', 'found', 'perks']) {
    for (const [id, n] of Object.entries(before.state[key])) assert.equal(after.state[key][id], n, id)
  }
  assert.equal(after.state.stats.hits, before.state.stats.hits)
  await click('orders')
  await imageCheck()
  assert(!/[а-яё]/i.test(await page.locator('#panel').innerText()))
  await shot('orders')
  await click('close')
  await page.keyboard.press('Space')
  await click('config')
  await reload()
  assert.equal((await read()).state.stats.hits, before.state.stats.hits + 1)
  verify()
  console.log(
    'Offline upgrade passed',
    oldID,
    'to',
    newID,
    'order',
    after.state.step,
    'hits',
    after.state.stats.hits,
  )
} catch (err) {
  await fail(err)
} finally {
  await close()
  server.close()
  server.closeAllConnections()
}
