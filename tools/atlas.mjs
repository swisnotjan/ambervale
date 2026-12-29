import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
await mkdir('qa', { recursive: true })
await mkdir('public/art', { recursive: true })
const sheets = {
  curios:
    'relic-cap relic-acorn relic-ocarina relic-round relic-carving relic-geode relic-lamp relic-beetle relic-fossil relic-canary relic-poppy relic-wreath relic-pot relic-bee relic-mill relic-conch',
  harbor:
    'relic-decoy relic-helm relic-vase relic-bottle relic-snowman relic-flake relic-bear relic-astrolabe relic-globe lodge forge bakery wharf dome harbor voyage',
  guild: 'crate anchor pie oil bell wagon sail feast orrery winch cabinet axe-4 pick-4 sickle-4 rod-4 hammer-4',
  hud: 'bag tools craft perks orders map coin xp axe pick sickle rod hammer forest mine meadow',
  raw: 'wood resin amber berry stone ore ruby mushroom wheat flax honey clover fish reed pearl lotus',
  goods: 'ice silver opal frost board glue brick ingot flour cloth rope meal glass wire gear lantern',
  story: 'lens compass beacon tower river snow sun moon mira bart lada savva veya gift key home',
  visitors:
    'squirrel mouse hen duck hare fieldbook axe-2 pick-2 sickle-2 rod-2 hammer-2 axe-3 pick-3 sickle-3 rod-3 hammer-3',
}
const sprites = []
for (const [id, names] of Object.entries(sheets)) {
  const src = sharp('art-source/' + id + '.png').ensureAlpha()
  const { width: w, height: h } = await src.metadata()
  const a = await src.clone().extractChannel(3).raw().toBuffer()
  for (const [i, name] of names.split(' ').entries()) {
    const x = i % 4,
      y = i >> 2,
      cw = w / 4,
      ch = h / 4
    function margin(pos, hor) {
      const size = hor ? cw : ch,
        other = hor ? ch : cw
      let record = Infinity,
        split = Math.round(pos * size)
      if (!pos || pos === 4) return split
      for (let j = Math.round(size * (pos - 0.115)); j <= size * (pos + 0.115); j++) {
        let visible = 0
        for (let l = Math.ceil(((hor ? y : x) + 0.125) * other); l < ((hor ? y : x) + 0.875) * other; l++) {
          if (a[hor ? l * w + j : j * w + l] > 80) visible++
        }
        let score = visible * 3 + Math.abs(pos * size - j) * 0.08
        if (score < record) {
          record = score
          split = j
        }
      }
      return split
    }
    const l = margin(x, true),
      t = margin(y, false),
      r = margin(x + 1, true),
      b = margin(y + 1, false)
    let L = r,
      R = l,
      T = b,
      B = t
    for (let v = t; v < b; v++)
      for (let u = l; u < r; u++)
        if (a[v * w + u] > 130) {
          L = Math.min(L, u)
          R = Math.max(R, u)
          T = Math.min(T, v)
          B = Math.max(B, v)
        }
    const left = Math.max(L - 2, l),
      top = Math.max(T - 2, t)
    const width = Math.min(r, R + 3) - left,
      height = Math.min(b, B + 3) - top
    const pic = src
      .clone()
      .extract({ left, top, width, height })
      .resize(160, 160, { fit: 'contain', background: '#0000' })
    await pic
      .clone()
      .webp({ quality: 92, alphaQuality: 96 })
      .toFile('public/art/' + name + '.webp')
    sprites.push({
      left: (i % 4) * 84 + (Object.keys(sheets).indexOf(id) % 2) * 336,
      top: (i >> 2) * 84 + Math.floor(Object.keys(sheets).indexOf(id) / 2) * 336,
      input: await sharp('public/art/' + name + '.webp')
        .resize(80)
        .png()
        .toBuffer(),
    })
  }
}
await sharp({
  create: {
    width: 672,
    height: 336 * Math.ceil(Object.keys(sheets).length / 2),
    channels: 3,
    background: '#433024',
  },
})
  .composite(sprites)
  .png()
  .toFile('qa/atlas.png')
// The lighthouse collection uses six wider, circular frames.
const lenses = sharp('art-source/lights.png')
const meta = await lenses.metadata()
const cell = Math.round(meta.width / 3)
if (Math.abs(meta.height / 2 - cell) > 2) throw Error('Expected three by two lens atlas')
for (const [i, id] of ['day', 'blossom', 'sunset', 'moon', 'aurora', 'lanterns'].entries()) {
  await lenses
    .clone()
    .extract({ left: cell * (i % 3), top: cell * Math.floor(i / 3), width: cell, height: cell })
    .resize(160)
    .webp({ quality: 95, alphaQuality: 98 })
    .toFile('public/art/light-' + id + '.webp')
}
const strips = sharp('art-source/chapters.png')
const { width, height } = await strips.metadata()
for (const [i, name] of ['forest', 'mine', 'meadow', 'river', 'snow'].entries()) {
  const top = Math.round((i * height) / 5) + 2
  const bottom = Math.round(((i + 1) * height) / 5) - 2
  await strips
    .clone()
    .extract({ left: 0, top, width, height: bottom - top })
    .resize(990)
    .webp({ quality: 93 })
    .toFile('public/art/chapter-' + name + '.webp')
}
await sharp('art-source/valley.png')
  .resize({ width: 1920, withoutEnlargement: true })
  .webp({ quality: 92 })
  .toFile('public/art/valley.webp')
