import {
  orders,
  items,
  raw,
  locales,
  zones,
  MASTERY,
  MAX_GILD,
  gildCost,
  hearts,
  heartsAt,
  invited,
  nextPlay,
  outings,
  homeIcon,
  homeBonus,
  fieldName,
  built,
  homeName,
  totalVoyages,
  totalBuilt,
  setStars,
  curioRank,
  starsAt,
  curios,
  MAX_TOOL,
  MAX_LEVEL,
  firstStep,
  recipes,
  perks,
  canPay,
  craftLimit,
  perkText,
  planCraft,
  decorations,
  festive,
  type Simulation,
  type Costs,
  type Item,
  type Zone,
} from '../sim'
import { type Preferences, type Saves, asset } from '../storage'
import { offlineState } from '../offline'
import {
  art,
  glyph,
  names,
  number,
  abbr,
  percent,
  pairs,
  join,
  btn,
  readyTools,
  playingTime,
  role,
  toolArt,
  friends,
  portrait,
  activeOrder,
  milestone,
  restored,
  canMake,
  word,
  type Page,
} from './parts'
import type { Hud } from './hud'

const rarity = { base: 'Raw material', secondary: 'Material', rare: 'Rare', bonus: 'Wild find', made: 'Crafted' }
const filters = ['Owned', 'Raw', 'Crafted', 'Finds']
const chapterArt = (zone: Zone, cls = '') =>
  `<img alt="" class="panorama-strip ${cls}" src="${asset('art/chapter-' + zone + '.webp')}" draggable="false">`
const chapterAt = (zone: Zone, step: number) => {
  const start = firstStep(zone),
    end = milestone(zone)
  const n = Math.max(0, Math.min(end - start, step - start))
  const name = orders[end - 1].landmark!
  return `<div class="chapter">${chapterArt(zone)}<div>
    <small>Order ${step + 1} / ${orders.length}</small>
    <b>${name}</b>
    <span class="grade chapter-grade">${Array.from({ length: end - start }, (_, i) => '<i class="' + (i < n ? 'filled' : '') + '"></i>').join('')}</span>
  </div></div>`
}
const allIds = Object.keys(items) as Item[]
const itemRecipe = (id: Item) => recipes.find((r) => r.id === id)
const choice = (doThis: string, name: string, current: boolean, enabled = true) =>
  `<button data-do="${doThis}" class="choice${current ? ' on' : ''}" aria-pressed="${current}" ${enabled ? '' : 'disabled'}>${name}</button>`
const separator = (text: string, tail = '') =>
  `<div class="rule"><span>${text}</span>${tail ? '<small>' + tail + '</small>' : ''}</div>`
const fig = (n: number) => '<b>' + number(n) + '</b>'
const lock = (n: number) => glyph('LockKeyhole', 15) + ' Complete order ' + n

export function achievements(sim: Simulation) {
  const s = sim.s
  return [
    {
      art: 'fieldbook',
      title: 'Local friends',
      desc: 'Greet each animal',
      v: zones.filter((z) => s.friends[z]).length,
      n: zones.length,
    },
    { art: 'forest', title: 'Four seasons', desc: 'Fell every shade of oak', v: s.nodes.forest.cleared, n: 4 },
    { art: 'berry', title: 'In bloom', desc: 'Catch 20 wild plants', v: s.stats.specials, n: 20 },
    {
      art: 'ruby',
      title: 'Gem hunter',
      desc: 'Find a rare drop in each region',
      v: zones.filter((z) => s.found[raw[z][2]] > 0).length,
      n: 5,
    },
    {
      art: 'craft',
      title: 'Artisan',
      desc: 'Craft 15 different recipes',
      v: recipes.filter((r) => s.found[r.id] > 0).length,
      n: 15,
    },
    { art: 'coin', title: 'Sharp eye', desc: 'Hit 30 gold sparks', v: s.stats.precise, n: 30 },
    { art: 'tower', title: 'Lightkeeper', desc: 'Relight the beacon', v: s.step, n: orders.length },
    { art: 'orders', title: 'Good neighbor', desc: 'Fill 25 requests', v: s.deliveries, n: 25 },
    {
      art: 'bag',
      title: 'Well stocked',
      desc: 'Discover 35 items',
      v: allIds.filter((id) => s.found[id] > 0).length,
      n: 35,
    },
    {
      art: 'tools',
      title: 'Fully equipped',
      desc: 'Reach rank 8 with every tool',
      v: zones.filter((z) => s.tools[z] === MAX_TOOL).length,
      n: 5,
    },
    {
      art: 'perks',
      title: 'Old hand',
      desc: 'Max all seven starting skills',
      v: perks.filter((p) => !p.mastery).reduce((a, p) => a + s.perks[p.id], 0),
      n: MASTERY - 1,
    },
    {
      art: 'gift',
      title: 'Playmates',
      desc: 'Earn stars with all five friends',
      v: zones.filter((z) => s.bonds[z].stars > 0).length,
      n: 5,
    },
    {
      art: 'hare',
      title: 'Kindred spirits',
      desc: 'Reach five hearts with every friend',
      v: zones.filter((z) => hearts(s.bonds[z]) === 5).length,
      n: 5,
    },
    {
      art: 'cabinet',
      title: 'Curator',
      desc: 'Collect every curio',
      v: s.curios.filter(Boolean).length,
      n: curios.length,
    },
    {
      art: 'relic-globe',
      title: 'Stargazer',
      desc: 'Earn every curio star',
      v: s.curios.reduce((sum, n) => sum + curioRank(n), 0),
      n: curios.length * 5,
    },
    {
      art: 'orrery',
      title: 'Inventor',
      desc: 'Craft all recipes',
      v: recipes.filter((r) => s.found[r.id]).length,
      n: recipes.length,
    },
    { art: 'harbor', title: 'A new home', desc: 'Finish your first harbor building', v: totalBuilt(s), n: 1 },
    {
      art: 'forge',
      title: 'Five corners',
      desc: 'Build in all five districts',
      v: zones.filter((z) => s.harbor.docks[z].loads > 0).length,
      n: 5,
    },
    { art: 'dome', title: 'Harbormaster', desc: 'Complete the harbor', v: totalBuilt(s), n: 50 },
    {
      art: 'axe-4',
      title: 'Gold leaf',
      desc: 'Gild all five tools to the limit',
      v: zones.filter((z) => s.gilding[z] === MAX_GILD).length,
      n: 5,
    },
    { art: 'voyage', title: 'Fair seas', desc: 'Send 25 voyages', v: totalVoyages(s), n: 25 },
    {
      art: 'relic-astrolabe',
      title: 'Master of the valley',
      desc: 'Master every skill',
      v: Object.values(s.perks).reduce((sum, n) => sum + n, 0),
      n: MAX_LEVEL - 1,
    },
  ]
}

export class Book {
  page?: Page
  selected: Item = 'wood'
  filter = 0
  recipe: Item = 'board'
  returnTo?: 'bag' | 'orders' | 'tools'
  batches = 1
  tool: Zone = 'forest'
  order = -1
  get pinned() {
    return this.pref.tracked
  }
  set pinned(n: number) {
    this.pref.tracked = n
  }
  cursorZone?: Zone
  justUnlocked?: Zone
  finishedZone?: Zone
  importedStep = 0
  private lastMarkup = ''
  private opener?: HTMLElement
  showAllRecipes = false
  constructor(
    public sim: Simulation,
    private hud: Hud,
    private pref: Preferences,
    private saves: Saves,
  ) {}
  get hasPage() {
    return !!this.page
  }
  get wide() {
    return this.hud.wide
  }
  get modal() {
    return this.hud.blocked
  }
  get isBook() {
    return this.hud.isBook
  }
  get job() {
    return activeOrder(this.sim, this.order)
  }
  get bill() {
    return planCraft(this.job?.cost ?? {}, this.sim.s.bag)
  }
  costButton(id: Item, target: number, full = false) {
    const s = this.sim.s,
      amount = s.bag[id],
      ok = amount >= target,
      show = ok ? abbr : number
    return join(
      'material:' + id,
      `${art(id)}<span>${items[id].name}${!ok && items[id].kind !== 'made' && items[id].zone !== s.zone ? '<small>' + locales[items[id].zone].name + '</small>' : ''}</span><strong>${show(amount)}<em> / ${show(target)}</em></strong>${ok ? glyph('CircleCheck', 18) : glyph('ChevronRight', 18)}`,
      'require' + (ok ? ' met' : '') + (full ? ' full' : ''),
    )
  }
  cost(c: Costs, mult = 1) {
    return (
      '<div class="costs">' +
      pairs(c)
        .map(([id, n]) => this.costButton(id, n * mult))
        .join('') +
      '</div>'
    )
  }
  private pick(id: Item) {
    const s = this.sim.s,
      q = s.bag[id],
      it = items[id]
    const open = it.kind === 'made' ? itemRecipe(id)!.step <= s.step : this.sim.unlocked(it.zone)
    const hidden = !open && !s.found[id]
    return join(
      'select:' + id,
      `${art(id)}${hidden ? glyph('LockKeyhole', 14) : q ? '<b>' + abbr(q) + '</b>' : !s.found[id] && (it.kind === 'rare' || it.kind === 'bonus') ? '<i>?</i>' : ''}`,
      'slot ' +
        it.kind +
        (this.selected === id ? ' chosen' : '') +
        (hidden ? ' sealed' : !q && s.found[id] ? ' ghost' : ''),
      it.name + ' · ' + number(q),
      it.name + ' · ' + abbr(q),
    )
  }
  private route(id: Item, order = false) {
    const it = items[id]
    if (order && this.sim.s.step > 0 && it.kind !== 'bonus' && it.kind !== 'made') {
      const label = id === 'fish' ? 'Go fishing' : 'Gather ' + it.name.toLowerCase()
      return btn('gather:' + it.zone, art(id) + label + glyph('Play', 16), true, 'route')
    }
    const local = it.zone === this.sim.s.zone
    const action =
      it.kind === 'made'
        ? 'Craft ' + it.name.toLowerCase()
        : !local
          ? 'Go to ' + locales[it.zone].name
          : it.kind === 'bonus'
            ? 'Find ' + it.name.toLowerCase()
            : id === 'fish'
              ? 'Go fishing'
              : 'Gather ' + it.name.toLowerCase()
    return btn(
      it.kind === 'made' ? 'material:' + id : 'go:' + it.zone,
      art(id) + action + glyph('ArrowRight', 17),
      true,
      'route',
    )
  }
  private bag() {
    const s = this.sim.s
    const list = allIds.filter((id) => {
      switch (this.filter) {
        case 1:
          return ['base', 'secondary'].includes(items[id].kind)
        case 2:
          return items[id].kind === 'made'
        case 3:
          return ['rare', 'bonus'].includes(items[id].kind)
        default:
          return s.bag[id] > 0
      }
    })
    const known = allIds.filter((k) => s.found[k]).length
    const head = `<div class="split tally">
      <span class="tally-label" data-tip="Items discovered"><b>${known} / ${allIds.length}</b></span>
      ${join('cabinet', art('cabinet') + ' Curios', 'link cabinet-link')}
      ${join('award', glyph('Trophy', 17) + ' Milestones', 'link')}
      </div>
      <div class="choices">${filters.map((v, i) => choice('filter:' + i, v, this.filter === i)).join('')}</div>`
    if (!list.length)
      return (
        head + `<div class="blank">${art('bag')}<h3>Empty bag</h3></div><!--action-->${this.route(raw[s.zone][0])}`
      )
    if (!list.includes(this.selected)) this.selected = list[0]
    const id = this.selected,
      it = items[id],
      r = itemRecipe(id)
    const unlocked = r ? r.step <= s.step : this.sim.unlocked(it.zone)
    const remaining = 8 - (s.nodes[it.zone].cleared % 8)
    const details = btn(
      r ? 'recipe:' + id : 'go:' + it.zone,
      (r ? 'View recipe' : locales[it.zone].name) + ' ' + glyph('ArrowRight', 16),
      true,
      'line small',
    )
    return (
      head +
      `<div class="slots bag-grid">${list.map((k) => this.pick(k)).join('')}</div>
    <div class="paper item-info bag-detail">
      ${art(id, 'large')}<div><small>${rarity[it.kind]}</small><h3>${it.name}</h3>
      <p>${it.description}</p></div>
      ${unlocked && it.kind === 'rare' ? '<p class="find-note">' + glyph('Sparkles', 16) + ' Guaranteed within ' + remaining + ' more ' + word(remaining, 'clear') + '.</p>' : ''}
      <div class="split"><span class="owned">In bag <b>${number(s.bag[id])}</b></span>
      ${unlocked ? details : '<span class="locked">' + lock(r?.step ?? firstStep(it.zone)) + '</span>'}</div>
    </div>`
    )
  }
  curio = 0
  private cabinet() {
    const s = this.sim.s,
      selected = curios[this.curio],
      count = s.curios[this.curio],
      rank = curioRank(count)
    const z = zones[Math.floor(this.curio / 5)],
      open = this.sim.unlocked(z)
    const stars = setStars(s, z)
    const next = starsAt[rank]
    const grid = curios
      .map((c, i) => {
        const zone = zones[Math.floor(i / 5)],
          amount = s.curios[i],
          t = curioRank(amount)
        const content =
          art(c.icon) +
          (amount
            ? '<b>' + glyph('Star', 12) + t + '</b>'
            : this.sim.unlocked(zone)
              ? '<i>?</i>'
              : glyph('LockKeyhole', 13))
        const label = amount
          ? c.name + ' · ' + t + ' ' + word(t, 'star')
          : 'Unknown · ' + locales[zone].name + ' · ' + ((i % 5) + 1)
        return join(
          'curio:' + i,
          content,
          'slot curioslot' + (amount ? '' : ' shadow') + (i === this.curio ? ' chosen' : ''),
          label,
        )
      })
      .join('')
    const clearCount = s.nodes[z].cleared
    const toNext = (11 - (clearCount % 37) + 37) % 37
    const message = count
      ? selected.detail
      : !open
        ? 'Complete order ' + firstStep(z) + ' to explore this region.'
        : toNext === 0
          ? 'A gilded source is waiting in this region.'
          : 'A gilded source appears after ' + toNext + ' more ' + word(toNext, 'clear') + '.'
    return `<div class="split tally"><span>Found <b>${s.curios.filter(Boolean).length} / ${curios.length}</b></span>
      <span class="star-sum">${glyph('Star', 17)} ${s.curios.reduce((sum, n) => sum + curioRank(n), 0)} / 125</span></div>
      <div class="slots curioset">${grid}</div>
      <div class="paper item-info reliquary">
        ${art(count ? selected.icon : z, 'large')}
        <div><small>${locales[z].name} ${count ? ' · ' + (next ? count + ' / ' + next : 'Max') : ''}</small>
        <h3>${count ? selected.name : 'Gilded find'}</h3>
        <p>${message}</p></div>
        <div class="split">
        <span class="star-sum" data-tip="Each star adds 1% more ${items[raw[z][1]].name.toLowerCase()}">${glyph('Star', 15)} ${stars} ${glyph('ArrowRight', 14)} ${art(raw[z][1])}+${stars}%</span>
        ${join(open ? 'go:' + z : 'dest:' + z, (open ? 'Gather' : 'View map') + glyph('ArrowRight', 16), 'link')}</div>
      </div>`
  }
  private gilding(z: Zone) {
    const s = this.sim.s,
      rank = s.gilding[z],
      bill = gildCost(s, z)
    const edge = s.harbor.docks[z].loads
    const locked = bill && edge < bill.loads
    const missing = bill && pairs(bill.cost).find(([id, n]) => n > s.bag[id])?.[0]
    const next = bill ? glyph('ArrowRight', 15) + '<strong>+' + (rank + 1) + '</strong>' : ''
    let result =
      separator('Gilding', rank + ' / ' + MAX_GILD) +
      `<div class="attrs"><div>Critical chance<span>+${rank * 3}% ${bill ? glyph('ArrowRight', 15) + '<strong>+' + (rank + 1) * 3 + '%</strong>' : ''}</span></div>
        <div>Extra on final hit<span>+${rank}${next}</span></div></div>`
    if (!bill) return result + '<div class="finish-note">' + glyph('Trophy', 18) + ' Fully gilded</div>'
    if (locked)
      return (
        result +
        '<!--action-->' +
        btn(
          'focus:' + z,
          art(homeIcon[z], 'preview-tool') +
            homeName[z] +
            ' · ' +
            edge +
            ' / ' +
            bill.loads +
            ' deliveries ' +
            glyph('ArrowRight', 16),
          true,
          'line',
        )
      )
    result +=
      this.cost(bill.cost) +
      `<div class="money ${bill.coins > s.coins ? 'short' : 'met'}">${art('coin')} Coins <b>${abbr(s.coins)} / ${number(bill.coins)}</b></div><!--action-->`
    if (missing) return result + this.route(missing)
    if (bill.coins > s.coins) return result + btn('order:0', 'Earn coins ' + glyph('ArrowRight', 16), true, 'line')
    return (
      result +
      btn('gild:' + z, art(toolArt(z, MAX_TOOL, 1), 'preview-tool') + ' Gild ' + locales[z].tool.toLowerCase())
    )
  }
  private instruments() {
    const g = this.sim,
      s = g.s,
      z = this.tool,
      rank = s.tools[z],
      bill = g.toolCost(z),
      available = readyTools(g)
    const allowed = g.unlocked(z)
    const power = (n: number) => 1 + Math.floor((n - 1) / 2) + Number(n === MAX_TOOL)
    const next = (v: number, now = 0) =>
      bill && now !== v ? ' ' + glyph('ArrowRight', 15) + ' <strong>' + v + '</strong>' : ''
    const tray = `<div class="tool-tray">${zones
      .map((v) =>
        join(
          'tool:' + v,
          art(toolArt(v, s.tools[v], s.gilding[v])) +
            (g.unlocked(v) ? '<b>' + s.tools[v] + '</b>' : glyph('LockKeyhole', 15)) +
            (available.includes(v) ? '<i></i>' : ''),
          'slot' + (v === z ? ' chosen' : '') + (g.unlocked(v) ? '' : ' sealed'),
          locales[v].tool + ' · ' + locales[v].name,
          locales[v].tool + (g.unlocked(v) ? ' · Rank ' + s.tools[v] : ' · Locked') + ' · ' + locales[v].name,
        ),
      )
      .join('')}</div>`
    const card = `<div class="item-info paper tool-info">${art(toolArt(z, rank, s.gilding[z]), 'large')}
      <div><small>${s.zone === z ? 'Equipped' : locales[z].name}</small><h3>${locales[z].tool}</h3>
      <b class="grade-label">Rank ${rank} / ${MAX_TOOL}</b><div class="grade">${Array.from({ length: MAX_TOOL }, (_, i) => '<i class="' + (i < rank ? 'filled' : '') + '"></i>').join('')}</div></div>
      ${
        allowed
          ? `<div class="attrs"><div>Power<span>${rank}${next(rank + 1)}</span></div>
      <div>Base yield<span>${power(rank)}${next(power(rank + 1), power(rank))}</span></div></div>`
          : ''
      }</div>`
    if (!allowed)
      return (
        tray +
        card +
        '<div class="locked">' +
        lock(firstStep(z)) +
        '</div><!--action-->' +
        btn('story', 'View order ' + glyph('ArrowRight', 17), true, 'line')
      )
    if (!bill && s.step === orders.length) return tray + card + this.gilding(z)
    if (!bill) return tray + card + '<div class="finish-note">' + glyph('Trophy', 18) + ' Max rank</div>'
    const locked = bill.step > s.step
    const missing = pairs(bill.cost).find(([id, n]) => n > s.bag[id])?.[0]
    const upgrade = btn(
      'upgrade:' + z,
      ([3, 6].includes(rank) ? art(toolArt(z, rank + 1), 'preview-tool') : glyph('ArrowUp', 18)) +
        ' Upgrade to rank ' +
        (rank + 1),
      available.includes(z),
    )
    const prompt = locked
      ? btn('story', 'View order ' + glyph('ArrowRight', 17), true, 'line')
      : missing
        ? this.route(missing)
        : bill.coins > s.coins
          ? btn('task', 'Earn coins ' + glyph('ArrowRight', 17), true, 'route')
          : upgrade
    return (
      tray +
      card +
      `${separator('Upgrade', locked ? lock(bill.step) : '')}
      <div class="costs">${pairs(bill.cost)
        .map(([id, n]) => this.costButton(id, n))
        .join('')}
      <div class="money ${bill.coins > s.coins ? 'short' : 'met'}">${art('coin')} Coins <b>${abbr(s.coins)} / ${number(bill.coins)}</b>${bill.coins <= s.coins ? glyph('CircleCheck', 18) : ''}</div></div>
      <!--action-->${prompt}`
    )
  }
  private crafting() {
    const g = this.sim,
      s = g.s
    const r = itemRecipe(this.recipe) ?? recipes[0],
      id = r.id,
      open = r.step <= s.step
    const limit = open ? craftLimit(r, s.bag) : 0
    const unlocked = recipes.filter((v) => v.step <= s.step)
    const next = recipes[unlocked.length]
    const showAll = this.showAllRecipes || (!open && r !== next)
    const visible = showAll ? recipes : next ? [...unlocked, next] : unlocked
    const active = this.returnTo === 'orders' ? this.job : activeOrder(g, this.pinned)
    const plan = active ? planCraft(active.cost, s.bag).batches : []
    const toMake = plan.find((p) => p.id === id)?.batches ?? 0
    const n = (this.batches = Math.min(Math.max(1, this.batches), Math.max(1, limit)))
    const catalogue = next
      ? join(
          'catalogue',
          glyph(showAll ? 'ChevronLeft' : 'BookOpen', 16) + (showAll ? ' Show less' : ' All recipes'),
          'link',
        )
      : join('task', glyph('Flag', 16) + ' Order', 'link')
    const grid =
      visible.length === 1
        ? ''
        : `<div class="slots recipes ${visible.length > 10 ? 'dense' : ''}">${visible
            .map((v) => {
              const available = v.step <= s.step
              return join(
                'recipe:' + v.id,
                art(v.id) +
                  (available
                    ? (s.bag[v.id] ? '<b>' + abbr(s.bag[v.id]) + '</b>' : '') +
                      (craftLimit(v, s.bag) ? '<em></em>' : '')
                    : glyph('LockKeyhole', 13)),
                'slot' +
                  (v.id === r.id ? ' chosen' : '') +
                  (available ? '' : ' sealed') +
                  (plan.some((p) => p.id === v.id) ? ' needed' : ''),
                items[v.id].name + (available ? '' : ' · Complete order ' + v.step),
                items[v.id].name + (available ? ' · ' + abbr(s.bag[v.id]) : ' · Complete order ' + v.step),
              )
            })
            .join('')}</div>`
    const result = `<div class="result split">${art(id)}<div>
      ${s.bag[id] ? '<small>In bag ' + number(s.bag[id]) + '</small>' : ''}<h3>${items[id].name}</h3></div>
      ${toMake ? (limit && n !== toMake && limit >= toMake ? join('amount:need', 'Order ×' + number(toMake), 'link batch') : '<span class="batch">Order ×' + number(toMake) + '</span>') : ''}
      </div>`
    const content = `<div class="split tally"><span>Recipes <b>${unlocked.length} / ${recipes.length}</b></span>${catalogue}</div>${grid}${result}`
    if (!open)
      return (
        content +
        '<div class="locked">' +
        lock(r.step) +
        '</div><!--action-->' +
        btn('story', 'View order ' + glyph('ArrowRight', 17))
      )
    const missing = pairs(r.cost).find(([key, qty]) => s.bag[key] < qty)
    if (missing) return content + this.cost(r.cost) + '<!--action-->' + this.route(missing[0])
    const amount =
      limit === 1
        ? ''
        : `<div class="quantity">
      ${btn('amount:minus', glyph('Minus', 17), n > 1, 'line mini', 'One fewer')}
      <b aria-label="Batches · ${number(n)}">${number(n)}</b>
      ${btn('amount:plus', glyph('Plus', 17), n < limit, 'line mini', 'One more')}
      ${limit > 5 ? btn('amount:1', '×1', n !== 1, 'line mini') + btn('amount:5', '×5', n !== 5, 'line mini') : ''}
      ${btn('amount:max', 'Max', n !== limit, 'line mini')}
    </div>`
    return (
      content +
      this.cost(r.cost, n) +
      '<!--action-->' +
      amount +
      btn('make', glyph('Hammer', 19) + ' Craft ×' + number(n * r.count))
    )
  }
  private skills() {
    const g = this.sim,
      s = g.s,
      l = g.level()
    return `<div class="paper skill-level">
      ${art('xp')}
      <div><h3>Level ${l.level}</h3><div class="meter"><i style="width:${percent(l.filled, l.total)}"></i></div></div>
      <b>${l.level === MAX_LEVEL ? 'Max level' : number(l.filled) + ' / ' + number(l.total) + ' XP'}</b>
    </div>
    ${l.level === MAX_LEVEL && !s.points ? separator('Skills', glyph('Check', 16)) : separator('Skill points', String(s.points))}
    <div class="perks">${perks
      .filter((p) => !p.mastery || l.level >= MASTERY)
      .map((p) => {
        const rank = s.perks[p.id],
          done = rank >= p.max
        const value = perkText(p.id, rank)
        const next = done ? '' : perkText(p.id, rank + 1)
        return `${p.id === 'twins' ? separator('Mastery') : ''}<div class="perk">${art(p.icon)}
        <div><h4>${p.name}<small>${rank} / ${p.max}</small></h4>
        <span class="delta">${p.description} <span>${value}${done ? '' : glyph('ArrowRight', 13) + '<b>' + next + '</b>'}</span></span></div>
        <button data-do="skill:${p.id}" class="round green" ${done || !s.points ? 'disabled' : ''} aria-label="${done ? 'Max rank' : 'Upgrade'} · ${p.name} · ${p.description} ${next || value}">${glyph(done ? 'Check' : 'Plus', 20)}</button>
        </div>`
      })
      .join('')}</div>`
  }
  private reward({ coins, xp }: ReturnType<typeof activeOrder>, extra = '') {
    const money = coins ? art('coin') + '<b>+' + number(coins) + '</b>' : ''
    const progress = this.sim.level().level < MAX_LEVEL ? art('xp') + '<b>+' + number(xp) + ' XP</b>' : ''
    return money || progress || extra ? `<div class="reward">${money}${progress}${extra}</div>` : ''
  }
  private harborCard(job: ReturnType<typeof activeOrder>) {
    const g = this.sim,
      s = g.s,
      z = job.zone,
      p = job.project!
    const dock = s.harbor.docks[z]
    const due = p.done < p.target
    const bill = this.bill
    const needs = pairs(bill.needs)
    const here = needs.find(([id]) => items[id].zone === s.zone)
    const cost = canPay(job.cost, s.bag)
    const action =
      due && (s.zone === z || !needs.length)
        ? btn('gather:' + z, art(z) + 'Harvest in ' + locales[z].name + glyph('Play', 16), true, 'route')
        : needs.length
          ? this.route((here ?? needs[0])[0], true)
          : p.fee > s.coins
            ? btn('order:0', 'Earn coins ' + glyph('ArrowRight', 16), true, 'line')
            : !cost
              ? btn('prepare', glyph('Hammer', 18) + ' Craft shipment')
              : btn(
                  'ship',
                  glyph(p.voyage ? 'Ship' : 'Hammer', 18) +
                    ' ' +
                    (p.voyage ? 'Set sail' : p.load + 1 === p.total ? 'Build' : 'Deliver shipment'),
                )
    const text = p.voyage
      ? 'Voyage ' + number(p.voyage)
      : 'Build ' + (p.stage + 1) + ' / 10' + (p.total > 1 ? ' · Load ' + (p.load + 1) + ' / ' + p.total : '')
    const increase = homeBonus(dock.loads + 1) - homeBonus(dock.loads)
    const field =
      p.work === 'gather'
        ? 'Harvest points'
        : p.work === 'rare'
          ? 'Find ' + fieldName(z, p).toLowerCase()
          : 'Clear ' + fieldName(z, p).toLowerCase()
    const track = this.pinned < 0 ? '' : join('pin', glyph('Flag', 18), 'pin', 'Track this project')
    const progress = zones
      .map((region) => {
        const level = built(s, region)
        const information = homeName[region] + ' · ' + level + ' / 10'
        return join(
          'focus:' + region,
          art(homeIcon[region]) + '<b>' + level + '</b>',
          'slot' + (region === z ? ' chosen' : ''),
          information,
        )
      })
      .join('')
    return `<div class="order-note">
      <div class="split harbor-row">${join('harbor', art('harbor') + 'Amberport ' + glyph('Eye', 16), 'link port-link')}<b>${totalBuilt(s)} / 50</b></div>
      <div class="slots districts">${progress}</div>
      <div class="sender port-sender">${art(p.voyage ? 'voyage' : portrait[z])}<div>
        <small>${homeName[z]} · ${text}</small><h3>${job.title}</h3>
      </div>${track}</div>
      ${p.load === 0 ? '<p class="letter">' + job.story + '</p>' : ''}
    </div>
    <div class="order-needs">
      <div class="costs">
      ${join('go:' + z, art(z) + '<span>' + field + '<small>' + locales[z].name + '</small></span><strong>' + abbr(p.done) + '<em> / ' + abbr(p.target) + '</em></strong>' + glyph(due ? 'ChevronRight' : 'CircleCheck', 18), 'require work' + (due ? '' : ' met'), p.work === 'gather' ? 'Harvest points · Hit +1 · Spark +5 · Plant +12' : '', '')}
      ${pairs(job.cost)
        .map(([id, n]) => this.costButton(id, n))
        .join('')}
      ${p.fee ? `<div class="money ${p.fee > s.coins ? 'short' : 'met'}">${art('coin')} Coins <b>${abbr(s.coins)} / ${number(p.fee)}</b>${p.fee <= s.coins ? glyph('CircleCheck', 18) : ''}</div>` : ''}
      </div>
      ${this.materials()}
      ${this.reward(job, increase ? art(z) + '<b>+' + increase + '% yield</b>' : '')}
    </div><!--action-->${action}`
  }
  private journal() {
    const g = this.sim,
      s = g.s,
      job = this.job
    const side = this.order >= 0,
      hasSides = s.contracts.length > 0
    const segment = hasSides
      ? `<div class="choices order-filter">${choice('order:main', s.step === orders.length ? 'Harbor' : 'Beacon', !side)}${choice('order:0', 'Requests', side)}</div>`
      : ''
    if (job.project) return segment + this.harborCard(job)
    const paid = canPay(job.cost, s.bag),
      make = canMake(g, job.cost)
    const bill = this.bill,
      neu = job.unlock
    const where = pairs(bill.needs)
    const currentNeed = where.find(([id]) => items[id].zone === s.zone) ?? where[0]
    const card = side
      ? `<div class="requests">${s.contracts.map((o, i) => `<button type="button" class="${this.order === i ? 'on' : ''}" aria-pressed="${this.order === i}" data-do="order:${i}">${art(portrait[o.zone])}<span>${o.title}</span>${canPay(o.cost, s.bag) || canMake(g, o.cost) ? glyph('Check', 14) : ''}</button>`).join('')}</div>`
      : ''
    const track =
      !side && this.pinned === -1
        ? ''
        : join(
            this.pinned === this.order ? 'unpin' : 'pin',
            glyph('Flag', 18),
            'pin' + (this.pinned === this.order ? ' flagged' : ''),
            this.pinned === this.order ? 'Stop tracking' : 'Track this order',
          )
    const action = paid
      ? btn(
          'deliver',
          glyph('Check', 18) + ' ' + (job.landmark && !neu ? 'Light the beacon' : 'Deliver to ' + job.client),
        )
      : make
        ? btn('prepare', glyph('Hammer', 18) + ' Craft order')
        : this.route(currentNeed[0], true)
    return (
      segment +
      card +
      `<div class="order-note">
      ${side ? '' : chapterAt(job.zone, s.step)}
      <div class="sender">${art(portrait[job.zone])}<div>
        <small>${job.client} · ${role[job.zone]}</small><h3>${job.title}</h3>
      </div>${track}</div>
      <p class="letter">${job.story}</p>
    </div>
    <div class="order-needs">
      ${this.cost(job.cost)}
      ${this.materials()}
      ${this.reward(job)}
      ${neu ? '<div class="news">' + art(neu) + 'Opens ' + locales[neu].name + '</div>' : ''}
      ${side ? this.garlands() : ''}
    </div><!--action-->${action}`
    )
  }
  private materials() {
    const bill = this.bill
    if (!bill.batches.length) return ''
    const missing = pairs(bill.needs)
    return `<div class="prep">
      ${
        missing.length
          ? `<b>Still needed</b><div class="mini-items">${missing.map(([k, n]) => join('go:' + items[k].zone, art(k) + number(n), 'material-pin', items[k].name + ' · ' + locales[items[k].zone].name, number(n) + ' ' + items[k].name + ' · ' + locales[items[k].zone].name)).join('')}</div>`
          : `<b>Ready to craft</b><div class="mini-items">${bill.batches.map((b) => join('recipe:' + b.id, art(b.id) + number(b.batches), 'material-pin', items[b.id].name, items[b.id].name + ' × ' + number(b.batches))).join('')}</div>`
      }
     </div>`
  }
  // Let the browser rasterize the paper, lettering and shadows under the loading screen.
  // This avoids compiling the UI shaders during the first slide-in animation.
  prepare() {
    if (this.page) return
    const panel = this.hud.panel
    panel.inert = true
    panel.className = 'ledger'
    panel.hidden = false
    this.render(true, 'orders')
    requestAnimationFrame(() => {
      if (!panel.inert) return
      panel.hidden = true
      panel.inert = false
      panel.className = ''
      panel.replaceChildren()
      this.lastMarkup = ''
    })
  }
  render(force = false, page = this.page) {
    if (!page) return
    const panel = this.hud.panel
    const el = panel.querySelector<HTMLElement>('.scroll')
    const scroll = el?.scrollTop ?? 0
    const focused = document.activeElement as HTMLElement
    const active = panel.contains(focused) ? focused?.dataset.do : undefined
    const body =
      page === 'bag'
        ? this.bag()
        : page === 'tools'
          ? this.instruments()
          : page === 'craft'
            ? this.crafting()
            : page === 'perks'
              ? this.skills()
              : page === 'orders'
                ? this.journal()
                : this.other(page)
    const left =
      page === 'guide' || page === 'confirm' || page === 'restore'
        ? join('config', glyph('ArrowLeft'), 'back', 'Back')
        : page === 'award' || page === 'cabinet'
          ? join('bag', glyph('ArrowLeft'), 'back', 'Bag')
          : page === 'craft' && this.returnTo
            ? join('return', glyph('ArrowLeft'), 'back', names[this.returnTo])
            : ''
    const pageIcon =
      page === 'config' || page === 'guide' || page === 'restore' || page === 'confirm'
        ? glyph(page === 'guide' ? 'CircleHelp' : 'Settings', 25)
        : art(
            page === 'award'
              ? 'gift'
              : page === 'end'
                ? 'tower'
                : page === 'milestone'
                  ? (this.justUnlocked ?? 'map')
                  : page,
          )
    const title = `<header>${left}${pageIcon}<h2 id="panel-title">${names[page]}</h2>${join('close', glyph('X', 20), 'close', 'Close · Esc')}</header>`
    const [content, action] = body.split('<!--action-->')
    const more =
      '<button class="more-content" data-do="down" type="button" aria-label="Scroll down" hidden>' +
      glyph('ChevronDown', 16) +
      '</button>'
    const markup =
      title +
      '<div class="scroll" tabindex="-1">' +
      content +
      '</div>' +
      more +
      (action ? '<footer>' + action + '</footer>' : '')
    if (!force && this.lastMarkup === markup) return
    this.lastMarkup = markup
    this.hud.floatNotices()
    panel.innerHTML = markup
    const area = panel.querySelector<HTMLElement>('.scroll')!
    if (!force) area.scrollTop = scroll
    this.hud.placeNotices()
    if (active) {
      const object = Array.from(panel.querySelectorAll<HTMLElement>('[data-do]')).find(
        (el) => el.dataset.do === active,
      )
      object?.focus({ preventScroll: true })
    }
  }
  show(page?: Page) {
    this.hud.panel.inert = false
    const old = this.page
    if (page !== 'craft') this.returnTo = undefined
    if (!old && page) this.opener = document.activeElement as HTMLElement
    this.page = page
    this.hud.setPage(page)
    if (page) {
      this.render(true)
      if (this.pref.motion && page !== old)
        this.hud.panel.animate(
          [
            { opacity: 0.3, translate: this.isBook && this.wide ? '28px 0' : '0 14px' },
            { opacity: 1, translate: 'none' },
          ],
          { duration: 192, easing: 'ease-out' },
        )
      if (this.modal) this.hud.panel.querySelector<HTMLElement>('.scroll')?.focus({ preventScroll: true })
    } else {
      this.lastMarkup = ''
      this.hud.panel.innerHTML = ''
      if (this.opener?.isConnected) this.opener.focus({ preventScroll: true })
    }
    this.hud.update(this.pinned)
  }
  private garlands() {
    const n = this.sim.s.deliveries
    const count = decorations(n)
    const next = zones[count]
    return `<div class="garlands">${art('lantern')}<div><b>Festival lights</b>
      <small>${next ? locales[next].name + ' · ' + n + ' / ' + (count + 1) * 5 + ' requests' : 'Lights in every region'}</small>
      </div>${count ? `<button type="button" class="toggle" role="switch" aria-label="Show festival lights" aria-checked="${this.pref.garlands}" data-do="toggle:garlands"><i></i></button>` : ''}</div>`
  }
  private travel() {
    const g = this.sim,
      s = g.s
    const chosen = this.cursorZone ?? s.zone
    const zone = locales[chosen]
    const open = g.unlocked(chosen)
    const coords = [
      [15, 72],
      [27, 29],
      [51, 55],
      [72, 81],
      [85, 23],
    ]
    const cleared = restored(chosen, s.step)
    const finished = orders[milestone(chosen) - 1].landmark!
    const markers = zones
      .map((z, i) => {
        const [x, y] = coords[i],
          unlocked = g.unlocked(z),
          live = z === s.zone
        return `<button data-do="dest:${z}" style="left:${x}%;top:${y}%" aria-pressed="${chosen === z}" aria-label="${locales[z].name}${!unlocked ? ' · Locked' : live ? ' · Current' : ''}" class="pin-place${unlocked ? '' : ' shut'}${z === chosen ? ' chosen' : ''}${live ? ' live' : ''}">
        ${live ? glyph('MapPin', 17) : unlocked ? glyph('ChevronRight', 16) : glyph('LockKeyhole', 15)}${art(z)}<span>${locales[z].name}</span></button>`
      })
      .join('')
    const previous = orders[firstStep(chosen) - 1]
    const action = open
      ? btn('go:' + chosen, (s.zone === chosen ? 'Back' : 'Travel') + glyph('ArrowRight', 17))
      : btn('story', 'Orders ' + glyph('ArrowRight', 16), true, 'line')
    return `
    <div class="map-art"><div class="map-paper"><img alt="" class="panorama" width="1672" height="941" src="${asset('art/valley.webp')}">
      ${zones.map((z, i) => `<span aria-hidden="true" class="map-hotspot${chosen === z ? ' current' : ''}" data-do="region:${z}" style="left:${coords[i][0]}%;top:${coords[i][1] - 12}%"></span>`).join('')}
    </div>${markers}</div>
    <div class="map-info">${art(chosen)}
    <div><h3>${zone.name}</h3>
      ${cleared ? join('view:' + chosen, glyph('Eye', 16) + finished, 'link inspect', 'View · ' + finished) : '<p>' + (!open ? 'Complete order ' + firstStep(chosen) + ' · ' + previous.title : zone.description) + '</p>'}
      <div class="map-items">${raw[chosen].map((k) => '<span data-tip="' + items[k].name + '">' + art(k) + '</span>').join('')}
      ${open && festive(chosen, s.deliveries) && this.pref.garlands ? '<span class="festive" data-tip="Festival lights">' + art('lantern') + '</span>' : ''}</div>
    </div>${action}</div>${s.step === orders.length ? join('harbor', art('harbor') + ' Amberport ' + glyph('ArrowRight', 16), 'link harbor-map') : ''}`
  }
  private offline() {
    if (offlineState === 'hidden') return ''
    const loading = offlineState === 'loading',
      ready = offlineState === 'ready'
    const label = ready
      ? 'Ready offline'
      : loading
        ? 'Saving files…'
        : offlineState === 'failed'
          ? 'Try again'
          : 'Save for offline play'
    const hint =
      offlineState === 'failed' ? '<p class="aside">Check your connection and free space, then try again.</p>' : ''
    return (
      separator('Offline play', ready ? 'Saved' : 'About 19 MB') +
      hint +
      btn('offline', glyph(ready ? 'Check' : 'Download', 16) + ' ' + label, !loading && !ready, 'line')
    )
  }
  private settings() {
    const p = this.pref
    const slider = (k: 'music' | 'sounds' | 'ambient', name: string) =>
      `<label class="volume"><span>${name}</span><input aria-label="${name}" type="range" min="0" max="100" step="1" value="${p[k]}" data-range="${k}" style="--volume:${p[k]}%"><output>${p[k]}%</output></label>`
    const toggle = (k: 'motion' | 'continuous' | 'numbers' | 'showHints' | 'garlands', name: string, hint = '') =>
      `<button class="toggle" role="switch" aria-checked="${p[k]}" data-do="toggle:${k}"><span>${name}${hint ? '<small>' + hint + '</small>' : ''}</span><i></i></button>`
    const clock = new Date(this.saves.savedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    return `<div class="split setting-pair">${join('guide', glyph('CircleHelp', 19) + ' How to play', 'link')}${document.fullscreenEnabled ? join('screen', glyph(document.fullscreenElement ? 'Shrink' : 'Expand', 18) + (document.fullscreenElement ? ' Exit fullscreen' : ' Fullscreen'), 'link') : ''}</div>
      ${separator('Audio', join('mute', glyph(p.muted ? 'VolumeX' : 'Volume2', 17) + (p.muted ? ' Unmute' : ' Mute'), 'link'))}
      <div class="sliders">${slider('music', 'Music')}${slider('ambient', 'Ambience')}${slider('sounds', 'Effects')}</div>
      ${separator('Game', join('photo', glyph('Camera', 17) + ' Photo mode', 'link'))}
      ${toggle('continuous', 'Tap to auto harvest', 'Tap the source again to stop')}
      ${toggle('motion', 'Motion effects')}
      ${toggle('numbers', 'Damage numbers')}
      ${toggle('showHints', 'Hints')}
      ${decorations(this.sim.s.deliveries) ? toggle('garlands', 'Festival lights') : ''}
      <div class="split quality"><span>Graphics</span><div class="choices">${['low', 'auto', 'high'].map((q, i) => choice('quality:' + q, ['Low', 'Auto', 'High'][i], p.quality === q)).join('')}</div></div>
      ${separator('Save', this.saves.ok ? 'Saved at ' + clock : this.saves.conflict ? 'Manual only' : 'Autosave off')}
      ${this.saves.ok ? '' : this.saves.conflict ? '<p class="aside">Another tab updated this save. Download a copy to keep this game, or reload for the latest save.</p>' : '<p class="aside">Download a copy before leaving, then load it to resume.</p>'}
      <div class="pair">${btn('export', glyph('Download', 16) + ' Save a copy', true, 'line')}${btn('import', glyph('Upload', 16) + ' Load save', true, 'line')}</div>
      ${this.offline()}${join('confirm', glyph('RotateCcw', 15) + ' New game', 'link caution')}`
  }
  ally?: Zone
  private friendship(z: Zone) {
    const s = this.sim.s,
      seen = s.friends[z],
      b = s.bonds[z],
      level = hearts(b),
      game = outings[z]
    const open = invited(s, z),
      n = nextPlay(b)
    const here = s.zone === z
    const action =
      open && here
        ? btn('play-friend', glyph('Play', 16) + ' Play', true, 'solid small')
        : btn('go:' + z, (here ? 'Back' : locales[z].name) + ' ' + glyph('ArrowRight', 16), true, 'line small')
    const status = !seen
      ? 'Greet your friend in ' + locales[z].name + '.'
      : s.step === 0
        ? 'Complete your first order.'
        : open
          ? game.rule
          : n + ' more ' + word(n, 'hit') + ' to play'
    const progress =
      level === 5 ? 'Max bond' : b.stars + ' / ' + heartsAt[level] + ' ' + word(heartsAt[level], 'star')
    return `<div class="paper friendship">
      ${art(friends[z].icon)}<div><h4>${game.name}</h4>
      <p>${status}</p></div>
      ${action}
      ${seen ? '<div class="bond"><span>' + Array.from({ length: 5 }, (_, i) => '<i class="' + (level > i ? 'lit' : '') + '">♥</i>').join('') + '</span><b>' + progress + '</b><small>+' + level * 2 + '% yield</small></div>' : ''}
    </div>`
  }
  private awards() {
    const g = this.sim,
      s = g.s
    const badges = achievements(g)
    return `<div class="stats">
      <div><b>${playingTime(s.stats.seconds)}</b><span>Play time</span></div>
      <div><b>${number(s.stats.hits)}</b><span>Hits</span></div>
      <div><b>${number(s.stats.precise)}</b><span>Sparks</span></div>
      <div><b>${number(s.stats.crafts)}</b><span>Crafted</span></div>
    </div>
    ${separator('Friends', zones.filter((z) => s.friends[z]).length + ' / ' + zones.length)}
    <div class="slots friends">${zones
      .map((z) =>
        join(
          g.unlocked(z) ? 'companion:' + z : 'dest:' + z,
          art(friends[z].icon) +
            (s.friends[z]
              ? invited(s, z)
                ? '<i class="play-ready">' + glyph('Play', 11) + '</i>'
                : hearts(s.bonds[z])
                  ? '<b>♥ ' + hearts(s.bonds[z]) + '</b>'
                  : ''
              : g.unlocked(z)
                ? '<i>?</i>'
                : glyph('LockKeyhole', 13)),
          'slot' + (s.friends[z] ? ' met' : ' shy') + (this.ally === z ? ' chosen' : ''),
          (s.friends[z] ? friends[z].name + ' · ' : '') + locales[z].name,
        ),
      )
      .join('')}</div>
    ${this.ally ? this.friendship(this.ally) : zones.every((z) => s.friends[z]) ? '' : '<p class="aside">Greet an animal to add its portrait.</p>'}
    ${separator('Milestones', badges.filter((a) => a.v >= a.n).length + ' / ' + badges.length)}
    <div class="perks">${badges
      .map(
        (a) => `<div class="perk trophy ${a.v >= a.n ? 'done' : ''}">${art(a.art)}
      <div><h4>${a.title}</h4><p>${a.desc}</p></div><b>${a.v >= a.n ? glyph('Trophy', 21) : number(a.v) + '/' + a.n}</b></div>`,
      )
      .join('')}</div>
    ${s.step === orders.length ? btn('end', 'Read the ending') : ''}`
  }
  private guide() {
    const list = [
      [
        'axe',
        'Harvest',
        'Tap or hold the main resource. After your first order, the tool button can keep going for you.',
      ],
      ['coin', 'Gold sparks', 'Sparks give a critical hit and a coin. Every third one adds bonus loot.'],
      ['wood', 'Collect', 'Hover or tap for a quick pickup. The rest flies into your bag.'],
      ['amber', 'Finds', 'Every eighth clear guarantees a rare item. Tap a wild plant while it’s in bloom.'],
      [
        'squirrel',
        'Friends',
        'Greet an animal to meet it. Tap a friend with a gift to play. Each heart adds 2% to the local harvest.',
      ],
      [
        'orders',
        'Orders',
        'Select a portrait to see the order. The play button gathers what you need in one region, then stops.',
      ],
      ['lantern', 'Festival lights', 'Every five requests light up another region. Requests never expire.'],
      ['craft', 'Craft', 'Pick an ingredient to see its recipe. Gather everything to craft an order in one go.'],
      ['perks', 'Upgrades', 'Improve tools with supplies. Each level gives one skill point.'],
      [
        'cabinet',
        'Curios',
        'Gilded sources can drop keepsakes. Each star gives 1% more of the local secondary material.',
      ],
      [
        'harbor',
        'Amberport',
        'After the beacon, choose a district in Orders. Each region tracks its own work. An ordinary hit earns one harvest point, a spark earns five and a plant earns twelve.',
      ],
      ['voyage', 'Voyages', 'Finish ten builds in one district to open its shipping routes.'],
      [
        'tower',
        'Lighthouse',
        'Tap the tower in Amberport to preview new lighting for the valley. Switching lenses you own is free.',
      ],
    ]
    return (
      '<div class="guide-list">' +
      list
        .map(([icon, name, line]) => `<div>${art(icon)}<div><h4>${name}</h4><p>${line}</p></div></div>`)
        .join('') +
      '</div>' +
      separator('Keyboard') +
      '<dl class="keys">' +
      [
        ['Space', 'Harvest'],
        ['A', 'Auto harvest'],
        ['E', 'Collect all'],
        ['Q', 'Hit spark'],
        ['F', 'Pick plant'],
        ['V', 'Greet or play'],
        ['1–5', 'Travel'],
        ['B · T · C · K · J', 'Menu tabs'],
        ['M', 'Map'],
        ...(this.sim.s.step === orders.length
          ? [
              ['P', 'Harbor'],
              ['L', 'Lenses in Amberport'],
            ]
          : []),
        ['H', 'Photo mode'],
        ['F1', 'How to play'],
        ['Esc', 'Back or settings'],
      ]
        .map(([key, ex]) => '<dt>' + key + '</dt><dd>' + ex + '</dd>')
        .join('') +
      '</dl>'
    )
  }
  private other(page: Page): string {
    const s = this.sim.s
    if (page === 'map') return this.travel()
    if (page === 'config') return this.settings()
    if (page === 'award') return this.awards()
    if (page === 'cabinet') return this.cabinet()
    if (page === 'guide') return this.guide()
    if (page === 'confirm' || page === 'restore') {
      const reset = page === 'confirm'
      return `<div class="conclusion">${art(reset ? 'bag' : 'orders')}<h3>${reset ? 'Start over?' : 'Replace this game?'}</h3>
        <p>${reset ? 'This clears your supplies, upgrades and all progress.' : 'Orders completed in this save · ' + this.importedStep + ' of ' + orders.length + '. Loading it will replace your current game.'}</p>
        ${this.saves.ok ? '' : '<p>Autosave is off. Download a copy before closing this tab.</p>'}
        ${btn('export', glyph('Download', 17) + ' Save current game', true, 'line')}
        ${btn(reset ? 'reset' : 'accept', reset ? 'Reset progress' : 'Load save', true, reset ? 'red' : 'solid')}${btn('config', 'Cancel', true, 'plain')}</div>`
    }
    const next = this.justUnlocked
    if (page === 'milestone' && next) {
      const finished = this.finishedZone ?? s.zone
      return `<div class="conclusion">
        ${chapterArt(finished)}
        <small>Restored · ${orders[milestone(finished) - 1].landmark}</small>
        <h3>${locales[next].name}</h3>
        <p>${locales[next].description}</p>
        <div class="map-items">${raw[next].map((id) => '<div data-tip="' + items[id].name + '">' + art(id) + '</div>').join('')}</div>
        ${btn('go:' + next, 'Travel ' + glyph('ArrowRight', 17))}${btn('close', 'Stay here', true, 'plain')}</div>`
    }
    if (page === 'end') {
      return `<div class="conclusion epilogue">
        ${chapterArt('snow')}<h3>A light in every window</h3>
        <p>Savva lit a lamp on the river. A candle flickered in the mill. Bart raised a lantern at the mine and Mira built a bonfire under the oak.</p>
        <p>For the first time since the storm, the whole valley can see the way home.</p>
        <div class="stats"><div>${fig(s.step)}<span>Orders</span></div><div>${fig(this.sim.level().level)}<span>Level</span></div><div>${fig(allIds.filter((k) => s.found[k]).length)}<span>Items</span></div></div>
        <p class="aside">Beyond the lighthouse, the harbor is ready to rebuild.</p>
        ${btn('harbor', art('harbor', 'preview-tool') + ' Visit Amberport')}${btn('close', 'Keep playing', true, 'line')}
      </div>`
    }
    return ''
  }
}
