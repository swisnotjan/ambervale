import {
  glyph,
  art,
  number,
  abbr,
  names,
  tabs,
  toolArt,
  friends,
  portrait,
  pairs,
  percent,
  join,
  activeOrder,
  canMake,
  readyTools,
  type Page,
  type Tab,
} from './parts'
import {
  type Simulation,
  type Zone,
  type Item,
  type Drop,
  locales,
  items,
  raw,
  canPay,
  planCraft,
  orders,
  MAX_LEVEL,
  zones,
} from '../sim'
import type { Preferences } from '../storage'
import type { World } from '../render/world'
import type { ScreenPoint } from '../render/weather'

const keyHints = ['B', 'T', 'C', 'K', 'J']
// Poses at wind-up, contact and recovery, as offsets relative to the illustration.
const swingPoses: Record<Zone, [string, string, string, number]> = {
  forest: [
    'rotate(24deg) scale(1.09)',
    'translate(-51%,-22%) rotate(-38deg) scale(.958)',
    'rotate(9deg) scale(1.04)',
    246,
  ],
  mine: [
    'translate(8%,-14%) rotate(31deg)',
    'translate(-53%,-17%) rotate(-44deg)',
    'translate(-9%,-13%) rotate(4deg)',
    255,
  ],
  meadow: [
    'translate(7%,-3%) rotate(23deg)',
    'translate(-64%,6%) rotate(-57deg)',
    'translate(-19%,13%) rotate(-24deg)',
    219,
  ],
  river: [
    'translate(-22%,8%) rotate(-22deg)',
    'translate(4%,-24%) rotate(32deg)',
    'translate(1%,6%) rotate(-7deg)',
    281,
  ],
  snow: [
    'translate(12%,-24%) rotate(18deg)',
    'translate(-48%,-15%) rotate(-33deg)',
    'translate(-11%,-16%) rotate(13deg)',
    267,
  ],
}
const screen = `
  <div id="hud">
    <div id="top-left">
      <button id="place" type="button" data-do="map" class="plaque" data-tip="Карта долины · M">
        <span class="place-art"></span>
        <span class="location-meta"><span class="place-name"></span>
          <span class="level-line"><span id="level"></span><span class="gauge xp"><i></i></span></span>
        </span>
        ${glyph('ChevronDown', 17)}
      </button>
    </div>
    <div id="top-right">
      <button id="supplies" type="button" data-do="bag" class="plaque"></button>
      ${join('mute', glyph('Volume2', 21), 'square plaque mute', 'Выключить звук')}
      ${join('config', glyph('Settings', 23), 'square plaque config', 'Настройки · Esc')}
    </div>
    <button id="task" type="button" data-do="task" class="plaque"></button>
    <div id="vitals" aria-hidden="true">
      <div class="vital-caption"><b></b><span></span></div>
      <div class="gauge hp"><i></i></div>
      <div id="tutorial"></div>
      <div id="spark-row" hidden><i></i><i></i><i></i></div>
    </div>
    <div id="prompt" aria-hidden="true"><div class="aim"><i></i><i></i><i></i><i></i></div><div class="swing"></div></div>
    <div id="bonus" hidden><span></span><i></i></div>
    <div id="precision" hidden>${glyph('Sparkles', 22)}</div>
    <nav id="dock" aria-label="Меню игры" class="plaque">
      ${tabs.map((key, i) => `<button type="button" id="nav-${key}" data-do="${key}" class="dock-tab" data-tip="${names[key]} · ${keyHints[i]}" aria-pressed="false">${art(key)}<span>${names[key]}</span><i hidden></i></button>`).join('')}
    </nav>
    <button type="button" id="travel" class="plaque" data-do="map" data-tip="Перейти в другую локацию · M">${art('map')}<span>Карта</span><i hidden></i></button>
    <div id="harvest-list"></div>
    <button id="sticky" data-do="stop" type="button" class="plaque" hidden><i></i>Остановить</button>
  </div>
  <div id="shade"></div>
  <div id="landmark" hidden><small></small><h2></h2>
    <button id="leave-view" type="button" class="plaque"><span></span>${glyph('ChevronRight', 18)}</button>
  </div>
  <section id="panel" role="dialog" aria-label="Меню" hidden></section>
  <div id="touch-fx" aria-hidden="true"></div>
  <div id="craft-fx" aria-hidden="true"></div>
  <aside id="toast" aria-live="polite"></aside>
  <div id="tooltip" role="tooltip" hidden></div>
  <div class="screen-fade" aria-hidden="true"></div>
  <input id="import" type="file" accept=".json,application/json" hidden>
`
const tag = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const put = (n: Element, s: string) => {
  if (n.textContent !== s) n.textContent = s
}
const html = (n: HTMLElement, s: string) => {
  if (n.dataset.content !== s) {
    n.innerHTML = s
    n.dataset.content = s
  }
}
function pop(n: HTMLElement, name = 'bump', ms = 380) {
  n.getAnimations().forEach((a) => {
    if (a.id === name) a.cancel()
  })
  n.animate([{ scale: '1' }, { scale: '1.135', offset: 0.27 }, { scale: '1' }], {
    duration: ms,
    easing: 'ease-out',
    id: name,
  })
}

export class Hud {
  private lastStroke?: { p: ScreenPoint; until: number }
  private cachedZone?: Zone
  manualSave(on: boolean) {
    const config = tag('#top-right .config')
    config.classList.toggle('manual', on)
    const hint = on ? 'Настройки · Скачайте прогресс вручную' : 'Настройки · Esc'
    config.dataset.tip = hint
    config.setAttribute('aria-label', hint)
  }
  private equipped = ''
  private schedule = 0
  private icons = new Map<Item, { node: HTMLElement; count: number; timer: number }>()
  readonly panel: HTMLElement
  private bar: HTMLElement
  private prompt: HTMLElement
  private fx: HTMLElement
  private bonus: HTMLElement
  private precision: HTMLElement
  private tip: HTMLElement
  private vitals: HTMLElement
  private notices: HTMLElement
  private cursor = { x: 0, y: 0 }
  private vitalsTop = 0
  private auto = false
  private sparkCount = -1
  private showingHint = false
  private dockY = 0
  private current?: Page
  private targetEl?: HTMLElement
  private plantText = ''
  constructor(
    private sim: Simulation,
    private w: World,
    private pref: Preferences,
  ) {
    tag('#ui').innerHTML = screen
    this.panel = tag('#panel')
    this.notices = tag('#toast')
    this.panel.addEventListener('scroll', () => this.syncScroll(), true)
    new ResizeObserver(() => this.syncScroll()).observe(this.panel)
    this.bar = tag('.hp i')
    this.prompt = tag('#prompt')
    this.fx = tag('#touch-fx')
    this.bonus = tag('#bonus')
    this.precision = tag('#precision')
    this.vitals = tag('#vitals')
    new ResizeObserver(() => this.layoutVitals()).observe(this.vitals)
    this.tip = tag('#tooltip')
    const root = tag('#ui')
    root.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]')
      if (t && t !== this.targetEl) {
        this.hideTip()
        this.targetEl = t
        this.schedule = window.setTimeout(() => {
          if (!t.isConnected) return
          put(this.tip, t.dataset.tip!)
          this.tip.hidden = false
          const p = t.getBoundingClientRect()
          this.tip.style.left =
            Math.max(
              9,
              Math.min(innerWidth - this.tip.offsetWidth - 9, p.x + p.width / 2 - this.tip.offsetWidth / 2),
            ) + 'px'
          this.tip.style.top = (p.y > 90 ? p.y - this.tip.offsetHeight - 9 : p.bottom + 9) + 'px'
        }, 480)
      }
    })
    root.addEventListener('pointerout', (e) => {
      if (!(e.relatedTarget instanceof Node) || !this.targetEl?.contains(e.relatedTarget)) this.hideTip()
    })
    document.addEventListener('pointerdown', () => this.hideTip())
    this.update()
  }
  hideTip() {
    window.clearTimeout(this.schedule)
    this.tip.hidden = true
    this.targetEl = undefined
  }
  resetMessages() {
    this.hideTip()
    this.icons.forEach((icon) => clearTimeout(icon.timer))
    this.icons.clear()
    tag('#toast').replaceChildren()
    tag('#harvest-list').replaceChildren()
    this.fx.replaceChildren()
  }
  get wide() {
    return innerWidth >= 960 && innerHeight >= 625
  }
  get isBook() {
    return !!this.current && tabs.includes(this.current as Tab)
  }
  get blocked() {
    return !!this.current && (!this.isBook || !this.wide)
  }
  update(side = -1) {
    const g = this.sim,
      s = g.s,
      z = s.zone,
      d = s.nodes[z],
      l = g.level(),
      p = this.pref
    document.documentElement.classList.toggle('still', !p.motion)
    if (z !== this.cachedZone) {
      document.body.dataset.place = z
      this.cachedZone = z
      html(tag('.place-art'), art(z))
      put(tag('.place-name'), locales[z].name)
      html(
        tag('#supplies'),
        [raw[z][0], raw[z][1], 'coin']
          .map(
            (id) =>
              `<span class="stock" data-tip="${id === 'coin' ? 'Монеты' : items[id as Item].name}">${art(id)}<b id="num-${id}"></b></span>`,
          )
          .join(''),
      )
      tag('#world').setAttribute('aria-keyshortcuts', 'Space E Q F V')
    }
    const tool = toolArt(z, s.tools[z])
    if (this.equipped !== tool) {
      this.equipped = tool
      html(tag('.swing'), art(tool))
    }
    const mute = tag('.mute')
    html(mute, glyph(p.muted ? 'VolumeX' : 'Volume2', 21))
    mute.dataset.tip = p.muted ? 'Включить звук' : 'Выключить звук'
    mute.setAttribute('aria-label', mute.dataset.tip)
    for (const id of [raw[z][0], raw[z][1], 'coin'] as const) {
      const n = tag('#num-' + id)
      const val = abbr(id === 'coin' ? s.coins : s.bag[id])
      if (n.textContent !== val && n.textContent && p.motion) pop(n.parentElement!)
      put(n, val)
    }
    const [main, secondary] = raw[z]
    tag('#supplies').setAttribute(
      'aria-label',
      'Рюкзак. ' +
        items[main].name +
        ' ' +
        number(s.bag[main]) +
        ', ' +
        items[secondary].name +
        ' ' +
        number(s.bag[secondary]) +
        ', монеты ' +
        number(s.coins),
    )
    tag('#world').setAttribute(
      'aria-label',
      locales[z].name +
        '. ' +
        locales[z].sources[d.variant] +
        '. Прочность ' +
        d.hp +
        ' из ' +
        d.max +
        '. Пробел для добычи, E для сбора.',
    )
    put(tag('#level'), 'Ур. ' + l.level)
    tag('.xp i').style.width = percent(l.filled, l.total)
    tag('.level-line').dataset.tip =
      l.level === MAX_LEVEL ? 'Высший уровень' : number(l.filled) + ' / ' + number(l.total) + ' опыта'
    const order = activeOrder(g, side)
    let ready = false
    if (order) {
      const paid = canPay(order.cost, s.bag),
        make = canMake(g, order.cost)
      ready = paid || make
      let info = pairs(order.cost)
      let [key, amt] = info.find(([k, n]) => n > s.bag[k]) ?? info[0]
      let count = s.bag[key]
      const plan = planCraft(order.cost, s.bag)
      const need = pairs(plan.needs)
      if (!ready && need.length) {
        const [item, miss] = need.find(([id]) => items[id].zone === z) ?? need[0]
        key = item
        count = s.bag[key]
        amt = count + miss
      }
      const line = paid
        ? glyph('Check', 17) + ' Заказ готов'
        : make
          ? glyph('Hammer', 16) + ' Можно изготовить'
          : art(key) +
            '<span>' +
            items[key].name +
            '</span><strong>' +
            abbr(Math.min(count, amt)) +
            ' / ' +
            abbr(amt) +
            '</strong>'
      html(
        tag('#task'),
        `<span class="bust">${art(portrait[order.zone])}</span><span class="todo"><span class="objective">${order.title}</span><span class="need">${line}</span></span>${glyph('ChevronRight', 18)}`,
      )
      tag('#task').classList.toggle('ready', ready)
    } else {
      html(
        tag('#task'),
        `<span class="bust">${art('tower')}</span><span class="todo"><span class="objective">Маяк зажжён</span><span class="need">Заказы жителей</span></span>${glyph('ChevronRight', 17)}`,
      )
      tag('#task').classList.remove('ready')
    }
    put(tag('.vital-caption b'), locales[z].sources[d.variant])
    put(tag('.vital-caption span'), d.hp + ' / ' + d.max)
    if (this.bar.dataset.max !== String(d.max)) {
      this.bar.dataset.max = String(d.max)
      this.bar.parentElement!.style.setProperty('--segment', 100 / d.max + '%')
    }
    this.bar.style.width = (100 * d.hp) / d.max + '%'
    if (s.stats.precise !== this.sparkCount) {
      this.sparkCount = s.stats.precise
      const row = tag('#spark-row')
      const wasHidden = row.hidden
      row.hidden = !this.sparkCount
      if (wasHidden !== row.hidden) this.layoutVitals()
      const n = this.sparkCount % 3
      Array.from(row.children).forEach((el, i) => el.classList.toggle('on', i < n))
      if (this.sparkCount > 0 && this.pref.motion) pop(row, 'precision')
    }
    const hint = p.showHints && s.stats.hits < 2
    put(tag('#tutorial'), hint ? 'Нажмите или удерживайте' : '')
    if (this.showingHint !== hint) {
      this.showingHint = hint
      this.layoutVitals()
    }
    const sign = (t: Tab, show: boolean, n?: number) => {
      const badge = tag('#nav-' + t + ' i')
      badge.hidden = !show
      badge.classList.toggle('badge', !!n)
      put(badge, n ? String(n) : '')
    }
    sign('orders', ready || s.contracts.some((o) => canPay(o.cost, s.bag)))
    sign('tools', readyTools(g).length > 0)
    sign('perks', s.points > 0, s.points)
    sign('craft', !!order && canMake(g, order.cost))
    tag('#travel i').hidden = !(
      order &&
      g.unlocked(order.zone) &&
      s.zone !== order.zone &&
      orders[s.step - 1]?.unlock === order.zone
    )
  }
  setPage(page?: Page) {
    this.hideTip()
    tag('#craft-fx').replaceChildren()
    if (this.current !== page && page && (!this.wide || !tabs.includes(page as Tab)))
      tag('#toast').replaceChildren()
    if (!page) this.floatNotices()
    this.current = page
    document.body.classList.toggle('panel-open', !!page)
    document.body.classList.toggle('book-open', this.isBook)
    document.body.classList.toggle('blocked', this.blocked)
    this.panel.hidden = !page
    if (page) {
      this.panel.setAttribute('aria-label', names[page])
      this.panel.dataset.page = page
      this.panel.className = this.isBook ? 'ledger' : 'dialog ' + page
    }
    for (const key of tabs) tag('#nav-' + key).setAttribute('aria-pressed', String(page === key))
    this.resize()
  }
  landmark(name?: string, replay = false) {
    document.body.classList.toggle('viewing', !!name)
    tag('#landmark').hidden = !name
    if (name) {
      put(tag('#landmark small'), replay ? locales[this.w.zone].name : 'Работа завершена')
      put(tag('#landmark h2'), name)
      put(tag('#leave-view span'), replay ? 'К карте' : 'Дальше')
      tag('#leave-view').focus({ preventScroll: true })
    }
  }
  resize() {
    document.body.classList.toggle('blocked', this.blocked)
    this.panel.setAttribute('aria-modal', String(this.blocked))
    tag('#hud').inert = this.blocked
    this.w.canvas.inert = this.blocked
    this.placeNotices()
    this.w.panelWidth(this.isBook && this.wide ? this.panel.offsetWidth + 24 : 0)
    const p = tag('#nav-bag img').getBoundingClientRect()
    this.w.bag = { x: p.left + p.width / 2, y: p.top + p.height / 2 }
    this.dockY = tag('#dock').getBoundingClientRect().top
    this.layoutVitals()
  }
  floatNotices() {
    if (this.notices.parentElement !== tag('#ui')) tag('#ui').append(this.notices)
  }
  placeNotices() {
    const close = this.panel.querySelector('header .close')
    if (!this.blocked || !close) this.floatNotices()
    else {
      while (this.notices.childElementCount > 1) this.notices.firstElementChild!.remove()
      close.before(this.notices)
    }
    this.syncScroll()
  }
  syncScroll() {
    const scroll = this.panel.querySelector<HTMLElement>('.scroll')
    const arrow = this.panel.querySelector<HTMLElement>('.more-content')
    if (!scroll || !arrow) return
    const more = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop > 7
    scroll.classList.toggle('continues', more)
    if (!more && arrow === document.activeElement) scroll.focus({ preventScroll: true })
    arrow.hidden = !more
    if (more) arrow.style.top = scroll.offsetTop + scroll.clientHeight - 25 + 'px'
  }
  private layoutVitals() {
    const w = this.w
    const desired = w.height * [0.762, 0.755, 0.776, 0.726, 0.763][zones.indexOf(w.zone)]
    const gap = w.height < 625 ? 10 : 17
    const aboveDock =
      this.dockY - gap - this.vitals.offsetHeight - (this.auto ? 38 : 0) - (this.sparkCount > 0 ? 13 : 0)
    this.vitalsTop = Math.max(w.height * 0.53, Math.min(desired, aboveDock))
    this.vitals.style.top = this.vitalsTop + 'px'
  }
  tipAt(p: ScreenPoint) {
    this.cursor = p
  }
  setAuto(running: boolean) {
    if (running === this.auto) return
    this.auto = running
    tag('#sticky').hidden = !running
    this.layoutVitals()
  }
  private position(a: HTMLElement, p: ScreenPoint) {
    a.style.transform = 'translate3d(' + p.x + 'px,' + p.y + 'px,0)'
  }
  ingredients(selector = '.require .art') {
    if (!this.pref.motion) return []
    const area = this.panel.querySelector('.scroll')?.getBoundingClientRect()
    return Array.from(this.panel.querySelectorAll<HTMLImageElement>(selector))
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { x: r.x + r.width * 0.5, y: r.y + r.height * 0.5, src: el.src, el }
      })
      .filter((p) => area && p.y >= area.top && p.y <= area.bottom)
  }
  assemble(selector: string, inputs: ReturnType<Hud['ingredients']>) {
    if (!this.pref.motion) return
    const outputs = this.ingredients(selector),
      layer = tag('#craft-fx')
    if (!outputs.length) return
    layer.replaceChildren()
    function animate(el: HTMLElement, frames: Keyframe[], duration: number, delay = 0) {
      layer.append(el)
      const effect = el.animate(frames, { duration, delay, fill: 'both', easing: 'ease-out' })
      effect.onfinish = () => el.remove()
    }
    inputs.slice(0, 7).forEach(({ src, x, y }, i) => {
      const out = outputs[i % outputs.length]
      const img = new Image()
      img.src = src
      img.className = 'art'
      img.style.left = x - 17 + 'px'
      img.style.top = y - 17 + 'px'
      const dx = out.x - x,
        dy = out.y - y,
        sign = i % 2 ? -1 : 1
      animate(
        img,
        [
          { transform: 'scale(.72)', opacity: 0 },
          {
            transform:
              'translate(' +
              (dx * 0.39 + 34 * sign) +
              'px,' +
              (dy * 0.48 - 24) +
              'px) scale(1.05) rotate(' +
              17 * sign +
              'deg)',
            opacity: 1,
            offset: 0.49,
          },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.43)', opacity: 0 },
        ],
        303,
        i * 24,
      )
    })
    outputs.forEach(({ x, y, el }, i) => {
      const delay = (inputs.length ? 203 : 0) + i * 28
      el.animate(
        [
          { scale: '1' },
          { scale: '.84', rotate: '-6deg' },
          { scale: '1.22', rotate: '7deg', filter: 'brightness(1.22)' },
          { scale: '1' },
        ],
        { duration: 409, delay, easing: 'ease-out' },
      )
      for (let n = 0; n < 6; n++) {
        const a = (n / 6 + 0.095) * 2 * Math.PI,
          r = 22 + Math.random() * 18
        const dot = document.createElement('i')
        dot.style.left = x - 4 + 'px'
        dot.style.top = y - 4 + 'px'
        animate(
          dot,
          [
            { opacity: 0, transform: 'scale(.45)' },
            { opacity: 1, offset: 0.185 },
            {
              opacity: 0,
              transform:
                'translate(' + Math.sin(a) * r + 'px,' + Math.cos(a) * r + 'px) rotate(71deg) scale(1.18)',
            },
          ],
          434,
          delay + 41 + n * 16,
        )
      }
    })
  }
  sync(remaining: number, mark: ScreenPoint | null, holding = false) {
    const w = this.w,
      s = this.sim.s
    const hover = w.aim === 'source' || w.aim === 'special'
    if (this.lastStroke && (this.current || performance.now() >= this.lastStroke.until))
      this.lastStroke = undefined
    this.prompt.hidden =
      this.blocked ||
      (!w.ready && !this.lastStroke) ||
      !(hover || holding || this.lastStroke || (s.stats.hits === 0 && this.pref.showHints))
    this.prompt.classList.toggle('automatic', !hover && (holding || !!this.lastStroke))
    const pos = hover ? this.cursor : (this.lastStroke?.p ?? w.target)
    const d = Math.min(84, Math.max(46, w.height * 0.0715))
    this.prompt.classList.toggle(
      'left',
      pos.x + 1.93 * d > w.width ||
        (!!mark && mark.x > pos.x && mark.x - pos.x < d * 1.95 && Math.abs(mark.y - pos.y) < d * 0.83),
    )
    this.position(this.prompt, pos)
    this.prompt.classList.toggle('mini', w.aim === 'special')
    w.canvas.classList.toggle('striking', !this.prompt.hidden && hover)
    const base = w.base
    this.vitals.style.left = base.x + 'px'
    this.vitals.classList.toggle('swap', !w.ready)
    this.bonus.hidden = !w.plant
    if (w.plant) {
      const p = w.crop
      this.position(this.bonus, {
        x: Math.min(w.width - 74, Math.max(74, p.x)),
        y: p.y - Math.max(w.scale * 0.87, 39),
      })
      const name = locales[w.zone].special
      if (this.plantText !== name) {
        put(this.bonus.querySelector('span')!, name)
        this.plantText = name
      }
      this.bonus.style.setProperty('--remaining', remaining * 100 + '%')
    }
    this.precision.hidden = !mark
    if (mark) this.position(this.precision, mark)
  }
  blow(p: ScreenPoint, hit: number, critical: boolean, coin: boolean, burst = false) {
    if (this.pref.motion) {
      if (hit) {
        const [start, contact, back, duration] = swingPoses[this.w.zone]
        const tool = tag('.swing')
        this.lastStroke = { p, until: performance.now() + duration * 0.79 }
        tool.getAnimations().forEach((a) => a.cancel())
        tool.animate(
          [
            { transform: start },
            { transform: contact, offset: 0.226 },
            { transform: back, offset: 0.711 },
            { transform: 'none' },
          ],
          { duration, easing: 'ease-out' },
        )
      }
      const ring = document.createElement('i')
      ring.className = 'hit-ring' + (critical ? ' golden' : '')
      ring.style.left = p.x + 'px'
      ring.style.top = p.y + 'px'
      this.fx.append(ring)
      window.setTimeout(() => ring.remove(), 420)
    }
    if (burst) {
      const prize = document.createElement('span')
      prize.className = 'cache-burst'
      prize.textContent = 'Золотая россыпь!'
      prize.style.left = Math.min(innerWidth - 98, Math.max(98, p.x)) + 'px'
      prize.style.top = Math.max(138, p.y - 47) + 'px'
      this.fx.append(prize)
      window.setTimeout(() => prize.remove(), 1230)
    }
    if (!this.pref.numbers || !hit) return
    const n = document.createElement('strong')
    n.className = 'damage' + (critical ? ' crit' : '')
    n.innerHTML =
      (critical ? glyph('Zap', 22) : '') + '−' + hit + (coin ? '<small>' + art('coin') + ' +1</small>' : '')
    n.style.left = p.x - 26 - Math.random() * 23 + 'px'
    n.style.top = p.y - 17 + 'px'
    this.fx.append(n)
    setTimeout(() => n.remove(), 831)
  }
  greet(p: ScreenPoint, first: boolean) {
    const friend = friends[this.sim.s.zone]
    if (first) this.toast(friend.name, friend.icon, 'Новая встреча')
    const n = document.createElement('span')
    n.className = 'hearts'
    n.innerHTML = '<i>♥</i><i>♥</i><i>♥</i>'
    n.style.left = p.x + 'px'
    n.style.top = p.y - 36 + 'px'
    this.fx.append(n)
    setTimeout(() => n.remove(), 1350)
  }
  pickup(d: Drop, p: ScreenPoint, rare: boolean) {
    if (rare && this.pref.motion) {
      const sparkle = document.createElement('i')
      sparkle.className = 'hit-ring golden'
      sparkle.style.left = p.x + 'px'
      sparkle.style.top = p.y + 'px'
      this.fx.append(sparkle)
      window.setTimeout(() => sparkle.remove(), 390)
    }
    if (rare)
      this.toast(
        items[d.id].name + '  +' + d.count,
        d.id,
        items[d.id].kind === 'rare' ? 'Редкая находка' : 'Собрано',
      )
    if (this.pref.motion) pop(tag('#nav-bag img'), 'grab', 232)
    const list = tag('#harvest-list')
    let e = this.icons.get(d.id)
    if (!e) {
      const node = document.createElement('div')
      node.className = 'gain' + (rare ? ' special' : '')
      node.innerHTML = art(d.id) + '<span>' + items[d.id].name + '</span><b></b>'
      list.append(node)
      e = { node, count: 0, timer: 0 }
      this.icons.set(d.id, e)
    }
    e.count += d.count
    put(e.node.querySelector('b')!, '+' + number(e.count))
    if (this.pref.motion) pop(e.node.querySelector('b')!, 'jump', 220)
    clearTimeout(e.timer)
    e.timer = window.setTimeout(() => {
      e!.node.classList.add('vanish')
      setTimeout(() => e!.node.remove(), 280)
      this.icons.delete(d.id)
    }, 1750)
  }
  toast(text: string, icon: string, small = '') {
    const list = tag('#toast'),
      box = document.createElement('div')
    box.className = 'notice plaque'
    box.innerHTML =
      art(icon) + '<span>' + (small ? '<small>' + small + '</small>' : '') + '<b>' + text + '</b></span>'
    list.append(box)
    const limit = this.blocked || innerWidth <= 730 || innerHeight < 480 ? 1 : 2
    while (list.childElementCount > limit) list.firstElementChild!.remove()
    const stay = this.blocked ? 1970 : 2670
    window.setTimeout(() => box.classList.add('vanish'), stay)
    window.setTimeout(() => box.remove(), stay + 295)
  }
  transition(f: () => void, destination?: Zone) {
    const el = tag('.screen-fade')
    if (destination) {
      el.dataset.place = destination
      el.innerHTML = `<div class="waypoint">${art(destination)}</div><b>${locales[destination].name}</b>`
    } else {
      delete el.dataset.place
      el.replaceChildren()
    }
    el.classList.add('veil')
    setTimeout(
      () => {
        f()
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('veil')))
      },
      this.pref.motion ? 204 : 12,
    )
  }
}
