import type { World } from '../render/world'
import { OutingModels, type Board } from '../render/outing'
import { Outing } from '../sim/outing'
import { playStars, outings, hearts, invited, items, type Simulation, type Zone } from '../sim'
import type { Sound } from '../sound'
import { art, friends, glyph, number } from './parts'
import './outing.css'

function prompt(z: Zone, game: Outing) {
  if (z === 'forest') return 'Catch the falling acorns'
  if (z === 'river') return 'Tap when the ring turns green'
  if (z === 'mine') return game.preview ? 'Watch the lights' : 'Repeat the pattern'
  if (z === 'snow') return game.preview ? 'Remember the pairs' : 'Match the pairs'
  return 'Trace the golden flowers'
}
const stars = (z: Zone, score: number) =>
  Array.from(
    { length: 3 },
    (_, i) => '<i class="' + (playStars(z, score) > i ? 'earned' : '') + '">' + glyph('Star', 22) + '</i>',
  ).join('')

export class FieldPlay {
  private root = document.createElement('section')
  private hud = document.getElementById('ui')!
  private scene?: OutingModels
  private game?: Outing
  private spots: HTMLButtonElement[] = []
  private aim?: HTMLElement
  private meters!: HTMLElement
  private instructions!: HTMLElement
  private trail?: HTMLElement
  private time!: HTMLElement
  private result!: HTMLElement
  private score = -1
  private t = 0
  private captured?: number
  private over = 0
  private view: Board = { x: 0, y: 0, span: 0 }
  constructor(
    private w: World,
    private sim: Simulation,
    private audio: Sound,
    private credit: () => void,
    private leave: () => void,
  ) {
    const e = this.root
    e.hidden = true
    e.id = 'outing'
    e.tabIndex = -1
    e.setAttribute('role', 'dialog')
    e.setAttribute('aria-modal', 'true')
    document.body.append(e)
    e.addEventListener('contextmenu', (ev) => ev.preventDefault())
    e.addEventListener('click', (ev) => {
      const b = (ev.target as HTMLElement).closest<HTMLElement>('button')
      if (b?.classList.contains('finish-outing')) this.close()
      else if (ev.detail === 0 && b?.dataset.target) this.game?.choose(Number(b.dataset.target))
    })
    e.addEventListener('pointerdown', (ev) => {
      if (!ev.isPrimary || ev.button !== 0 || (ev.target as HTMLElement).closest('.finish-outing')) return
      this.captured = ev.pointerId
      try {
        e.setPointerCapture(ev.pointerId)
      } catch {}
      this.aimAt(ev, false)
    })
    e.addEventListener('pointermove', (ev) => {
      const z = this.game?.z
      if (z === 'forest' || z === 'meadow') this.aimAt(ev, true)
    })
    const release = () => {
      this.captured = undefined
    }
    e.addEventListener('pointerup', release)
    e.addEventListener('pointercancel', release)
    window.addEventListener('blur', release)
  }
  get active() {
    return !!this.game
  }
  start(keyboard: boolean) {
    if (this.game || !invited(this.sim.s)) return
    const z = this.sim.s.zone,
      profile = outings[z]
    this.game = new Outing(z, Math.random, !this.w.motion)
    this.scene = new OutingModels(this.w, this.game)
    this.w.outing(true)
    this.hud.inert = this.w.canvas.inert = true
    document.body.classList.add('on-outing')
    this.score = -1
    this.t = this.over = 0
    const e = this.root
    e.hidden = false
    e.classList.remove('rewarding')
    e.classList.toggle('keyboard', keyboard)
    e.dataset.region = z
    e.setAttribute('aria-label', profile.name)
    e.innerHTML = `<div class="outing-top">
      <div class="outing-head plaque">${art(friends[z].icon)}
        <span><strong>${profile.name}</strong><span class="outing-rule" aria-live="polite"></span></span>
      </div>
      <button type="button" class="plaque finish-outing" aria-label="Leave game" title="Leave game · Esc">${glyph('X', 20)}</button>
    </div>
    <div class="targets">
    ${z === 'meadow' ? '<span class="trail"></span>' : ''}
    ${this.game.spots
      .map(
        (q) => `<button type="button" class="spot" data-target="${q.id}" aria-label="Target ${q.id + 1}">
      <kbd>${z === 'river' ? 'Space' : q.id + 1}</kbd>
      ${z === 'river' ? '<span class="strike-zone"></span><span class="hook"></span>' : ''}</button>`,
      )
      .join('')}
    </div>
    <div class="outing-bottom">
      <div class="outing-track plaque">
        <div class="outing-score" aria-live="polite"></div>
        <div class="outing-clock"><i></i></div>
      </div>
    </div>
    <div class="outing-won plaque" role="status" hidden></div>`
    this.spots = [...e.querySelectorAll<HTMLButtonElement>('.spot')]
    this.trail = e.querySelector<HTMLElement>('.trail') ?? undefined
    this.aim = e.querySelector<HTMLElement>('.hook') ?? undefined
    this.meters = e.querySelector('.outing-score')!
    this.instructions = e.querySelector('.outing-rule')!
    this.time = e.querySelector('.outing-clock i')!
    this.result = e.querySelector('.outing-won')!
    e.focus({ preventScroll: true })
    this.audio.cue('open')
    this.frame(0)
  }
  private close() {
    if (!this.game) return
    this.scene?.dispose()
    this.scene = undefined
    this.game = undefined
    this.hud.inert = this.w.canvas.inert = false
    this.root.hidden = true
    this.root.replaceChildren()
    this.w.outing(false)
    this.w.canvas.focus({ preventScroll: true })
    this.captured = undefined
    document.body.classList.remove('on-outing')
    this.audio.cue('tap')
    this.leave()
  }
  private aimAt(ev: PointerEvent, panning: boolean) {
    const r = this.game
    if (!r || r.done || this.t < 0.51) return
    if (panning && this.captured !== ev.pointerId && (ev.pointerType !== 'mouse' || r.z !== 'forest')) return
    if (r.z === 'river') {
      r.choose(0)
      return
    }
    const x = (ev.clientX - this.view.x) / this.view.span,
      y = (ev.clientY - this.view.y) / this.view.span
    for (const q of r.spots) {
      if (!q.show || q.matched) continue
      const d = Math.hypot(x - q.x, y - q.y)
      const reach = Math.max(q.r, 23 / this.view.span)
      if (d < reach) {
        r.choose(q.id)
        return
      }
    }
  }
  key(e: KeyboardEvent) {
    const r = this.game
    if (!r || e.metaKey || e.altKey || e.ctrlKey) return
    this.root.classList.add('keyboard')
    const k = e.code
    if (k === 'Tab') {
      const buttons = [...this.root.querySelectorAll('button')].filter((el) => el.offsetWidth)
      const start = buttons.indexOf(document.activeElement as HTMLButtonElement)
      if (start < 0 || (start === 0 && e.shiftKey) || (start === buttons.length - 1 && !e.shiftKey)) {
        e.preventDefault()
        buttons[e.shiftKey ? buttons.length - 1 : 0]?.focus({ preventScroll: true })
      }
      return
    }
    if (e.target !== this.root && (k === 'Space' || k === 'Enter')) return
    e.preventDefault()
    if (e.repeat) return
    if (k === 'Escape' || (r.done && (k === 'Enter' || k === 'Space'))) this.close()
    else if (this.t >= 0.51) {
      if (/^Digit[1-9]$/.test(k)) r.choose(Number(k.slice(-1)) - 1)
      if (r.z === 'river' && (k === 'Space' || k === 'Enter')) r.choose(0)
    }
  }
  private finish(r: Outing) {
    for (const float of this.root.querySelectorAll('.plus-one')) float.remove()
    this.root.classList.add('rewarding')
    const score = r.right,
      b = this.sim.s.bonds[r.z]
    const best = b.best,
      before = hearts(b),
      loot = this.sim.finishOuting(score)
    this.over = loot ? 3.51 : 1.961
    const title = loot
      ? score === r.goal
        ? 'Perfect!'
        : best > 0 && score > best
          ? 'Personal best'
          : 'Well played'
      : 'Try again anytime'
    const level = hearts(b)
    if (loot) {
      this.audio.cue('quest')
      this.w.visitor.greet()
      if (this.w.motion) this.w.weather.golden(0, 1.76, 1.17)
      this.credit()
    }
    const goods =
      loot
        ?.map((d) => '<span title="' + items[d.id].name + '">' + art(d.id) + ' +' + number(d.count) + '</span>')
        .join('') ?? ''
    const change = level > before ? '<b>♥ ' + level + ' / 5 · +' + level * 2 + '% yield</b>' : ''
    this.result.innerHTML = `${art(friends[r.z].icon)}
      <strong>${title}</strong>
      <div class="outing-rewards">${goods}</div>${change}`
    this.result.hidden = false
  }
  private feedback(r: Outing) {
    for (const ev of r.drain()) {
      const slot = this.spots[ev.id]
      if (ev.type === 'hit') {
        this.scene!.pulse(ev.id)
        this.audio.cue('pickup')
        if (this.w.motion) {
          const q = r.spots[ev.id]
          const hit = document.createElement('b')
          hit.className = 'plus-one'
          hit.style.left = this.view.x + this.view.span * q.x + 'px'
          hit.style.top = this.view.y + this.view.span * q.y + 'px'
          hit.textContent = '+1'
          this.root.append(hit)
          setTimeout(() => hit.remove(), 630)
        }
      } else if (ev.type === 'watch') {
        this.audio.hit(false, true, false)
      } else {
        this.audio.cue(ev.type === 'miss' ? 'tap' : 'open')
        if (ev.type === 'miss') {
          slot.classList.add('oops')
          setTimeout(() => slot.classList.remove('oops'), 365)
        }
      }
    }
  }
  private refresh(r: Outing) {
    if (r.right !== this.score) {
      this.score = r.right
      this.meters.innerHTML = `<span>${stars(r.z, r.right)}</span><b>${r.right} / ${r.goal}</b>`
    }
    const remaining = r.remaining
    this.time.style.transform = 'scaleX(' + remaining + ')'
    this.time.classList.toggle('urgent', remaining < 0.232)
    const instruction = prompt(r.z, r)
    if (this.instructions.textContent !== instruction) this.instructions.textContent = instruction
    const b = this.view
    const late = !r.done && this.t > 0.4
    let current
    for (const q of r.spots) {
      const el = this.spots[q.id]
      el.hidden = !q.show || (q.matched && r.z === 'meadow')
      el.classList.toggle('glow', q.lit)
      if (el.hidden) continue
      const w = Math.max(43, 2 * b.span * q.r)
      const x = Math.round(b.x + q.x * b.span),
        y = Math.round(b.y + q.y * b.span)
      const target = {
        forest: 'Acorn',
        mine: ['Blue', 'Orange', 'Purple'][q.id] + ' crystal',
        meadow: q.lit ? 'Golden flower' : 'Flower',
        river: r.green ? 'Catch!' : 'Wait for the bite',
        snow: q.open ? ['Star', 'Heart', 'Diamond', 'Butterfly'][q.value] : 'Snow tile',
      }[r.z]
      const name = target + ' ' + (q.id + 1) + (q.matched ? ' · Matched' : q.lit && r.z === 'mine' ? ' · Lit' : '')
      if (el.getAttribute('aria-label') !== name) el.setAttribute('aria-label', name)
      if (q.lit) current = { x, y }
      el.style.width = el.style.height = Math.round(w) + 'px'
      el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)'
      el.classList.toggle('matched', q.matched)
      el.classList.toggle('bite', r.green)
      el.classList.toggle('cast', late && !q.open)
      if (this.aim) this.aim.style.transform = 'translate(-50%,-50%) scale(' + r.ring + ')'
    }
    if (this.trail) {
      const next = r.nextFlower
      this.trail.hidden = !next || !current
      if (next && current) {
        const dx = b.x + next.x * b.span - current.x,
          dy = b.y + next.y * b.span - current.y
        this.trail.style.width = Math.hypot(dx, dy) + 'px'
        this.trail.style.transform =
          'translate(' + current.x + 'px,' + current.y + 'px) rotate(' + Math.atan2(dy, dx) + 'rad)'
      }
    }
  }
  frame(dt: number) {
    const w = this.w,
      g = this.game
    if (!g || !this.scene) return
    const span = Math.max(165, Math.min(w.width - 24, w.height - (w.height > 460 ? 188 : 105), 693))
    const b = this.view
    b.x = (w.width - span) * 0.5
    b.y = (w.height - span) * 0.5 + Math.min(16, w.height * 0.026)
    b.span = span
    if (this.over > 0) {
      this.over -= dt
      if (this.over <= 0) {
        this.close()
        return
      }
    } else {
      this.t += dt
      if (this.t > 0.562) g.step(dt)
      this.feedback(g)
      this.refresh(g)
      if (g.done) this.finish(g)
    }
    this.scene.update(b, dt)
  }
}
