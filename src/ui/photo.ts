import type { World } from '../render/world'
import { clamp } from '../render/math'
import { glyph, type Icon } from './parts'
import './photo.css'

type Position = { x: number; y: number }
const button = (id: string, label: string, icon: Icon, text = '') =>
  '<button type="button" aria-label="' +
  label +
  '" title="' +
  label +
  '" data-photo="' +
  id +
  '">' +
  glyph(icon, 19) +
  text +
  '</button>'
export function savePicture(canvas: HTMLCanvasElement, place: string, done: (saved: boolean) => void) {
  const name = 'Ambervale-' + place + '-' + new Date().toISOString().slice(0, 19).replaceAll(':', '-') + '.png'
  const finish = (blob: Blob | null) => {
    if (blob) {
      const link = document.createElement('a')
      const url = URL.createObjectURL(blob)
      link.href = url
      link.download = name
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 4000)
    }
    done(!!blob)
  }
  try {
    canvas.toBlob(finish, 'image/png')
  } catch {
    finish(null)
  }
}

const MAX_ZOOM = 2.75
const html =
  '<div class="photo-controls">' +
  '<div class="photo-note" role="status"></div><div class="plaque">' +
  button('out', 'Zoom out', 'Minus') +
  '<button data-photo="reset" type="button" aria-label="Reset zoom" title="Reset zoom">100%</button>' +
  button('in', 'Zoom in', 'Plus') +
  button('capture', 'Save as PNG', 'Camera', ' Save') +
  button('exit', 'Back to game', 'X') +
  '</div></div>'

/** The picture is an actual rendered frame, at the selected graphics resolution.
 * Normalised camera offsets keep drag and pinch independent of pixel density. */
export class PhotoMode {
  private root = document.createElement('section')
  private panel = document.getElementById('ui')!
  private note: HTMLElement
  private points = new Map<number, Position>()
  private zoom = 1
  private x = 0
  private y = 0
  private fade = 0
  private pending = false
  private taking = false
  constructor(
    private world: World,
    private cue: () => void,
  ) {
    const root = this.root
    root.hidden = true
    root.id = 'photo'
    root.setAttribute('role', 'dialog')
    root.setAttribute('aria-modal', 'true')
    root.setAttribute('aria-label', 'Photo mode')
    root.tabIndex = -1
    root.innerHTML = html
    this.note = root.querySelector('.photo-note')!
    document.body.append(root)
    root.addEventListener('pointerdown', (e) => {
      this.reveal()
      if (e.button !== 0 || (e.target as HTMLElement).closest('.photo-controls')) return
      e.preventDefault()
      root.focus({ preventScroll: true })
      root.setPointerCapture(e.pointerId)
      this.points.set(e.pointerId, { x: e.clientX, y: e.clientY })
      root.classList.add('grabbing')
    })
    root.addEventListener('pointermove', (e) => {
      this.reveal()
      if (!this.points.has(e.pointerId)) return
      const previous = this.center()
      this.points.set(e.pointerId, { x: e.clientX, y: e.clientY })
      const now = this.center()
      if (previous.span > 3 && now.span > 3) this.scale((this.zoom * now.span) / previous.span, previous)
      this.drag(now.x - previous.x, now.y - previous.y)
    })
    const release = (e: PointerEvent) => {
      this.points.delete(e.pointerId)
      if (!this.points.size) root.classList.remove('grabbing')
    }
    root.addEventListener('lostpointercapture', release)
    root.addEventListener('pointerup', release)
    root.addEventListener('pointercancel', release)
    root.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault()
        this.reveal()
        this.scale(this.zoom * Math.exp(clamp(-e.deltaY * (e.deltaMode ? 0.04 : 0.00143), -0.27, 0.27)), {
          x: e.clientX,
          y: e.clientY,
        })
      },
      { passive: false },
    )
    root.addEventListener('contextmenu', (e) => e.preventDefault())
    root.addEventListener('click', (e) => {
      const cmd = (e.target as HTMLElement).closest<HTMLElement>('[data-photo]')?.dataset.photo
      if (!cmd) return
      this.reveal()
      if (cmd === 'exit') {
        this.hide()
        return
      }
      if (cmd === 'capture') {
        this.request()
        return
      }
      this.scale(cmd === 'reset' ? 1 : this.zoom + (cmd === 'in' ? 0.25 : -0.25))
    })
    window.addEventListener('blur', () => {
      this.points.clear()
      root.classList.remove('grabbing')
    })
  }
  get active() {
    return !this.root.hidden
  }
  private el(id: string) {
    return this.root.querySelector<HTMLButtonElement>('[data-photo="' + id + '"]')!
  }
  show() {
    this.panel.inert = this.world.canvas.inert = true
    this.root.hidden = false
    document.body.classList.add('framing')
    this.world.leave()
    this.scale(1)
    this.reveal(4400)
    this.root.focus({ preventScroll: true })
    this.cue()
  }
  private hide() {
    window.clearTimeout(this.fade)
    this.root.hidden = true
    this.points.clear()
    this.root.classList.remove('grabbing')
    this.world.framePhoto()
    this.panel.inert = this.world.canvas.inert = false
    document.body.classList.remove('framing')
    this.world.canvas.focus({ preventScroll: true })
    this.cue()
  }
  private reveal(delay = 2850) {
    this.root.classList.remove('quiet')
    window.clearTimeout(this.fade)
    this.fade = window.setTimeout(() => this.root.classList.add('quiet'), delay)
  }
  private center() {
    const [a, b] = this.points.values()
    return b
      ? { x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5, span: Math.hypot(a.x - b.x, a.y - b.y) }
      : { ...a, span: 0 }
  }
  private drag(dx: number, dy: number) {
    const range = 0.5 - 0.5 / this.zoom
    this.x = clamp(this.x - dx / (this.zoom * this.world.width), -range, range)
    this.y = clamp(this.y + dy / (this.zoom * this.world.height), -range, range)
    this.world.framePhoto(this.zoom, this.x, this.y)
  }
  private scale(next: number, anchor?: Position) {
    const zoom = clamp(next, 1, MAX_ZOOM)
    if (anchor) {
      const offset = 1 / this.zoom - 1 / zoom
      this.x += offset * (anchor.x / this.world.width - 0.5)
      this.y += offset * (0.5 - anchor.y / this.world.height)
    }
    this.zoom = zoom
    this.drag(0, 0)
    this.root.classList.toggle('zoomed', zoom > 1)
    this.el('in').disabled = zoom >= MAX_ZOOM
    this.el('out').disabled = zoom <= 1
    this.el('reset').textContent = Math.round(zoom * 100) + '%'
    this.el('reset').setAttribute('aria-label', Math.round(zoom * 100) + '% · Reset zoom')
    this.note.textContent =
      zoom > 1 ? 'Drag to pan' : matchMedia('(pointer:coarse)').matches ? 'Pinch to zoom' : 'Scroll to zoom'
  }
  private request() {
    if (!this.taking) this.pending = true
  }
  /** Called immediately after WebGL draws, before its drawing buffer is discarded. */
  afterDraw() {
    if (!this.pending) return
    this.pending = false
    this.taking = true
    savePicture(this.world.canvas, this.world.zone, (saved) => {
      this.taking = false
      if (!this.active) return
      this.cue()
      this.note.textContent = saved ? 'Saved as PNG' : 'Couldn’t save photo'
      this.reveal()
    })
  }
  key(e: KeyboardEvent) {
    const k = e.code
    this.reveal()
    if (k === 'Tab' || e.metaKey || e.ctrlKey || e.altKey) return
    if (e.target !== this.root && (k === 'Space' || k === 'Enter')) return
    e.preventDefault()
    if ((k === 'Escape' || k === 'KeyH') && !e.repeat) this.hide()
    else if (k === 'Equal' || k === 'NumpadAdd') this.scale(this.zoom + 0.25)
    else if (k === 'Minus' || k === 'NumpadSubtract') this.scale(this.zoom - 0.25)
    else if (k === 'Digit0') this.scale(1)
    else if (!e.repeat && (k === 'Enter' || k === 'KeyP')) this.request()
    else if (k.startsWith('Arrow'))
      this.drag(
        k === 'ArrowLeft' ? 54 : k === 'ArrowRight' ? -54 : 0,
        k === 'ArrowUp' ? 54 : k === 'ArrowDown' ? -54 : 0,
      )
  }
}
