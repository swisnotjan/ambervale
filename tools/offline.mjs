/**
 * Verify the shipped worker under a real, temporary loopback origin. Serve only
 * known files in dist/. Stop the HTTP listener before testing offline navigation.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
}
const known = new Map()
for (const name of fs.readdirSync('dist', { recursive: true })) {
  const file = path.resolve('dist', name)
  if (fs.statSync(file).isFile()) known.set('/valley/' + name.split(path.sep).join('/'), file)
}
const failures = []
let incomplete = true
const server = http.createServer((req, res) => {
  const pathName = new URL(req.url, 'http://127.0.0.1').pathname
  const file = known.get(pathName === '/valley/' ? pathName + 'index.html' : pathName)
  if (!file) {
    failures.push(pathName)
    res.writeHead(404)
    res.end()
    return
  }
  if (incomplete && pathName.endsWith('/music-5.mp3')) {
    res.writeHead(503)
    res.end()
    return
  }
  res.writeHead(200, {
    'Content-Type': mime[path.extname(file)],
    'Content-Length': fs.statSync(file).size,
    'Cache-Control': 'no-cache',
  })
  fs.createReadStream(file).pipe(res)
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const url = 'http://127.0.0.1:' + server.address().port + '/valley/'
const stop = async () => {
  if (!server.listening) return
  const done = once(server, 'close')
  server.close()
  server.closeAllConnections()
  await done
}
const { ctx, page, go, reload, click, verify, fail, imageCheck, read, shot, close } = await play({
  url,
  touch: true,
  size: { width: 375, height: 667 },
  prefix: 'host-offline',
})
try {
  await page.addInitScript(() => {
    const Native = Audio
    window.players = []
    window.Audio = new Proxy(Native, {
      construct(target, args) {
        const el = Reflect.construct(target, args)
        window.players.push(el)
        return el
      },
    })
  })
  await go()
  assert.equal(await page.evaluate(() => navigator.serviceWorker.controller), null)
  await click('config')
  await click('offline')
  await page.getByRole('button', { name: 'Try again', exact: true }).waitFor()
  assert.equal(await page.evaluate(() => navigator.serviceWorker.controller), null)
  incomplete = false
  await page.waitForTimeout(210)
  await click('offline')
  await page.getByText('Ready offline').waitFor()
  await page.waitForFunction(() => navigator.serviceWorker.controller)
  await shot('ready')
  const count = await page.evaluate(async () => {
    const names = (await caches.keys()).filter((k) => k.startsWith('ambervale:'))
    return (await (await caches.open(names[0])).keys()).length
  })
  const extras = ['/valley/ambervale-sw.js', '/valley/share.png', '/valley/.nojekyll']
  assert.equal(count, [...known.keys()].filter((path) => !extras.includes(path)).length)
  await click('close')
  await page.touchscreen.tap(188, 338)
  await page.waitForFunction(() => Number(document.querySelector('#num-wood').textContent) > 0)
  await click('config')
  const saved = await read()
  assert.equal(saved.state.stats.hits, 1)
  await stop()
  await ctx.setOffline(true)
  await reload()
  assert.equal((await read()).state.stats.hits, 1)
  await click('map')
  await imageCheck()
  await click('close')
  await page.waitForFunction(() => window.players[0]?.currentTime > 0.18)
  const data = await page.evaluate(async () => {
    const range = async (value) => {
      const response = await fetch('./audio/music-3.mp3', { headers: { Range: 'bytes=' + value } })
      return [response.status, (await response.arrayBuffer()).byteLength, response.headers.get('Content-Range')]
    }
    const web = await (await fetch('./manifest.webmanifest')).json()
    return {
      start: web.start_url,
      icons: web.icons.map((x) => x.sizes),
      small: await range('12-34'),
      suffix: await range('-16'),
    }
  })
  const bytes = fs.statSync('dist/audio/music-3.mp3').size
  assert.deepEqual(data, {
    start: './',
    icons: ['192x192', '512x512'],
    small: [206, 23, 'bytes 12-34/' + bytes],
    suffix: [206, 16, 'bytes ' + (bytes - 16) + '-' + (bytes - 1) + '/' + bytes],
  })
  // Isolate this deliberately rejected 416 from the game's clean console.
  const probe = await ctx.newPage()
  await probe.goto(url + 'THIRD_PARTY.txt')
  const past = await probe.evaluate(async () => {
    const r = await fetch('./audio/music-3.mp3', { headers: { Range: 'bytes=999999999-' } })
    return [r.status, (await r.arrayBuffer()).byteLength, r.headers.get('Content-Range')]
  })
  assert.deepEqual(past, [416, 0, 'bytes */' + bytes])
  await probe.close()
  await page.bringToFront()
  await page.touchscreen.tap(188, 338)
  await click('config')
  assert.equal((await read()).state.stats.hits, 2)
  await page.getByText('Ready offline').waitFor()
  assert.deepEqual(failures, [])
  verify()
  console.log(
    count,
    'host files, interrupted install and retry, cold offline load, saved progress, music and range responses passed',
  )
} catch (error) {
  await fail(error)
} finally {
  await stop()
  await close()
}
