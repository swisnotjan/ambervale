/**
 * Record the offline game inside a private Chromium page. Only the game tab
 * and its own output bus are captured. No desktop, microphone or user profile.
 * Run after building. Needs FFmpeg on PATH.
 */
import fs from 'node:fs'
import { once } from 'node:events'
import { spawn, spawnSync } from 'node:child_process'
import { performance } from 'node:perf_hooks'
import assert from 'node:assert/strict'
import { play, key } from './browser.mjs'
import { run } from './balance.ts'
import { sail } from './harbor-balance.ts'
import { createGame, invited } from '../src/sim/index.ts'

const trial = process.argv.includes('--trial')
const root = 'private/recording-v2'
fs.mkdirSync(root, { recursive: true })
const [width, height] = [1600, 900]
let state
run('active', 1, (s) => {
  if (s.step === 22) state = structuredClone(s)
})
const sim = createGame(state)
assert.ok(sim.travel('mine'))
const views = ['meadow', 'river', 'snow']

// Use real presentation timestamps. Pick the closest frame for each output time.
async function encode(folder, frames, t0, t1, audio) {
  // Chrome delivers JPEG results asynchronously. Decode them in presentation order.
  frames.sort((a, b) => a.t - b.t)
  const count = Math.floor(30 * (t1 - t0))
  const length = count / 30
  const gaps = frames
    .slice(1)
    .map((v, i) => Math.round((v.t - frames[i].t) * 1e3))
    .sort((a, b) => a - b)
  console.log(
    folder,
    length.toFixed(2) + 's',
    frames.length + ' recorded frames',
    'median/p95/max intervals',
    gaps[Math.floor(gaps.length * 0.5)],
    gaps[Math.floor(gaps.length * 0.95)],
    gaps.at(-1),
  )
  fs.writeFileSync(folder + '/mix.webm', audio)
  fs.writeFileSync(
    folder + '/timeline.json',
    JSON.stringify({ t0, t1, length, frames: frames.map(({ t, id }) => ({ t, id })) }),
  )
  const pipeline = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-y',
      '-loglevel',
      'error',
      '-f',
      'image2pipe',
      '-framerate',
      '30',
      '-c:v',
      'mjpeg',
      '-i',
      'pipe:0',
      '-i',
      folder + '/mix.webm',
      '-map',
      '0:v',
      '-map',
      '1:a',
      '-vf',
      'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709',
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '15',
      '-threads',
      '6',
      '-pix_fmt',
      'yuv420p',
      '-colorspace',
      'bt709',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-af',
      'apad',
      '-t',
      length.toFixed(5),
      '-movflags',
      '+faststart',
      folder + '/take.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'], windowsHide: true },
  )
  const done = once(pipeline, 'close')
  let j = 0
  for (let i = 0; i < count; i++) {
    const t = t0 + i / 30
    while (j + 1 < frames.length && frames[j].t + frames[j + 1].t < 2 * t) j++
    const bytes = frames[j].bytes
    if (!pipeline.stdin.write(bytes)) await once(pipeline.stdin, 'drain')
  }
  pipeline.stdin.end()
  assert.equal((await done)[0], 0)
  return length
}

async function take(name, initial, playScene) {
  const folder = root + '/' + name
  fs.mkdirSync(folder, { recursive: true })
  const { ctx, page, go, click, verify, read, close, imageCheck } = await play({
    size: { width, height },
    prefix: 'record',
  })
  try {
    await page.addInitScript(
      ([k, initial]) => {
        localStorage.setItem(
          k,
          JSON.stringify({ game: 'Ambervale', timestamp: Date.now(), state: initial, preferences: { music: 0 } }),
        )
        const addCompressor = AudioContext.prototype.createDynamicsCompressor
        AudioContext.prototype.createDynamicsCompressor = function () {
          const bus = addCompressor.call(this)
          const dest = this.createMediaStreamDestination()
          bus.connect(dest)
          window.mixContext = this
          window.media = new MediaRecorder(dest.stream, {
            mimeType: 'audio/webm;codecs=opus',
            audioBitsPerSecond: 192000,
          })
          window.moments = []
          window.media.ondataavailable = (event) => window.moments.push(event.data)
          return bus
        }
      },
      [key, initial],
    )
    await go()
    await imageCheck()
    const cdp = await ctx.newCDPSession(page)
    const frames = []
    cdp.on('Page.screencastFrame', (event) => {
      const id = frames.length
      frames.push({ id, t: event.metadata.timestamp, bytes: Buffer.from(event.data, 'base64') })
      void cdp.send('Page.screencastFrameAck', { sessionId: event.sessionId }).catch(() => {})
    })
    await cdp.send('Page.startScreencast', {
      format: 'jpeg',
      quality: 90,
      maxWidth: width,
      maxHeight: height,
      everyNthFrame: 1,
    })
    await page.keyboard.press('Shift')
    await page.waitForFunction(() => window.mixContext?.state === 'running')
    await page.waitForTimeout(454)
    const t0 = await page.evaluate(() => {
      window.media.start()
      window.slowFrames = []
      const start = performance.now()
      let prev = start
      requestAnimationFrame(function tick(t) {
        if (t - prev > 86)
          window.slowFrames.push([Math.round(t - start), Math.round(t - prev), document.body.dataset.place])
        prev = t
        requestAnimationFrame(tick)
      })
      return (performance.timeOrigin + start) / 1000
    })
    const start = performance.now()
    const info = (action) => console.log(((performance.now() - start) / 1000).toFixed(2), action)
    const sleep = (t) => page.waitForTimeout(t)
    const move = (x, y, n = 9) => page.mouse.move(x * width, y * height, { steps: n })
    const hit = async (x, y) => {
      await move(x, y, 3)
      await page.mouse.down()
      await sleep(74)
      await page.mouse.up()
    }
    const press = (key) => page.keyboard.press(key)
    const held = async (seconds) => {
      await page.mouse.down()
      await sleep(seconds * 1e3)
      await page.mouse.up()
    }
    const spark = async () => {
      const point = await page.locator('#precision').boundingBox()
      if (!point) return false
      await page.mouse.click(point.x + point.width / 2, point.y + point.height / 2)
      return true
    }
    const scene = async (index) => {
      await press('Digit' + index)
      await page.waitForFunction(
        (z) => document.body.dataset.place === z && !document.querySelector('.veil'),
        views[index - 3],
      )
      await sleep(356)
    }
    await playScene({ info, sleep, move, hit, press, held, spark, scene, page, click, read })
    const t1 = await page.evaluate(() => {
      window.media.stop()
      return (performance.timeOrigin + performance.now()) / 1000
    })
    await sleep(200)
    console.log(
      'Long animation frames',
      JSON.stringify(await page.evaluate(() => window.slowFrames)).slice(0, 480),
    )
    await cdp.send('Page.stopScreencast')
    const audio = await page.evaluate(async () => {
      const blob = new Blob(window.moments, { type: window.media.mimeType })
      return new Promise((resolve) => {
        const file = new FileReader()
        file.onload = () => resolve(file.result.split(',')[1])
        file.readAsDataURL(blob)
      })
    })
    verify()
    assert.ok(frames.length > 60)
    assert.ok(Math.abs(frames[0].t - t0) < 4)
    await close()
    return encode(folder, frames, t0, t1, Buffer.from(audio, 'base64'))
  } finally {
    await close()
  }
}

const morning = async ({ info, sleep, move, hit, press, held, spark, click, page }) => {
  await sleep(850)
  await move(0.5, 0.53, 10)
  info('first chop')
  await hit(0.5, 0.538)
  await sleep(620)
  await hit(0.489, 0.55)
  await sleep(465)
  await hit(0.508, 0.523)
  await sleep(440)
  await hit(0.496, 0.536)
  await sleep(357)
  if (!(await spark())) await hit(0.504, 0.537)
  await sleep(371)
  if (!(await spark())) await hit(0.491, 0.551)
  await sleep(350)
  await hit(0.502, 0.53)
  await sleep(470)
  await move(0.5, 0.534, 4)
  info('hold')
  await held(2.31)
  await move(0.597, 0.628)
  await move(0.388, 0.676, 12)
  await press('KeyE')
  await sleep(550)
  if (trial) return
  await move(0.5, 0.546)
  let rounds = 0
  while (Number(await page.locator('#num-wood').textContent()) < 28 && rounds++ < 4) {
    await held(2.84)
    await press('KeyQ')
    await press('KeyE')
    await sleep(549)
  }
  await page.waitForSelector('#task.ready')
  info('order')
  await click('task')
  await sleep(1250)
  await click('deliver')
  await sleep(1380)
  await press('KeyC')
  await sleep(830)
  await click('make')
  await sleep(860)
  await click('make')
  await sleep(745)
  await press('KeyB')
  await move(0.64, 0.74)
  await sleep(1560)
  await press('Escape')
  await move(0.5, 0.565)
  await page
    .locator('#bonus:visible')
    .waitFor({ timeout: 3800 })
    .catch(() => {})
  await sleep(503)
  await press('KeyF')
  await sleep(720)
  await press('KeyE')
  await sleep(710)
}
const route = async ({ info, sleep, move, press, held, scene, page, click }) => {
  await sleep(720)
  info('mine')
  await move(0.504, 0.504)
  await held(3.43)
  await sleep(690)
  await press('KeyE')
  await sleep(410)
  info('wheat')
  await scene(3)
  await move(0.456, 0.492)
  await held(1.37)
  await move(0.525, 0.471)
  await held(1.41)
  await sleep(560)
  info('valley')
  await press('KeyM')
  await sleep(1170)
  await click('dest:river')
  await sleep(830)
  await click('go:river')
  await page.waitForFunction(() => document.body.dataset.place === 'river' && !document.querySelector('.veil'))
  await sleep(765)
  info('fishing')
  await move(0.497, 0.5)
  await held(3.39)
  await sleep(840)
  await press('KeyE')
  await sleep(450)
  info('ice')
  await scene(5)
  await move(0.5, 0.494)
  await held(2.76)
  await press('KeyQ')
  await sleep(653)
  await press('KeyE')
  await move(0.597, 0.657)
  await sleep(1290)
}
/** A real scored round, curio collection, final construction and roof change. */
const homecoming = async ({ sleep, press, page, click, info, move }) => {
  const port = (id) => page.locator('[data-port="' + id + '"]').click()
  info('invitation')
  await sleep(716)
  await press('KeyV')
  await sleep(678)
  await click('play-friend')
  await page.waitForSelector('#outing:visible')
  await sleep(1040)
  for (let n = 0; n < 16; n++) {
    const current = page.locator('.spot.glow')
    await current.waitFor()
    const id = await current.getAttribute('data-target')
    const b = await current.boundingBox()
    await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.5, { steps: 5 })
    if (n % 8 === 0) await page.mouse.down()
    if (n % 8 === 7) await page.mouse.up()
    await page.waitForFunction(
      (id) => !document.querySelector('[data-target="' + id + '"]')?.classList.contains('glow'),
      id,
    )
    await sleep(181)
  }
  await page.locator('.outing-won').waitFor()
  await sleep(1265)
  await press('Escape')
  await page.waitForSelector('#outing', { state: 'hidden' })
  await sleep(435)
  info('curios')
  await click('bag')
  await sleep(471)
  await click('cabinet')
  await sleep(875)
  await click('curio:24')
  await sleep(997)
  await click('close')
  await sleep(517)
  info('construction')
  await click('task')
  await sleep(1300)
  await click('prepare')
  await sleep(1268)
  await click('ship')
  await page.waitForSelector('#port:visible')
  await sleep(2385)
  await port('overview')
  await sleep(1968)
  info('the mill')
  await port('visit:meadow')
  await sleep(1206)
  await port('paint')
  await sleep(785)
  await port('color:4')
  await sleep(1121)
  await port('overview')
  await sleep(1094)
  info('lighthouse')
  await port('lights')
  await sleep(556)
  await port('preview:moon')
  await sleep(1030)
  await port('preview:aurora')
  await sleep(1245)
  await port('preview:lanterns')
  await sleep(723)
  await move(0.41, 0.44, 5)
  await page.mouse.down()
  await move(0.606, 0.42, 58)
  await page.mouse.up()
  await sleep(2078)
}
function homeSave() {
  let last
  sail('active', 117, 'rotate', 0, (game, phase) => {
    if (phase === 'gathered' && game.harbor.focus === 'snow' && game.harbor.docks.snow.loads === 24)
      last = structuredClone(game)
  })
  const g = createGame(last)
  assert(g.travel('meadow'))
  g.greet()
  assert(invited(g.s))
  assert(g.repaint('forest', 0) && g.repaint('mine', 3) && g.repaint('river', 5))
  return g.s
}
const edit = process.argv.includes('--edit') && !trial
const previous = (name) => JSON.parse(fs.readFileSync(root + '/' + name + '/timeline.json', 'utf8')).length
const lastOnly = process.argv.includes('--home')
const one = edit || lastOnly ? previous('dawn') : await take(trial ? 'sample' : 'dawn', createGame().s, morning)
if (!trial) {
  const two = edit || lastOnly ? previous('route') : await take('route', sim.s, route)
  const three = edit ? previous('harbor') : await take('harbor', homeSave(), homecoming)
  // Use one existing Sound recording across the three real captures.
  const length = one + two + three
  const graph = [
    '[0:v]fade=t=out:st=' + (one - 0.29).toFixed(3) + ':d=.28[v0]',
    '[1:v]fade=t=in:st=0:d=.24,fade=t=out:st=' + (two - 0.56).toFixed(3) + ':d=.55[v1]',
    '[0:a]afade=t=out:st=' + (one - 0.32).toFixed(3) + ':d=.31[a0]',
    '[1:a]afade=t=in:st=0:d=.23,afade=t=out:st=' + (two - 0.58).toFixed(3) + ':d=.55[a1]',
    '[2:v]fade=t=in:st=0:d=.24,fade=t=out:st=' + (three - 0.74).toFixed(3) + ':d=.71[v2]',
    '[2:a]afade=t=in:st=0:d=.23,afade=t=out:st=' + (three - 0.77).toFixed(3) + ':d=.73[a2]',
    '[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[video][sounds]',
    '[3:a]atrim=duration=' +
      length.toFixed(3) +
      ',volume=.34,afade=t=out:st=' +
      (length - 2.4).toFixed(3) +
      ':d=2.3[theme]',
    '[sounds][theme]amix=inputs=2:duration=first:normalize=0,volume=4dB,alimiter=limit=0.86:level=false:latency=true[audio]',
  ]
    .join(';')
    .replaceAll(':d=.', ':d=0.')
  const r = spawnSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-y',
      '-loglevel',
      'error',
      '-i',
      root + '/dawn/take.mp4',
      '-i',
      root + '/route/take.mp4',
      '-i',
      root + '/harbor/take.mp4',
      '-i',
      'public/audio/music-1.mp3',
      '-filter_complex',
      graph,
      '-map',
      '[video]',
      '-map',
      '[audio]',
      '-c:v',
      'libx264',
      '-crf',
      '20',
      '-preset',
      'medium',
      '-threads',
      '6',
      '-pix_fmt',
      'yuv420p',
      '-colorspace',
      'bt709',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-movflags',
      '+faststart',
      'Ambervale-preview.mp4',
    ],
    { windowsHide: true, stdio: 'inherit' },
  )
  assert.equal(r.status, 0)
  console.log('Ambervale-preview.mp4', length.toFixed(2) + 's')
}
