import {
  built,
  colorways,
  homeBonus,
  homeName,
  homeIcon,
  project,
  totalBuilt,
  totalVoyages,
  zones,
  type Simulation,
  type Zone,
} from '../sim'
import type { World } from '../render/world'
import { PortScene } from '../render/port'
import { plots } from '../render/coast'
import { clamp } from '../render/math'
import type { Sound } from '../sound'
import { art, glyph, number, type Icon } from './parts'
import { savePicture } from './photo'
import './port.css'

type Position = { x: number; y: number }
const btn = (id: string, label: string, icon: Icon, cls = '') =>
  `<button type="button" class="${cls}" data-port="${id}" aria-label="${label}" title="${label}">${glyph(icon, 20)}</button>`
const control = (id: string) => `[data-port="${id}"]`

/** One island and five plots. Selection changes the view only. Following an
 * order is an explicit action, so touring won't replace a pinned request. */
export class Port {
  private scene?: PortScene
  private panel = document.getElementById('ui')!
  private root = document.createElement('section')
  private pointers = new Map<number, Position>()
  private press?: Position
  private markers = new Map<Zone, HTMLElement>()
  private tip: HTMLElement
  private palette = false
  private capture = false
  private resetNote = 0
  private zoomDistance = 0
  private drag = 0
  private status: HTMLElement
  private dock: HTMLElement
  constructor(
    private world: World,
    private sim: Simulation,
    private audio: Sound,
    private leave: (open?: Zone) => void,
    private save: () => void,
  ) {
    const el = this.root
    el.id = 'port'
    el.hidden = true
    el.tabIndex = -1
    el.setAttribute('role', 'dialog')
    el.setAttribute('aria-modal', 'true')
    el.setAttribute('aria-label', 'Amberport')
    el.innerHTML = `<div class="port-top">
        <button type="button" data-port="overview" class="plaque nameplate" title="Island view" aria-description="Island view"></button>
        <div class="plaque port-tools">
          ${btn('reset', 'Reset camera', 'RotateCcw')}
          ${btn('photo', 'Save photo', 'Camera')}
          ${btn('exit', 'Back to the valley', 'X')}
        </div>
      </div>
      <div class="port-hint"></div>
      <div class="port-markers plaque"></div>
      <div class="port-controls">
        <div class="port-alert" role="status"></div>
        <div class="port-strip"></div>
      </div>`
    this.tip = el.querySelector('.port-hint')!
    this.status = el.querySelector('.port-alert')!
    this.dock = el.querySelector('.port-strip')!
    document.body.append(el)
    el.addEventListener('pointerdown', this.pointerDown)
    el.addEventListener('pointermove', this.pointerMove)
    el.addEventListener('pointerleave', () => {
      if (this.scene) this.scene.hover = undefined
    })
    el.addEventListener('pointerup', this.pointerUp)
    el.addEventListener('pointercancel', this.cancel)
    window.addEventListener('blur', this.cancel)
    el.addEventListener('contextmenu', (ev) => ev.preventDefault())
    el.addEventListener('click', (ev) => {
      const t = (ev.target as HTMLElement).closest<HTMLElement>('[data-port]')
      if (t?.dataset.port) this.action(t.dataset.port)
    })
    el.addEventListener(
      'wheel',
      (ev) => {
        ev.preventDefault()
        this.scene?.zoom(Math.exp(clamp(-ev.deltaY * (ev.deltaMode ? 0.04 : 0.00143), -0.27, 0.27)))
      },
      { passive: false },
    )
  }
  get active() {
    return !!this.scene
  }
  show(zone?: Zone, finished = '') {
    const state = this.sim.s
    this.status.textContent = ''
    this.palette = false
    this.panel.inert = this.world.canvas.inert = true
    this.root.hidden = false
    document.body.classList.add('at-port')
    this.scene = new PortScene(this.world, state)
    this.scene.select(zone, !!finished)
    this.audio.location('river')
    this.audio.cue(finished ? 'quest' : 'open')
    this.markers.clear()
    const rail = this.root.querySelector<HTMLElement>('.port-markers')!
    rail.innerHTML = zones
      .map((z, i) => {
        const level = built(state, z),
          description = homeName[z] + ' · ' + level + ' / 10'
        return `<button type="button" data-port="visit:${z}" class="plot${level === 10 ? ' complete' : ''}" aria-label="${description}" title="${description}  [${i + 1}]">
        ${art(homeIcon[z])}<strong>${level === 10 ? glyph('Check', 14) : level}</strong>
      </button>`
      })
      .join('')
    for (const z of zones) this.markers.set(z, this.root.querySelector(control('visit:' + z))!)
    this.controls()
    this.root.focus({ preventScroll: true })
    if (finished) this.notice(finished, 3800)
    this.render(0)
  }
  private hide(z?: Zone) {
    this.cancel()
    this.audio.location(this.sim.s.zone)
    this.audio.cue('tap')
    this.scene?.dispose()
    this.scene = undefined
    this.panel.inert = this.world.canvas.inert = false
    this.root.hidden = true
    document.body.classList.remove('at-port')
    this.world.canvas.focus({ preventScroll: true })
    this.leave(z)
  }
  private cancel = () => {
    this.pointers.clear()
    this.press = undefined
    this.root.classList.remove('drag')
  }
  private pointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button,.port-strip')) return
    const p = { x: e.clientX, y: e.clientY }
    this.pointers.set(e.pointerId, p)
    this.press = this.pointers.size === 1 ? p : undefined
    if (this.scene) this.scene.hover = undefined
    this.drag = 0
    this.zoomDistance = 0
    try {
      this.root.setPointerCapture(e.pointerId)
    } catch {}
    this.root.classList.add('drag')
  }
  private pick(e: PointerEvent) {
    const scene = this.scene
    if (!scene || scene.selected) return
    let best: Zone | undefined
    let max = Math.max(42, Math.min(this.world.width / 10.8, this.world.height / 7.96))
    for (const z of zones) {
      const p = scene.marker(z)
      const dist = Math.hypot(e.clientX - p.x, (e.clientY - p.y) * 1.1)
      if (dist < max) {
        max = dist
        best = z
      }
    }
    return best
  }
  private pointerMove = (e: PointerEvent) => {
    const p = this.pointers.get(e.pointerId)
    if (!this.scene) return
    if (!p) {
      if (e.pointerType === 'touch' || this.scene.selected) return
      const button = (e.target as HTMLElement).closest<HTMLElement>('button')
      this.scene.hover = button ? (button.dataset.port?.split(':')[1] as Zone | undefined) : this.pick(e)
      return
    }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (this.pointers.size === 1) {
      this.drag += Math.hypot(e.clientX - p.x, e.clientY - p.y)
      if (this.drag > 4) this.scene.orbit(e.clientX - p.x, e.clientY - p.y)
    } else {
      const [a, b] = this.pointers.values(),
        d = Math.hypot(a.x - b.x, a.y - b.y)
      if (this.zoomDistance > 5 && d > 5) this.scene.zoom(d / this.zoomDistance)
      this.zoomDistance = d
    }
  }
  private pointerUp = (e: PointerEvent) => {
    if (!this.pointers.delete(e.pointerId) || !this.scene) return
    if (!this.pointers.size) {
      const tap = this.press && this.drag < 7
      this.cancel()
      if (!tap) return
      if (this.palette) {
        this.action('paint')
        return
      }
      if (this.scene.selected) return
      const nearest = this.pick(e)
      if (nearest) this.action('visit:' + nearest)
    }
  }
  private notice(text: string, duration = 2100) {
    this.status.textContent = text
    clearTimeout(this.resetNote)
    this.resetNote = window.setTimeout(() => (this.status.textContent = ''), duration)
  }
  private controls() {
    const scene = this.scene
    if (!scene) return
    const s = this.sim.s,
      selected = scene.selected
    const z = selected ?? s.harbor.focus,
      dock = s.harbor.docks[z],
      level = built(s, z)
    const home = this.root.querySelector<HTMLElement>(control('overview'))!
    const trips = totalVoyages(s)
    const label = selected ? homeName[z] : 'Amberport'
    const progress = selected
      ? level + ' / 10' + (homeBonus(dock.loads) ? ' · +' + homeBonus(dock.loads) + '% yield' : '')
      : totalBuilt(s) + ' / 50' + (trips ? ' · ' + number(trips) + (trips === 1 ? ' voyage' : ' voyages') : '')
    home.innerHTML =
      (selected ? glyph('ArrowLeft', 20) : '') +
      art(selected ? homeIcon[z] : 'harbor') +
      `<span>${label} <small>${progress}</small></span>`
    this.root.querySelector<HTMLElement>('.port-markers')!.hidden = !!selected
    scene.hover = undefined
    this.dock.hidden = !selected
    let swatches = ''
    if (this.palette && selected) {
      swatches =
        '<div class="swatches plaque">' +
        colorways
          .map(({ name, loads, color }, i) => {
            const locked = loads > dock.loads,
              chosen = i === dock.color
            const title =
              name +
              (locked
                ? ' · ' +
                  number(loads - dock.loads) +
                  ' more ' +
                  (loads - dock.loads === 1 ? 'shipment' : 'shipments')
                : '')
            return `<button type="button" style="--paint:#${(color || plots[z].paint).toString(16).padStart(6, '0')}" data-port="color:${i}" aria-label="${title}" title="${title}" aria-pressed="${chosen}">
          ${locked ? glyph('LockKeyhole', 15) : chosen ? glyph('Check', 18) : ''}</button>`
          })
          .join('') +
        '</div>'
    }
    const job = project(s, z)
    const goal = job.project.voyage ? 'Voyage ' + number(job.project.voyage) : job.title
    const strip = `${btn('prev', 'Previous district', 'ChevronLeft')}
        ${dock.loads > 0 ? btn('paint', 'Choose district color', 'Palette', this.palette ? 'chosen' : '') : ''}
        <button class="visit-button" data-port="order"><span>${goal}</span>${glyph('ArrowRight', 17)}</button>
        ${btn('next', 'Next district', 'ChevronRight')}`
    this.dock.innerHTML = swatches + '<div class="port-bar plaque">' + strip + '</div>'
    this.dock
      .querySelector<HTMLElement>(control('order'))
      ?.setAttribute('aria-label', goal + (job.project.voyage ? ' · ' + job.title : '') + ' · View order')
  }
  private action(cmd: string) {
    const scene = this.scene
    if (!scene) return
    const [op, v] = cmd.split(':')
    const selected = scene.selected
    const focus = (id: string) =>
      (this.root.querySelector<HTMLElement>(control(id)) ?? this.root).focus({ preventScroll: true })
    const keyboard = document.activeElement?.matches(':focus-visible') ?? false
    if (op === 'exit' || op === 'order') {
      this.hide(op === 'order' ? (selected ?? this.sim.s.harbor.focus) : undefined)
      return
    }
    if (op === 'photo') {
      this.capture = true
      return
    }
    if (op === 'reset') {
      scene.select(selected)
      this.audio.cue('tap')
      return
    }
    if (op === 'color' && selected) {
      const i = Number(v),
        choice = colorways[i],
        dock = this.sim.s.harbor.docks[selected]
      if (choice.loads > dock.loads) {
        const left = choice.loads - dock.loads
        this.notice(choice.name + ' · ' + number(left) + ' more ' + (left === 1 ? 'shipment' : 'shipments'))
        return
      }
      if (dock.color === i || !this.sim.repaint(selected, i)) return
      this.save()
      scene.repaint(selected)
      this.audio.cue('craft')
      this.notice(choice.name)
    } else {
      this.audio.cue('tap')
      this.status.textContent = ''
      this.palette = op === 'paint' && !this.palette
      if (op === 'overview') scene.select()
      if (op === 'visit') scene.select(v as Zone)
      if ((op === 'prev' || op === 'next') && selected) {
        const idx = zones.indexOf(selected)
        scene.select(zones[(idx + (op === 'prev' ? zones.length - 1 : 1)) % zones.length])
      }
    }
    this.controls()
    if (keyboard) focus(op === 'visit' ? 'order' : op === 'overview' && selected ? 'visit:' + selected : cmd)
  }
  key(e: KeyboardEvent) {
    const k = e.code,
      scene = this.scene
    if (!scene || e.metaKey || e.altKey || e.ctrlKey) return
    if (k === 'Tab') {
      const controls = [...this.root.querySelectorAll('button')].filter((el) => el.offsetWidth)
      const idx = controls.findIndex((el) => el === document.activeElement)
      if (idx < 0 || (idx === 0 && e.shiftKey) || (idx === controls.length - 1 && !e.shiftKey)) {
        e.preventDefault()
        controls[e.shiftKey ? controls.length - 1 : 0]?.focus({ preventScroll: true })
      }
      return
    }
    if (e.target !== this.root && (k === 'Space' || k === 'Enter')) return
    e.preventDefault()
    if (/^Digit[1-5]$/.test(k)) this.action('visit:' + zones[Number(k.slice(-1)) - 1])
    else if (k.startsWith('Arrow'))
      scene.orbit(
        k === 'ArrowLeft' ? 39 : k === 'ArrowRight' ? -39 : 0,
        k === 'ArrowDown' ? -33 : k === 'ArrowUp' ? 33 : 0,
      )
    else if (k === 'Minus' || k === 'NumpadSubtract') scene.zoom(0.92)
    else if (k === 'Equal' || k === 'NumpadAdd') scene.zoom(1.09)
    else if (!e.repeat) {
      if (k === 'Escape') this.action(this.palette ? 'paint' : scene.selected ? 'overview' : 'exit')
      else if (k === 'KeyP') this.action('exit')
      else if (k === 'Enter') this.action(scene.selected ? 'order' : 'visit:' + this.sim.s.harbor.focus)
      else if (k === 'Digit0') this.action('reset')
      else if (k === 'KeyH') this.action('photo')
    }
  }
  render(dt: number) {
    const scene = this.scene
    if (!scene) return
    scene.render(dt)
    const z = scene.selected ? undefined : scene.hover
    this.tip.hidden = !z
    this.root.classList.toggle('over', !!z)
    for (const [name, button] of this.markers) button.classList.toggle('lit', name === z)
    if (z) {
      const p = scene.marker(z)
      const label = homeName[z] + ' · ' + built(this.sim.s, z) + ' / 10'
      if (this.tip.textContent !== label) this.tip.textContent = label
      this.tip.style.left = clamp(p.x, 85, this.world.width - 85) + 'px'
      this.tip.style.top = clamp(p.y - 88, 72, this.world.height - 128) + 'px'
    }
    if (this.capture) {
      this.capture = false
      savePicture(this.world.canvas, 'Amberport', (ok) => {
        if (!this.active) return
        this.audio.cue('open')
        this.notice(ok ? 'Saved as PNG' : 'Couldn’t save photo')
      })
    }
  }
}
