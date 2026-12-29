/**
 * Continue a real completed campaign from the JSON export. No changes to the game state
 * outside the normal controls. Advance RAF at 90ms/frame to run the long achievement test.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { play } from './browser.mjs'

const source =
  process.argv[2] ??
  ['qa/fast/session.json', 'qa/campaign/session.json', 'qa/touch-run/last.json'].find(
    (f) => fs.existsSync(f) && JSON.parse(fs.readFileSync(f)).state?.step === 30,
  )
assert.ok(source, 'Finish a campaign first, or pass a completed JSON save file')
const out = process.env.QA_OUT ?? 'qa/postgame'
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(out + '/run.log', '')
const log = (...args) => {
  const line = [new Date().toISOString().slice(11, 19), ...args].join(' ')
  fs.appendFileSync(out + '/run.log', line + '\n')
  console.log(line)
}

const { page, go, click, read, verify, reload, fail, close } = await play({
  debug: true,
  prefix: 'postgame',
  size: { width: 1060, height: 738 },
})
const zones = ['forest', 'mine', 'meadow', 'river', 'snow']
const raw = [
  ['wood', 'resin', 'amber', 'berry'],
  ['stone', 'ore', 'ruby', 'mushroom'],
  ['wheat', 'flax', 'honey', 'clover'],
  ['fish', 'reed', 'pearl', 'lotus'],
  ['ice', 'silver', 'opal', 'frost'],
]
const zoneOf = (k) => zones[raw.findIndex((a) => a.includes(k))]
const classic = { tempo: 5, yield: 6, find: 6, finish: 6, luck: 5, bloom: 4, magnet: 4 }
const caps = { ...classic, twins: 10, seeker: 10, wild: 10 }
const press = (key) => page.keyboard.press(key)
const wait = (f) => page.waitForFunction(f)
const ready = () => wait(() => window.game.playing && window.game.world.ready && !window.game.busy)
const exit = async () => {
  await press('Escape')
  await ready()
}
const view = () =>
  page.evaluate(() => {
    const g = window.game,
      s = g.sim.s
    return {
      z: s.zone,
      points: s.points,
      perks: s.perks,
      xp: s.xp,
      level: g.sim.level().level,
      coins: s.coins,
      items: Object.values(s.found).filter((v) => v > 0).length,
      rank: s.tools,
      need: g.sim.toolCost(s.zone),
      friends: s.friends,
      bag: s.bag,
      stats: s.stats,
      delivery: s.deliveries,
      contracts: s.contracts,
    }
  })
const travel = async (z) => {
  const v = await view()
  if (v.z !== z) await press('Digit' + (zones.indexOf(z) + 1))
  await page.waitForFunction((z) => window.game.sim.s.zone === z && !window.game.busy, z)
  await ready()
  if (!v.friends[z]) {
    await wait(() => window.game.elapsed >= window.game.petDelay)
    await press('KeyV')
    await page.waitForFunction((z) => window.game.sim.s.friends[z], z)
    log('Greeting in', z)
  }
}
const remember = async (label) => {
  const v = await view()
  log(
    label,
    'level',
    v.level,
    'xp',
    v.xp,
    'coins',
    v.coins,
    'tools',
    Object.values(v.rank).join('/'),
    'deliveries',
    v.delivery,
    'hits',
    v.stats.hits,
  )
  const data = await read()
  if (data) fs.writeFileSync(out + '/session.json', JSON.stringify(data))
}
const train = async () => {
  const v = await view()
  if (!v.points) return
  await press('KeyK')
  for (let n = v.points; n > 0; n--) {
    const key = Object.keys(caps).find((k) => v.perks[k] < caps[k])
    assert.ok(key)
    await click('skill:' + key)
    v.perks[key]++
  }
  await exit()
  assert.equal((await view()).points, 0)
  await remember('Skill points spent')
}
const harvest = async (z, goal) => {
  await travel(z)
  const first = (await view()).stats.hits
  await page.keyboard.down('Space')
  for (let i = 0; i < 650; i++) {
    await page.waitForTimeout(100)
    const { spark, special, hits } = await page.evaluate(() => ({
      spark: !!window.game.mark,
      special: window.game.world.plant,
      hits: window.game.sim.s.stats.hits,
    }))
    if (special) await press('KeyF')
    if (spark) await press('KeyQ')
    if (hits - first >= 360 || goal(await view())) break
  }
  await page.keyboard.up('Space')
  await press('KeyE')
  await page.waitForTimeout(128)
  const after = (await view()).stats.hits
  assert.ok(after > first, 'No hits during harvesting')
  await train()
}
const fulfill = async (slot) => {
  const before = await view()
  await press('KeyJ')
  await click('order:0')
  if (slot) await click('order:' + slot)
  const { needs, batches } = await page.evaluate(() => window.game.book.bill)
  const next = Object.keys(needs)[0]
  if (next) {
    await exit()
    await harvest(zoneOf(next), (v) => v.bag[next] >= before.bag[next] + needs[next])
    return
  }
  if (batches.length) await click('prepare')
  await click('deliver')
  await page.waitForFunction((n) => window.game.sim.s.deliveries === n + 1, before.delivery)
  await exit()
  await remember('Delivered: ' + before.contracts[slot].title)
}
try {
  await page.addInitScript(() => {
    const native = window.requestAnimationFrame.bind(window)
    let now = 0,
      last = null
    window.requestAnimationFrame = (cb) =>
      native((t) => {
        if (last !== t) {
          last = t
          now += 90
        }
        cb(now)
      })
  })
  await go()
  await click('config')
  await page.locator('#import').setInputFiles(source)
  await click('accept')
  await wait(() => window.game.sim.s.step === 30 && !window.game.book.page)
  await ready()
  if ((await read()).preferences.continuous) {
    await click('config')
    await click('toggle:continuous')
    await exit()
  }
  await remember('Resumed ' + source)
  for (const z of zones) await travel(z)
  await train()
  for (let n = 0; n < 110; n++) {
    const v = await view()
    if (v.delivery >= 25) break
    // Alternate between raw materials, crafting and rarities. Choose a ready job when possible.
    const options = [v.delivery % 3, (v.delivery + 1) % 3, (v.delivery + 2) % 3]
    const slot =
      options.find((i) => Object.entries(v.contracts[i].cost).every(([k, n]) => v.bag[k] >= n)) ?? options[0]
    await fulfill(slot)
  }
  assert.ok((await view()).delivery >= 25)
  await train()
  for (const z of zones) {
    await travel(z)
    const enough = (v) => v.coins >= v.need.coins && Object.entries(v.need.cost).every(([k, n]) => v.bag[k] >= n)
    for (let n = 0; n < 80; n++) {
      const v = await view()
      if (!v.need) break
      if (!enough(v)) {
        await harvest(z, enough)
        continue
      }
      await press('KeyT')
      await click('upgrade:' + z)
      await exit()
      assert.equal((await view()).rank[z], v.rank[z] + 1)
      await remember('Improved ' + z)
    }
    assert.equal((await view()).rank[z], 8)
  }
  for (let n = 0; n < 55; n++) {
    const v = await view()
    if (v.level >= 37) break
    await harvest(zones[n % 5], (s) => s.level > v.level)
    await remember('Mastery practice')
  }
  await train()
  await remember('Mastered')
  await reload()
  await ready()
  const v = await view()
  assert.ok(v.items >= 35)
  for (const [id, n] of Object.entries(classic)) assert.equal(v.perks[id], n)
  assert.ok(v.level >= 37)
  await press('KeyJ')
  await click('order:0')
  await page.getByText('Lights in every region').waitFor()
  await click('toggle:garlands')
  assert.equal(await page.evaluate(() => window.game.world.festival.visible), false)
  await click('toggle:garlands')
  assert.equal(await page.evaluate(() => window.game.world.festival.visible), true)
  await exit()
  await press('KeyB')
  await click('award')
  assert.equal(await page.locator('.friends .slot.met').count(), 5)
  assert.equal(await page.locator('.trophy:nth-child(-n+11).done').count(), 11)
  await page.screenshot({ path: out + '/trophies.png' })
  await click('end')
  await wait(() => window.game.book.page === 'end')
  await page.screenshot({ path: out + '/end.png' })
  await click('close')
  await ready()
  await remember('COMPLETE · 25 requests, 5 friends, level 37+, 5 tools, all 11 original milestones')
  verify()
} catch (e) {
  await remember('Error').catch(() => {})
  log('FAIL', e.stack?.slice(0, 1200))
  await fail(e)
} finally {
  await close()
}
