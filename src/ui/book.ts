import {
  orders,
  items,
  raw,
  locales,
  zones,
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

const rarity = {
  base: 'Сырьё',
  secondary: 'Материал',
  rare: 'Редкая находка',
  bonus: 'Особая находка',
  made: 'Изделие',
}
const filters = ['С собой', 'Сырьё', 'Изделия', 'Находки']
const chapterArt = (zone: Zone, cls = '') =>
  `<img alt="" class="panorama-strip ${cls}" src="${asset('art/chapter-' + zone + '.webp')}" draggable="false">`
const chapterAt = (zone: Zone, step: number) => {
  const start = firstStep(zone),
    end = milestone(zone)
  const n = Math.max(0, Math.min(end - start, step - start))
  const name = orders[end - 1].landmark!
  return `<div class="chapter">${chapterArt(zone)}<div>
    <small>Глава ${zones.indexOf(zone) + 1} · ${n} из ${end - start}</small>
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
const lock = (n: number) => glyph('LockKeyhole', 15) + ' После заказа № ' + n

export function achievements(sim: Simulation) {
  const s = sim.s
  return [
    {
      art: 'fieldbook',
      title: 'Друзья долины',
      desc: 'Познакомьтесь со зверьком в каждой локации',
      v: zones.filter((z) => s.friends[z]).length,
      n: zones.length,
    },
    { art: 'forest', title: 'Четыре кроны', desc: 'Срубите все виды дуба', v: s.nodes.forest.cleared, n: 4 },
    { art: 'berry', title: 'Вовремя', desc: 'Соберите временные источники', v: s.stats.specials, n: 20 },
    {
      art: 'ruby',
      title: 'Редкая коллекция',
      desc: 'Найдите все пять редких ресурсов',
      v: zones.filter((z) => s.found[raw[z][2]] > 0).length,
      n: 5,
    },
    {
      art: 'craft',
      title: 'Золотые руки',
      desc: 'Изготовьте все изделия',
      v: recipes.filter((r) => s.found[r.id] > 0).length,
      n: recipes.length,
    },
    { art: 'coin', title: 'Золотая россыпь', desc: 'Попадите по 30 золотым искрам', v: s.stats.precise, n: 30 },
    { art: 'tower', title: 'Хранитель долины', desc: 'Завершите путь к маяку', v: s.step, n: orders.length },
    { art: 'orders', title: 'Друг соседей', desc: 'Выполните просьбы жителей', v: s.deliveries, n: 25 },
    {
      art: 'bag',
      title: 'Ничего не упустить',
      desc: 'Откройте весь каталог предметов',
      v: allIds.filter((id) => s.found[id] > 0).length,
      n: allIds.length,
    },
    {
      art: 'tools',
      title: 'Мастер на все руки',
      desc: 'Доведите пять инструментов до высшего ранга',
      v: zones.filter((z) => s.tools[z] === MAX_TOOL).length,
      n: 5,
    },
    {
      art: 'perks',
      title: 'Век живи, век учись',
      desc: 'Развейте все навыки',
      v: Object.values(s.perks).reduce((a, b) => a + b, 0),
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
      ok = amount >= target
    return join(
      'material:' + id,
      `${art(id)}<span>${items[id].name}<small>${items[id].kind === 'made' ? 'Ремесло' : locales[items[id].zone].name}</small></span><strong>${abbr(amount)}<em> / ${abbr(target)}</em></strong>${ok ? glyph('CircleCheck', 18) : glyph('ChevronRight', 18)}`,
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
      `${art(id)}${hidden ? glyph('LockKeyhole', 14) : q ? '<b>' + abbr(q) + '</b>' : s.found[id] ? '<b>0</b>' : it.kind === 'rare' || it.kind === 'bonus' ? '<i>?</i>' : '<b>0</b>'}`,
      'slot ' +
        it.kind +
        (this.selected === id ? ' chosen' : '') +
        (hidden ? ' sealed' : !q && s.found[id] ? ' ghost' : ''),
      it.name + ' · ' + number(q),
    )
  }
  private bag() {
    const s = this.sim.s
    const local: readonly Item[] = raw[s.zone]
    const list = allIds.filter((id) => {
      switch (this.filter) {
        case 1:
          return ['base', 'secondary'].includes(items[id].kind)
        case 2:
          return items[id].kind === 'made'
        case 3:
          return ['rare', 'bonus'].includes(items[id].kind)
        default:
          return local.includes(id) || s.found[id] > 0
      }
    })
    const rest = list.filter((k) => !local.includes(k))
    const tiles = (keys: readonly Item[], cls = '') =>
      '<div class="slots ' + cls + '">' + keys.map((k) => this.pick(k)).join('') + '</div>'
    if (!list.includes(this.selected)) this.selected = list[0]
    const id = this.selected,
      it = items[id],
      r = itemRecipe(id)
    const unlocked = r ? r.step <= s.step : this.sim.unlocked(it.zone)
    const known = allIds.filter((k) => s.found[k]).length
    const remaining = 8 - (s.nodes[it.zone].cleared % 8)
    const details = btn(
      r ? 'recipe:' + id : 'go:' + it.zone,
      (r ? 'К рецепту' : locales[it.zone].name) + ' ' + glyph('ArrowRight', 17),
      true,
      'line small',
    )
    return `
    <div class="split tally"><span>Найдено <b>${known} / ${allIds.length}</b></span>${join('award', glyph('Trophy', 17) + ' Успехи', 'link')}</div>
    <div class="choices">${filters.map((v, i) => choice('filter:' + i, v, this.filter === i)).join('')}</div>
    ${
      this.filter
        ? tiles(list)
        : `
      <div class="chapter bag-scene">${chapterArt(s.zone)}<div><small>Можно добыть здесь</small><b>${locales[s.zone].name}</b></div></div>
      ${tiles(local, 'nearby')}
      ${rest.length ? separator('Другие запасы') + tiles(rest) : ''}
    `
    }
    <div class="paper item-info bag-detail">
      ${art(id, 'large')}<div><small>${rarity[it.kind]}</small><h3>${it.name}</h3>
      <p>${it.description}</p></div>
      ${unlocked && it.kind === 'rare' ? '<p class="find-note">Редкость может выпасть при любом ударе. Каждый восьмой источник даёт её наверняка. До гарантированной находки ещё ' + remaining + ' ' + word(remaining, 'источник', 'источника', 'источников') + '.</p>' : ''}
      <div class="split"><span class="owned">В наличии <b>${number(s.bag[id])}</b></span>
      ${unlocked ? details : '<span class="locked">' + lock(r?.step ?? firstStep(it.zone)) + '</span>'}</div>
    </div>
    ${!this.filter && !rest.length ? '<p class="aside">Вкладки «Сырьё», «Изделия» и «Находки» подскажут, где найти остальные предметы.</p>' : ''}`
  }
  private instruments() {
    const g = this.sim,
      s = g.s,
      z = this.tool,
      rank = s.tools[z],
      bill = g.toolCost(z),
      available = readyTools(g)
    const here = s.zone === z
    const power = (n: number) => 1 + Math.floor((n - 1) / 2) + Number(n === MAX_TOOL)
    const next = (v: number, now = 0) =>
      bill && now !== v ? ' ' + glyph('ArrowRight', 15) + ' <strong>' + v + '</strong>' : ''
    const allowed = g.unlocked(z)
    const step = firstStep(z)
    return `<div class="tool-tray">${zones
      .map((v) =>
        join(
          'tool:' + v,
          art(toolArt(v, s.tools[v])) +
            (g.unlocked(v) ? '<b>' + s.tools[v] + '</b>' : glyph('LockKeyhole', 15)) +
            (available.includes(v) ? '<i></i>' : ''),
          'slot' + (v === z ? ' chosen' : '') + (g.unlocked(v) ? '' : ' sealed'),
          locales[v].tool + ' · ' + locales[v].name,
        ),
      )
      .join('')}</div>
    <div class="item-info paper tool-info">${art(toolArt(z, rank), 'large')}
      <div><small>${!here ? locales[z].name : rank >= 7 ? 'Золотая серия' : rank >= 4 ? 'Малахитовая серия' : 'В руках'}</small><h3>${locales[z].tool}</h3>
      <b class="grade-label">Ранг ${rank} из ${MAX_TOOL}</b><div class="grade">${Array.from({ length: MAX_TOOL }, (_, i) => '<i class="' + (i < rank ? 'filled' : '') + '"></i>').join('')}</div></div>
      <div class="attrs"><div>Сила удара<span>${rank}${next(rank + 1)}</span></div><div>Добыча за удар<span>${power(rank)}${next(power(rank + 1), power(rank))}</span></div></div>
    </div>
    ${
      !allowed
        ? `<p class="locked aside">${lock(step)}</p>`
        : bill
          ? `
      ${separator([3, 6].includes(rank) ? 'Новый облик и ранг' : 'Новый ранг', art('coin') + number(s.coins))}
      ${this.cost(bill.cost)}
      <div class="split money ${bill.coins > s.coins ? 'short' : ''}">${art('coin')} Монеты <b>${number(s.coins)} / ${number(bill.coins)}</b></div>
      ${bill.step > s.step ? '<div class="locked aside">' + lock(bill.step) + '</div>' : btn('upgrade:' + z, ([3, 6].includes(rank) ? art(toolArt(z, rank + 1), 'preview-tool') : glyph('ArrowUp', 18)) + ' Улучшить до ранга ' + (rank + 1), available.includes(z))}
      `
          : '<div class="finish-note">' + glyph('Trophy', 18) + ' Высший ранг</div>'
    }
      <p class="aside">В каждой локации подходящий инструмент выбирается сам.</p>`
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
    const showAll = this.showAllRecipes || recipes.indexOf(r) >= Math.ceil((unlocked.length + 1) / 5) * 5
    const visible =
      showAll || !next ? recipes : recipes.slice(0, Math.min(15, Math.ceil((unlocked.length + 1) / 5) * 5))
    const active = this.returnTo === 'orders' ? this.job : activeOrder(g, this.pinned),
      toMake = active ? planCraft(active.cost, s.bag).batches.find((p) => p.id === id)?.batches : 0
    const n = (this.batches = Math.min(Math.max(1, this.batches), Math.max(1, limit)))
    return `
    <div class="split tally"><span>Рецепты <b>${unlocked.length} / ${recipes.length}</b></span>
      ${unlocked.length < 10 ? join('catalogue', glyph(showAll ? 'ChevronLeft' : 'BookOpen', 16) + (showAll ? ' Свернуть каталог' : ' Все рецепты'), 'link') : join('task', glyph('Flag', 15) + ' К заказу', 'link')}</div>
    <div class="slots recipes">${visible
      .map((v) => {
        const unlocked = v.step <= s.step
        return join(
          'recipe:' + v.id,
          art(v.id) +
            (unlocked
              ? (s.bag[v.id] ? '<b>' + abbr(s.bag[v.id]) + '</b>' : '') + (craftLimit(v, s.bag) ? '<em></em>' : '')
              : glyph('LockKeyhole', 13)),
          'slot' + (v.id === r.id ? ' chosen' : '') + (unlocked ? '' : ' sealed'),
          items[v.id].name,
        )
      })
      .join('')}</div>
    <div class="result split">${art(id)}<div><small>В рюкзаке ${number(s.bag[id])}</small><h3>${items[id].name}</h3></div>${toMake ? join('amount:need', 'Для заказа ×' + toMake, 'link batch') : ''}</div>
    ${
      open
        ? `${this.cost(r.cost, n)}
    <div class="quantity">
      ${btn('amount:minus', glyph('Minus', 17), n > 1, 'line mini', 'Уменьшить количество партий')}
      <b aria-label="Количество партий · ${number(n)}">${number(n)}</b>
      ${btn('amount:plus', glyph('Plus', 17), n < limit, 'line mini', 'Увеличить количество партий')}
      ${btn('amount:1', '×1', n !== 1, 'line mini')}
      ${btn('amount:5', '×5', limit >= 5 && n !== 5, 'line mini')}
      ${btn('amount:max', 'Макс.', limit > 0 && n !== limit, 'line mini')}
    </div>
    ${btn('make', glyph('Hammer', 19) + ' Изготовить ×' + number(n * r.count), n <= limit)}
    ${!limit ? '<p class="aside">Выберите недостающий материал, чтобы перейти к нему.</p>' : ''}`
        : '<p class="aside">' +
          items[id].description +
          '</p>' +
          separator('Материалы') +
          this.cost(r.cost) +
          '<div class="locked aside">' +
          lock(r.step) +
          '</div>' +
          btn('task', 'К текущему заказу ' + glyph('ArrowRight', 17), true, 'line')
    }`
  }
  private skills() {
    const g = this.sim,
      s = g.s,
      l = g.level()
    return `<div class="paper skill-level">
      ${art('xp')}
      <div><h3>Уровень ${l.level}</h3><div class="meter"><i style="width:${percent(l.filled, l.total)}"></i></div></div>
      <b>${l.level === MAX_LEVEL ? 'Максимум' : number(l.filled) + ' / ' + number(l.total)}</b>
    </div>
    ${separator('Очки навыков', String(s.points))}
    <div class="perks">${perks
      .map((p) => {
        const rank = s.perks[p.id],
          done = rank >= p.max
        return `<div class="perk">
        ${art(p.icon)}
        <div><h4>${p.name}<small>${rank} / ${p.max}</small></h4>
        <p>${p.description}</p>
        <span class="delta">${perkText(p.id, rank)}${done ? '' : glyph('ArrowRight', 15) + '<b>' + perkText(p.id, rank + 1) + '</b>'}</span>
        </div>
        <button data-do="skill:${p.id}" class="round green" ${done || !s.points ? 'disabled' : ''} aria-label="Улучшить навык «${p.name}»">${glyph(done ? 'Check' : 'Plus', 20)}</button>
      </div>`
      })
      .join('')}</div>
    <p class="aside">За каждый уровень даётся одно очко. Навыки действуют во всей долине.</p>`
  }
  private journal() {
    const g = this.sim,
      s = g.s,
      job = this.job
    const side = this.order >= 0,
      hasSides = s.contracts.length > 0
    const segment = `<div class="choices order-filter">${choice('order:main', 'К маяку · ' + s.step + '/' + orders.length, !side)}${choice('order:0', 'Жители' + (hasSides ? ' · ' + s.contracts.length : ' после № 2'), side, hasSides)}</div>`
    if (!job)
      return (
        segment +
        `<div class="conclusion">${art('tower')}<h3>Маяк зажжён</h3><p>Долина снова видит свет. Жители оставили новые просьбы, а в рюкзаке ещё найдётся место для редкостей.</p>${btn('order:0', 'К жителям ' + glyph('ChevronRight', 16))}${btn('award', 'Мои успехи', true, 'line')}</div>`
      )
    const paid = canPay(job.cost, s.bag),
      make = canMake(g, job.cost)
    const bill = this.bill,
      neu = job.unlock
    const where = pairs(bill.needs)
    const currentNeed = where.find(([id]) => items[id].zone === s.zone) ?? where[0]
    const route = currentNeed ? items[currentNeed[0]].zone : s.zone
    const card = side
      ? `<div class="requests">${s.contracts.map((o, i) => `<button type="button" class="${this.order === i ? 'on' : ''}" data-do="order:${i}">${art(portrait[o.zone])}<span>${o.title}</span>${canPay(o.cost, s.bag) ? glyph('Check', 14) : ''}</button>`).join('')}</div>`
      : ''
    return (
      segment +
      card +
      `<div class="order-note">
    ${!side ? chapterAt(job.zone, s.step) : ''}
    <div class="sender">${art(portrait[job.zone])}<div><small>${job.client} · ${role[job.zone]}</small><h3>${job.title}</h3></div>
      ${!side && this.pinned === -1 ? '' : join(this.pinned === this.order ? 'unpin' : 'pin', glyph('Flag', 18), 'pin' + (this.pinned === this.order ? ' flagged' : ''), this.pinned === this.order ? 'Вернуться к основному заказу' : 'Отслеживать на экране')}
    </div>
    <p class="letter">${job.story}</p>
    </div><div class="order-needs">
    ${separator('Для заказа')}
    ${this.cost(job.cost)}
    ${
      !paid && bill.batches.length
        ? `<div class="prep">
      ${
        where.length
          ? `<b>Осталось добыть</b><div class="mini-items">${where.map(([k, n]) => join('go:' + items[k].zone, art(k) + number(n), 'material-pin', items[k].name + ' · ' + locales[items[k].zone].name)).join('')}</div>`
          : `<b>В мастерской</b><div class="mini-items">${bill.batches.map((b) => join('recipe:' + b.id, art(b.id) + number(b.batches), 'material-pin', items[b.id].name)).join('')}</div>`
      }
      </div>`
        : ''
    }
    ${separator('Награда')}
    <div class="reward">${art('coin')}<b>+${number(job.coins)}</b>${art('xp')}<b>+${number(job.xp)}</b> опыта</div>
    ${neu ? '<div class="news">' + art(neu) + 'Откроется локация «' + locales[neu].name + '»</div>' : ''}
    ${side ? this.garlands() : ''}
    </div><!--action-->
    ${
      paid
        ? btn('deliver', glyph('Check', 18) + ' ' + (job.landmark && !neu ? 'Зажечь маяк' : 'Выполнить заказ'))
        : make
          ? btn('prepare', glyph('Hammer', 18) + ' Изготовить всё для заказа')
          : btn(
              'go:' + route,
              (route === s.zone ? 'Продолжить добычу' : locales[route].name) + ' ' + glyph('ArrowRight', 18),
              true,
              'route',
            )
    }`
    )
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
        ? join('config', glyph('ArrowLeft'), 'back', 'Назад')
        : page === 'award'
          ? join('bag', glyph('ArrowLeft'), 'back', 'Рюкзак')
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
    const title = `<header>${left}${pageIcon}<h2 id="panel-title">${names[page]}</h2>${join('close', glyph('X', 20), 'close', 'Закрыть · Esc')}</header>`
    const [content, action] = body.split('<!--action-->')
    const more =
      '<button class="more-content" data-do="down" type="button" aria-label="Прокрутить ниже" hidden>' +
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
    return `<div class="garlands">${art('lantern')}<div><b>Праздничные огни</b>
      <small>${next ? locales[next].name + ' · ' + n + ' / ' + (count + 1) * 5 + ' просьб' : 'Украшены все пять локаций'}</small>
      </div>${count ? `<button type="button" class="toggle" role="switch" aria-label="Показывать праздничные огни" aria-checked="${this.pref.garlands}" data-do="toggle:garlands"><i></i></button>` : ''}</div>`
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
        return `<button data-do="dest:${z}" style="left:${x}%;top:${y}%" class="pin-place${unlocked ? '' : ' shut'}${z === chosen ? ' chosen' : ''}${live ? ' live' : ''}">
        ${live ? glyph('MapPin', 17) : unlocked ? glyph('ChevronRight', 16) : glyph('LockKeyhole', 15)}${art(z)}<span>${locales[z].name}</span></button>`
      })
      .join('')
    const previous = orders[firstStep(chosen) - 1]
    const action = open
      ? btn('go:' + chosen, (s.zone === chosen ? 'Вернуться' : 'Перейти') + glyph('ArrowRight', 17))
      : btn('story', 'К заказам ' + glyph('ArrowRight', 16), true, 'line')
    return `
    <div class="map-art"><div class="map-paper"><img alt="" class="panorama" width="1672" height="941" src="${asset('art/valley.webp')}">
      ${zones.map((z, i) => `<button aria-label="${locales[z].name}" tabindex="-1" type="button" class="map-hotspot${chosen === z ? ' current' : ''}" data-do="region:${z}" style="left:${coords[i][0]}%;top:${coords[i][1] - 12}%"></button>`).join('')}
    </div>${markers}</div>
    <div class="map-info">${art(chosen)}
    <div><h3>${zone.name}</h3>
      ${cleared ? join('view:' + chosen, glyph('Eye', 16) + finished, 'link inspect', 'Осмотреть · ' + finished) : '<p>' + (!open ? 'Откроется после заказа № ' + firstStep(chosen) + ' «' + previous.title + '».' : zone.description) + '</p>'}
      <div class="map-items">${raw[chosen].map((k) => '<span data-tip="' + items[k].name + '">' + art(k) + '</span>').join('')}
      ${open && festive(chosen, s.deliveries) && this.pref.garlands ? '<span class="festive" data-tip="Праздничные огни">' + art('lantern') + '</span>' : ''}</div>
    </div>${action}</div>`
  }
  private offline() {
    if (offlineState === 'hidden') return ''
    const loading = offlineState === 'loading',
      ready = offlineState === 'ready'
    const label = ready
      ? 'Игра доступна без сети'
      : loading
        ? 'Сохраняем файлы…'
        : offlineState === 'failed'
          ? 'Повторить загрузку'
          : 'Сохранить для игры без сети'
    const hint =
      offlineState === 'failed'
        ? '<p class="aside">Не удалось сохранить файлы. Проверьте соединение и свободное место в браузере.</p>'
        : ''
    return (
      separator('Без интернета', ready ? 'Готово' : 'около 18 МБ') +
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
    const clock = new Date(this.saves.savedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    return `<div class="split setting-pair">${join('guide', glyph('CircleHelp', 19) + ' Как играть', 'link')}${document.fullscreenEnabled ? join('screen', glyph(document.fullscreenElement ? 'Shrink' : 'Expand', 18) + (document.fullscreenElement ? ' Свернуть' : ' Во весь экран'), 'link') : ''}</div>
      ${separator('Звук', join('mute', glyph(p.muted ? 'VolumeX' : 'Volume2', 17) + (p.muted ? ' Включить' : ' Отключить'), 'link'))}
      <div class="sliders">${slider('music', 'Музыка')}${slider('ambient', 'Окружение')}${slider('sounds', 'Эффекты')}</div>
      ${separator('Игра', join('photo', glyph('Camera', 17) + ' Фоторежим', 'link'))}
      ${toggle('continuous', 'Непрерывная добыча', 'Один клик запускает добычу, второй останавливает')}
      ${toggle('motion', 'Анимации и покачивание')}
      ${toggle('numbers', 'Числа урона')}
      ${toggle('showHints', 'Подсказки')}
      ${decorations(this.sim.s.deliveries) ? toggle('garlands', 'Праздничные огни') : ''}
      <div class="split quality"><span>Качество</span><div class="choices">${['low', 'auto', 'high'].map((q, i) => choice('quality:' + q, ['Низкое', 'Авто', 'Высокое'][i], p.quality === q)).join('')}</div></div>
      ${separator('Сохранение', this.saves.ok ? 'Сохранено в ' + clock : this.saves.conflict ? 'Только вручную' : 'Хранилище недоступно')}
      ${this.saves.ok ? '' : this.saves.conflict ? '<p class="aside">В другой вкладке сохранение изменилось. Здесь автосохранение остановлено. Скачайте эту копию перед выходом. Чтобы открыть последнюю запись, обновите страницу.</p>' : '<p class="aside">Перед выходом скачайте прогресс. Когда вернётесь, загрузите этот файл.</p>'}
      <div class="pair">${btn('export', glyph('Download', 16) + ' Скачать', true, 'line')}${btn('import', glyph('Upload', 16) + ' Загрузить', true, 'line')}</div>
      ${join('confirm', glyph('RotateCcw', 15) + ' Начать заново', 'link caution')}${this.offline()}`
  }
  private awards() {
    const g = this.sim,
      s = g.s
    const badges = achievements(g)
    return `<div class="stats">
      <div><b>${playingTime(s.stats.seconds)}</b><span>В долине</span></div>
      <div><b>${number(s.stats.hits)}</b><span>Удары</span></div>
      <div><b>${number(s.stats.precise)}</b><span>Точные</span></div>
      <div><b>${number(s.stats.crafts)}</b><span>Изделия</span></div>
    </div>
    ${separator('Альбом встреч', zones.filter((z) => s.friends[z]).length + ' / ' + zones.length)}
    <div class="slots friends">${zones
      .map((z) =>
        join(
          g.unlocked(z) ? 'go:' + z : 'dest:' + z,
          art(friends[z].icon) + (s.friends[z] ? '' : g.unlocked(z) ? '<i>?</i>' : glyph('LockKeyhole', 13)),
          'slot' + (s.friends[z] ? ' met' : ' shy'),
          (s.friends[z] ? friends[z].name + ' · ' : '') + locales[z].name,
        ),
      )
      .join('')}</div>
    ${zones.every((z) => s.friends[z]) ? '' : '<p class="aside">Нажмите на зверька в его локации, чтобы добавить портрет в альбом.</p>'}
    ${separator('Достижения', badges.filter((a) => a.v >= a.n).length + ' / ' + badges.length)}
    <div class="perks">${badges
      .map(
        (a) => `<div class="perk trophy ${a.v >= a.n ? 'done' : ''}">${art(a.art)}
      <div><h4>${a.title}</h4><p>${a.desc}</p></div><b>${a.v >= a.n ? glyph('Trophy', 21) : number(a.v) + '/' + a.n}</b></div>`,
      )
      .join('')}</div>
    ${s.step === orders.length ? btn('end', 'Снова увидеть финал') : ''}`
  }
  private guide() {
    const list = [
      [
        'axe',
        'Добыча',
        'Нажимайте на источник или удерживайте кнопку мыши, палец или пробел. Попадание по золотой искре удваивает силу удара и приносит монету.',
      ],
      [
        'coin',
        'Золотая россыпь',
        'Каждая третья искра приносит горсть дополнительного сырья. Пропущенные искры не сбрасывают счёт.',
      ],
      [
        'wood',
        'Сбор',
        'Проведите курсором по добыче или коснитесь её. Через пару секунд оставшиеся предметы сами полетят в рюкзак.',
      ],
      [
        'amber',
        'Сюрпризы',
        'Редкая находка может выпасть при любом ударе. Каждый восьмой источник даёт её наверняка. Особые растения появляются ненадолго и отдают добычу за один удар.',
      ],
      [
        'squirrel',
        'Встречи',
        'Нажмите на зверька, чтобы погладить его. Портрет останется в альбоме встреч. Ищите его в разделе «Успехи» в рюкзаке.',
      ],
      [
        'orders',
        'Путь к маяку',
        'Нажмите на портрет жителя, чтобы увидеть его заказ. Выполняйте задания на вкладке «К маяку», чтобы попасть в новые места. Побочные просьбы не ограничены по времени.',
      ],
      [
        'lantern',
        'Праздничные огни',
        'За каждые пять просьб на вкладке «Жители» соседи украсят ещё одну локацию. Огни можно включать и выключать в настройках.',
      ],
      [
        'craft',
        'Мастерская',
        'Выберите материал в заказе, чтобы узнать рецепт. Когда всё сырьё собрано, можно сразу изготовить всю партию для заказа.',
      ],
      [
        'perks',
        'Развитие',
        'Улучшайте инструменты за материалы и монеты. Опыт даёт уровни и очки навыков. В рюкзаке можно посмотреть все свои достижения.',
      ],
    ]
    return (
      '<div class="guide-list">' +
      list
        .map(([icon, name, line]) => `<div>${art(icon)}<div><h4>${name}</h4><p>${line}</p></div></div>`)
        .join('') +
      '</div>' +
      separator('Клавиши') +
      '<dl class="keys">' +
      [
        ['Пробел', 'Добыча'],
        ['E', 'Собрать с земли'],
        ['Q', 'Ударить по искре'],
        ['F', 'Собрать растение'],
        ['V', 'Погладить зверька'],
        ['1–5', 'Перейти в локацию'],
        ['B · T · C · K · J', 'Вкладки меню'],
        ['M', 'Карта'],
        ['H', 'Фоторежим'],
        ['F1', 'Как играть'],
        ['Esc', 'Назад или настройки'],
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
    if (page === 'guide') return this.guide()
    if (page === 'confirm' || page === 'restore') {
      const reset = page === 'confirm'
      return `<div class="conclusion">${art(reset ? 'bag' : 'orders')}<h3>${reset ? 'Начать сначала?' : 'Заменить текущую игру?'}</h3>
        <p>${reset ? 'Все предметы, улучшения и заказы будут сброшены.' : 'В файле выполнено заказов по сюжету — ' + this.importedStep + ' из ' + orders.length + '. Текущий прогресс заменится данными из файла.'}</p>
        ${this.saves.ok ? '' : '<p>Автосохранение недоступно. Изменения останутся в этой вкладке до её закрытия. Скачайте файл, чтобы продолжить позже.</p>'}
        ${btn('export', glyph('Download', 17) + ' Скачать текущую игру', true, 'line')}
        ${btn(reset ? 'reset' : 'accept', reset ? 'Сбросить прогресс' : 'Загрузить сохранение', true, reset ? 'red' : 'solid')}${btn('config', 'Отмена', true, 'plain')}</div>`
    }
    const next = this.justUnlocked
    if (page === 'milestone' && next) {
      const finished = this.finishedZone ?? s.zone
      return `<div class="conclusion">
        ${chapterArt(finished)}
        <small>Работа завершена · ${orders[milestone(finished) - 1].landmark}</small>
        <h3>${locales[next].name}</h3>
        <p>${locales[next].description}</p>
        <div class="map-items">${raw[next].map((id) => '<div data-tip="' + items[id].name + '">' + art(id) + '</div>').join('')}</div>
        ${btn('go:' + next, 'В путь ' + glyph('ArrowRight', 17))}${btn('close', 'Остаться здесь', true, 'plain')}</div>`
    }
    if (page === 'end') {
      return `<div class="conclusion epilogue">
        ${chapterArt('snow')}<h3>Свет над долиной</h3>
        <p>Сперва на свет ответила лодка Саввы. Затем в окне мельницы замерцела свеча. У грота Барт поднял фонарь, а в роще Мира разожгла костёр.</p>
        <p>От вершины до старого дуба снова видна дорога домой.</p>
        <div class="stats"><div>${fig(s.step)}<span>Заказы</span></div><div>${fig(this.sim.level().level)}<span>Уровень</span></div><div>${fig(allIds.filter((k) => s.found[k]).length)}<span>Находки</span></div></div>
        <p class="aside">В долине остались просьбы жителей, редкие находки и достижения.</p>
        ${btn('close', 'Продолжить игру')}${btn('award', 'Мои успехи', true, 'line')}
      </div>`
    }
    return ''
  }
}
