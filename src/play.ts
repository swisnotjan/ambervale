import {
  createGame,
  homeBonus,
  homeIcon,
  MAX_LEVEL,
  project,
  totalBuilt,
  invited,
  nextPlay,
  outings,
  gilded,
  curios,
  curioRank,
  items,
  orders,
  raw,
  locales,
  recipes,
  zones,
  perks,
  canPay,
  craftLimit,
  planCraft,
  decorations,
  festive,
  type Simulation,
  type Drop,
  type Zone,
  type Item,
} from './sim'
import { World } from './render/world'
import type { ScreenPoint } from './render/weather'
import { Sound } from './sound'
import { Hud } from './ui/hud'
import { FieldPlay } from './ui/outing'
import { Port } from './ui/port'
import { PhotoMode } from './ui/photo'
import { keepOffline } from './offline'
import { Book, achievements } from './ui/book'
import {
  glyph,
  toolArt,
  tabs,
  activeOrder,
  readyProject,
  restored,
  milestone,
  canMake,
  number,
  word,
  type Page,
  type Tab,
} from './ui/parts'
import { type Preferences, KEY, Saves, unpack, defaults } from './storage'

type Saved = ReturnType<typeof unpack>
const hotkeys: Record<string, Tab | 'map'> = {
  KeyB: 'bag',
  KeyI: 'bag',
  KeyT: 'tools',
  KeyC: 'craft',
  KeyK: 'perks',
  KeyJ: 'orders',
  KeyM: 'map',
}
const delayBetweenHits = 0.084
const dist = (a: ScreenPoint, b: ScreenPoint) => Math.hypot(a.x - b.x, a.y - b.y)
const rand = (x: number, y: number) => x + (y - x) * Math.random()

export class Adventure {
  saves = new Saves()
  sim: Simulation
  world: World
  hud: Hud
  private port: Port
  private activity: FieldPlay
  private invite = 0
  private inviteButton: HTMLButtonElement
  private keyboard = false
  private photo: PhotoMode
  audio: Sound
  pref: Preferences
  book: Book
  private last = 0
  private elapsed = 0
  private started = false
  private busy = false
  private viewLeft = 0
  private finishView?: () => void
  private finger: number | null = null
  private pointer: ScreenPoint | null = null
  private hold = false
  private auto = false
  private gatheringOrder = false
  private pauseFrame = false
  private plantDue = 14
  private plantSeconds = 0
  private plantLife = 11
  private markLife = 0
  private markOffset: ScreenPoint = { x: 0, y: 0 }
  private cooldown = 0
  private nextHit = 0
  private aimAfter = 4
  private petDelay = 0
  private changedAt = 0
  private dirty = false
  private lastSave = 0
  private warned = false
  private incoming?: Saved
  private pointerOnPanel = false
  private bookDirty = false
  private doneFlags: boolean[] = []
  private lastLevel = 1
  private hintGold = true
  private achievementsWait = 0
  private cachedReady = false
  constructor(canvas: HTMLCanvasElement) {
    const data = this.saves.read()
    this.pref = data?.preferences ?? defaults()
    this.sim = createGame(data?.state)
    this.audio = new Sound(this.pref)
    this.world = new World(canvas, (d, p, r) => this.accept(d, p, r))
    this.world.motion = this.pref.motion
    this.world.quality = this.pref.quality
    this.loadZone()
    this.hud = new Hud(this.sim, this.world, this.pref)
    this.inviteButton = document.querySelector<HTMLButtonElement>('#invite')!
    this.activity = new FieldPlay(
      this.world,
      this.sim,
      this.audio,
      () => {
        this.refresh(false)
        this.persist()
      },
      () => {
        this.refresh(false)
        this.hud.resize()
      },
    )
    this.port = new Port(
      this.world,
      this.sim,
      this.audio,
      (z) => {
        this.hud.resize()
        this.world.render(0)
        if (z) this.setDistrict(z)
        else this.refresh(false)
      },
      () => {
        this.markDirty()
        this.persist()
      },
    )
    this.photo = new PhotoMode(this.world, () => this.audio.cue('open'))
    this.book = new Book(this.sim, this.hud, this.pref, this.saves)
    this.hud.resize()
    this.hud.update(this.book.pinned)
    this.readMilestones()
    if (!this.saves.ok) this.warnStorage()
    else if (this.saves.recovered) this.hud.toast('Backup restored', 'orders')
    this.bind()
    this.audio.prepare()
    this.last = performance.now()
    this.frame(this.last)
  }
  private readMilestones() {
    this.lastLevel = this.sim.level().level
    const s = this.sim.s
    this.hintGold = s.stats.hits < 16 && s.stats.precise === 0
    this.doneFlags = achievements(this.sim).map((a) => a.v >= a.n)
  }
  private get s() {
    return this.sim.s
  }
  private get node() {
    return this.s.nodes[this.s.zone]
  }
  private get goal() {
    return activeOrder(this.sim, this.book.pinned)
  }
  private get playing() {
    return (
      !this.activity.active &&
      !this.port.active &&
      !this.photo.active &&
      !this.busy &&
      !this.book.modal &&
      !this.pauseFrame &&
      !document.hidden
    )
  }
  private get mark() {
    if (this.markLife <= 0 || !this.world.ready || !this.playing) return null
    const o = this.world.target,
      k = this.world.scale
    return { x: o.x + this.markOffset.x * k, y: o.y + this.markOffset.y * k }
  }
  private loadZone() {
    const z = this.s.zone,
      w = this.world
    this.audio.location(z)
    this.petDelay = 0
    this.invite = 0
    if (this.inviteButton) this.inviteButton.hidden = true
    w.lens = this.s.harbor.lens
    w.load(z, this.node.variant, restored(z, this.s.step))
    this.showDecorations()
    w.progress(this.node.hp / this.node.max, gilded(this.node.cleared))
    this.plantDue = this.s.stats.hits < 3 ? 14 : rand(8, 19)
    this.plantSeconds = this.markLife = 0
    this.aimAfter = Math.floor(rand(4, 7))
  }
  private showDecorations() {
    const s = this.s
    this.world.festival.set(this.pref.garlands && festive(s.zone, s.deliveries) ? s.zone : undefined)
  }
  private stop() {
    this.finger = null
    this.gatheringOrder = false
    this.auto = this.hold = false
    this.hud.setAuto(false)
  }
  private startAudio = () => {
    this.started = true
    this.audio.start()
  }
  private bind() {
    const on = <K extends keyof WindowEventMap>(name: K, f: (e: WindowEventMap[K]) => void) =>
      window.addEventListener(name, f)
    const w = this.world.canvas
    on('pointerdown', this.startAudio)
    on('pointerdown', () => (this.keyboard = false))
    on('keydown', this.startAudio)
    w.addEventListener('contextmenu', (e) => e.preventDefault())
    w.addEventListener('pointermove', (e) => {
      if (!this.playing || !e.isPrimary) return
      this.pointer = { x: e.clientX, y: e.clientY }
      this.hud.tipAt(this.pointer)
      this.world.move(e.clientX, e.clientY)
    })
    w.addEventListener('pointerleave', () => {
      this.world.leave()
      if (this.finger !== null) this.stop()
    })
    w.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || !this.playing) return
      e.preventDefault()
      this.startAudio()
      w.focus({ preventScroll: true })
      const p = (this.pointer = { x: e.clientX, y: e.clientY })
      this.hud.tipAt(p)
      const aim = this.world.move(p.x, p.y)
      if (aim === 'special') {
        this.hit(true, p)
        return
      }
      if (aim === 'visitor') {
        this.greet()
        return
      }
      if (this.isOnMark(p)) {
        this.hit(false, p)
        if (this.auto) return
        this.finger = e.pointerId
        this.heldStart()
        try {
          w.setPointerCapture(e.pointerId)
        } catch {}
        return
      }
      if (aim === 'loot') return
      const returning = aim === 'empty' && this.world.returningSource(p.x, p.y)
      if (aim !== 'source' && !returning) {
        if (this.book.isBook) this.close()
        else if (this.auto) this.stop()
        return
      }
      if (this.auto) {
        this.stop()
        return
      }
      this.hit(false, returning ? this.world.target : p)
      this.finger = e.pointerId
      this.heldStart()
      try {
        w.setPointerCapture(e.pointerId)
      } catch {}
    })
    on('pointerup', (e) => {
      if (this.finger === e.pointerId) {
        this.finger = null
        if (!this.auto) this.hold = false
      }
      if (e.pointerType === 'touch') this.world.leave()
      if (this.pointerOnPanel) {
        this.pointerOnPanel = false
        if (this.bookDirty) setTimeout(() => this.syncBook(), 32)
      }
    })
    on('pointercancel', () => {
      this.pointerOnPanel = false
      this.stop()
      this.world.leave()
    })
    on('keydown', this.keyDown)
    on('keyup', (e) => {
      if (e.code === 'Space' && !this.auto && this.finger === null) this.hold = false
    })
    on('blur', () => {
      this.stop()
      this.world.leave()
      this.persist()
    })
    on('pagehide', () => {
      this.world.terrainCache.clear()
      this.persist()
      this.audio.suspend()
    })
    on('pageshow', () => {
      if (!this.saves.current()) this.warnStorage()
      if (this.started && !document.hidden) this.audio.start()
    })
    on('storage', (e) => {
      if ((e.key === KEY || e.key === null) && !this.saves.current()) this.warnStorage()
    })
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.world.terrainCache.clear()
        this.stop()
        this.persist()
        this.audio.suspend()
        this.world.leave()
      } else {
        this.last = performance.now()
        if (this.started) this.audio.start()
      }
    })
    on('resize', () => {
      this.world.resize()
      if (!this.port.active && !this.activity.active) this.hud.resize()
    })
    w.addEventListener('webglcontextlost', (e) => {
      e.preventDefault()
      this.stop()
      this.persist()
      this.pauseFrame = true
      this.world.releaseGraphics()
      this.hud.toast('Restoring graphics…', 'tools')
    })
    w.addEventListener('webglcontextrestored', () => {
      this.world.light.shadowDirty = true
      this.pauseFrame = false
      this.world.resize()
      if (!this.port.active && !this.activity.active) this.hud.resize()
    })
    const ui = document.getElementById('ui')!
    document.getElementById('leave-view')!.addEventListener('click', () => this.finishView?.())
    ui.addEventListener('pointerdown', (e) => {
      this.pointerOnPanel = this.hud.panel.contains(e.target as Node)
      this.world.leave()
    })
    ui.addEventListener('click', (e) => {
      const t = e.target as HTMLElement
      if (t.id === 'shade') {
        if (!this.busy && this.book.page !== 'milestone' && this.book.page !== 'end') this.close()
        return
      }
      const command = t.closest<HTMLButtonElement>('[data-do]')
      if (!command || command.disabled || this.busy) return
      this.startAudio()
      this.command(command.dataset.do!)
      // After pointer actions on HUD controls the spacebar still belongs to the field.
      // Keyboard activation keeps focus on visible controls for accessibility.
      if (e.detail > 0 && !this.book.hasPage && !this.busy && !this.activity.active)
        w.focus({ preventScroll: true })
    })
    ui.addEventListener('input', (e) => {
      const el = e.target as HTMLInputElement
      const k = el.dataset.range as 'music' | 'sounds' | 'ambient' | undefined
      if (!k) return
      this.pref[k] = Number(el.value)
      this.audio.volumes()
      el.style.setProperty('--volume', el.value + '%')
      el.nextElementSibling!.textContent = el.value + '%'
      this.markDirty()
    })
    ui.addEventListener('change', (e) => {
      const t = e.target as HTMLInputElement
      if (t.dataset.range === 'sounds') this.audio.cue('tap')
      if (t.id === 'import') void this.loadFile(t)
    })
    document.addEventListener('fullscreenchange', () => {
      if (this.book.page === 'config') this.book.render()
    })
  }
  private keyDown = (e: KeyboardEvent) => {
    this.keyboard = true
    if (this.activity.active) {
      this.activity.key(e)
      return
    }
    if (this.port.active) {
      this.port.key(e)
      return
    }
    if (this.photo.active) {
      this.photo.key(e)
      return
    }
    if (this.finishView && e.code === 'Escape') {
      e.preventDefault()
      this.finishView()
      return
    }
    if (e.metaKey || e.ctrlKey || e.altKey || this.busy) return
    const k = e.code,
      t = e.target as HTMLElement
    if (k === 'Tab' && this.book.modal) {
      // A focused field can scroll the sheet before the browser delivers
      // its scroll event. Check the end-of-page arrow before walking the controls.
      this.hud.syncScroll()
      const a = Array.from(
        this.hud.panel.querySelectorAll<HTMLElement>(
          'button:not(:disabled):not([hidden]):not([tabindex="-1"]),input',
        ),
      )
      if (!a.length) return
      if (!this.hud.panel.contains(document.activeElement)) {
        a[e.shiftKey ? a.length - 1 : 0].focus()
        e.preventDefault()
        return
      }
      if (
        e.shiftKey &&
        (document.activeElement === a[0] || document.activeElement?.classList.contains('scroll'))
      ) {
        a[a.length - 1].focus()
        e.preventDefault()
      } else if (!e.shiftKey && document.activeElement === a[a.length - 1]) {
        a[0].focus()
        e.preventDefault()
      }
      return
    }
    if (k === 'Escape' && !e.repeat) {
      e.preventDefault()
      if (this.book.returnTo) this.open(this.book.returnTo)
      else if (this.book.hasPage) this.close()
      else if (this.hold) this.stop()
      else this.open('config')
      return
    }
    if (k === 'Space' && t.closest('button,input,select')) return
    if (t.tagName === 'INPUT') return
    if (k === 'Space') e.preventDefault()
    if (e.repeat) return
    if (k === 'KeyH' && (!this.book.hasPage || this.book.page === 'config')) {
      e.preventDefault()
      this.command('photo')
      return
    }
    if (k === 'F1') {
      e.preventDefault()
      this.open('guide')
      return
    }
    if (this.book.modal && !this.book.isBook && this.book.page !== 'map') return
    if (k === 'KeyP' && this.s.step === orders.length) {
      this.visitPort()
      return
    }
    if (hotkeys[k]) {
      e.preventDefault()
      this.command(hotkeys[k])
      if (this.book.isBook && !this.book.modal)
        this.hud.panel.querySelector<HTMLElement>('.scroll')?.focus({ preventScroll: true })
      return
    }
    if (/^Digit[1-5]$/.test(k)) {
      const z = zones[Number(k.slice(-1)) - 1]
      if (this.sim.unlocked(z)) this.travel(z)
      else {
        this.book.cursorZone = z
        this.open('map')
      }
      return
    }
    if (!this.playing) return
    if (k === 'Space') {
      if (this.auto) {
        this.stop()
        return
      }
      this.hit(false, this.world.target)
      this.heldStart()
    }
    if (k === 'KeyA') this.command('auto')
    if (k === 'KeyE') this.world.loot.catchAt(0, 0, true)
    if (k === 'KeyF' && this.world.plant) this.hit(true, this.world.crop)
    if (k === 'KeyQ' && this.mark) this.hit(false, this.mark)
    if (k === 'KeyV') this.greet()
  }
  private greet() {
    if (this.invite > 0 && this.petDelay - 0.6 <= this.elapsed && invited(this.s) && !this.book.hasPage) {
      this.playFriend()
      return
    }
    if (this.petDelay > this.elapsed) return
    this.petDelay = this.elapsed + 0.93
    const first = this.sim.greet()
    this.world.visitor.greet()
    if (invited(this.s) && !this.book.hasPage) {
      this.invite = 6.2
      this.inviteButton.innerHTML = glyph('Play', 14) + outings[this.s.zone].name + (this.keyboard ? ' · V' : '')
    }
    this.hud.greet(this.world.animal, first)
    this.audio.cue(first ? 'rare' : 'open')
    if (first) {
      this.markDirty()
      this.persist()
    }
  }
  private friendOffer(dt: number) {
    const w = this.world,
      s = this.s
    w.invitations = this.pref.showHints && s.step > 0 && nextPlay(s.bonds[s.zone]) === 0
    this.invite = Math.max(0, this.invite - dt)
    const button = this.inviteButton
    if (!this.invite || !this.playing || this.book.hasPage) {
      if (!button.hidden) button.hidden = true
      return
    }
    // Hold the invitation steady while a mouse is over it.
    if (button.matches(':hover') && !button.hidden) return
    button.hidden = false
    const p = w.animal
    const x = Math.max(8, Math.min(w.width - button.offsetWidth - 8, p.x - button.offsetWidth / 2))
    const y = Math.max(76, p.y - Math.max(49, w.scale * 0.78) - button.offsetHeight)
    button.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'
  }
  private playFriend() {
    if (!invited(this.s) || this.busy || this.activity.active || this.port.active) return
    this.stop()
    this.invite = 0
    this.inviteButton.hidden = true
    this.world.leave()
    this.world.loot.flush()
    this.book.show()
    this.persist()
    this.activity.start(this.keyboard)
  }
  private heldStart() {
    this.hold = true
    this.auto = this.pref.continuous
    this.hud.setAuto(this.auto)
    this.nextHit = this.sim.holdDelay() / 1000
  }
  private isOnMark(p: ScreenPoint) {
    const target = this.mark
    return !!target && dist(p, target) < Math.max(28, this.world.scale * 0.41)
  }
  private hit(plant: boolean, p: ScreenPoint, held = false) {
    if (!this.playing || (plant && !this.world.plant)) return
    const precise = !held && !plant && this.isOnMark(p)
    if (!plant && (!this.world.ready || (this.cooldown > 0 && !precise))) return
    if (!plant) this.cooldown = delayBetweenHits
    const result = this.sim.hit(plant, precise)
    const w = this.world
    w.strike(result, plant, this.node.variant, this.sim.magnetDelay(), p)
    this.audio.hit(result.broken, result.crit, plant)
    this.hud.blow(p, plant ? 0 : result.damage, result.crit, precise, result.shower)
    if (result.shower) {
      this.audio.cue('rare')
      if (this.pref.motion) this.world.flash = 0.093
    }
    if (result.curio !== undefined) {
      const index = result.curio,
        c = curios[index],
        count = this.s.curios[index]
      if (curioRank(count) > curioRank(count - 1)) {
        this.hud.toast(c.name, c.icon, count === 1 ? 'New curio' : 'Curio · ' + curioRank(count) + ' stars')
        this.audio.cue('quest')
      } else this.hud.curioGain(index, count)
    }
    if (plant) {
      this.plantSeconds = 0
      this.plantDue = rand(16, 26)
    } else {
      if (precise) {
        this.markLife = 0
        this.aimAfter = 5
        if (this.s.stats.precise === 1 && this.pref.showHints) this.hud.teach('Three sparks give bonus loot')
      }
      if (this.s.stats.hits === 1 && this.pref.showHints && !this.book.hasPage) {
        this.hud.teach(
          matchMedia('(pointer:coarse)').matches ? 'Tap to collect sooner' : 'Hover to collect sooner',
          1900,
        )
      }
      if (this.markLife <= 0 && --this.aimAfter <= 0 && !result.broken) {
        const scale = this.s.zone === 'forest' ? 0.61 : 1.04
        this.markOffset = { x: scale * rand(0.52, 1.35) * (Math.random() > 0.5 ? 1 : -1), y: rand(-0.51, 0.39) }
        this.markLife = 2.94
        this.aimAfter = Math.floor(rand(4, 8))
        if (this.pref.showHints && this.hintGold) {
          this.hintGold = false
          this.hud.teach('Hit the gold spark', 2250)
        }
      }
      if (result.broken) {
        this.markLife = 0
        this.aimAfter = Math.min(this.aimAfter, 3)
      }
    }
    w.progress(this.node.hp / this.node.max, gilded(this.node.cleared))
    this.refresh(false)
    if (this.gatheringOrder && this.localOrderDone()) this.stop()
  }
  /** A gather action works on one region only. Count airborne stacks so the
   * last hit can land before the harvest button settles back to idle. */
  private localOrderDone() {
    const job = this.goal,
      z = this.s.zone,
      p = job.project
    if (p && job.zone === z && p.done < p.target) return false
    const bag = { ...this.s.bag }
    for (const drop of this.world.loot.pending) bag[drop.id] += drop.count
    const needs = planCraft(job.cost, bag).needs
    return !raw[z].slice(0, 3).some((id) => needs[id])
  }
  private accept(drop: Drop, screen: ScreenPoint, rare: boolean) {
    this.sim.collect(drop)
    this.hud.pickup(drop, screen, rare)
    this.audio.cue(rare ? 'rare' : 'pickup', Math.min(0.4, Math.max(-0.4, (screen.x / innerWidth - 0.5) * 0.8)))
    this.refresh(true)
  }
  private refresh(show = true) {
    const level = this.sim.level().level
    if (level > this.lastLevel) {
      const gained = level - this.lastLevel
      this.lastLevel = level
      this.hud.toast('Level ' + level + '  ·  +' + gained + ' ' + word(gained, 'skill point'), 'xp')
      this.audio.cue('rare')
    }
    this.hud.update(this.book.pinned)
    const order = this.goal
    const ready =
      readyProject(this.sim, order) && (canPay(order.cost, this.s.bag) || canMake(this.sim, order.cost))
    if (ready && !this.cachedReady && !this.book.hasPage) {
      this.hud.ready()
      this.audio.cue('open')
    }
    this.cachedReady = ready
    if (show && this.book.isBook) {
      this.bookDirty = true
    }
    this.markDirty()
  }
  private syncBook() {
    if (!this.bookDirty || this.pointerOnPanel) return
    this.bookDirty = false
    if (this.book.isBook) this.book.render()
  }
  private markDirty() {
    this.dirty = true
  }
  private warnStorage() {
    if (this.warned) return
    this.warned = true
    this.hud.manualSave(true)
    if (this.book.page === 'config' || this.book.page === 'restore' || this.book.page === 'confirm')
      this.book.render()
    this.hud.toast(
      'Download a save in Settings',
      'orders',
      this.saves.conflict ? 'Save changed in another tab' : 'Autosave unavailable',
    )
  }
  private persist() {
    if (!this.dirty && this.saves.savedAt) return
    if (!this.saves.save(this.sim, this.pref, this.world.loot.pending)) this.warnStorage()
    else if (this.warned) {
      this.warned = false
      this.hud.manualSave(false)
    }
    this.lastSave = this.elapsed
    this.dirty = false
  }
  private frame = (now: number) => {
    const delta = Math.min(0.09, Math.max(0, (now - this.last) * 0.001))
    this.last = now
    if (!this.pauseFrame && !document.hidden) {
      if (this.port.active) {
        this.port.render(delta)
        requestAnimationFrame(this.frame)
        return
      }
      if (this.activity.active) {
        this.s.stats.seconds += delta
        this.activity.frame(delta)
        this.world.render(delta)
        requestAnimationFrame(this.frame)
        return
      }
      this.elapsed += delta
      if (this.viewLeft > 0 && (this.viewLeft -= delta) <= 0) this.finishView?.()
      if (this.playing) {
        if (this.started) this.s.stats.seconds += delta
        this.cooldown -= delta
        this.markLife = Math.max(0, this.markLife - delta)
        if (this.hold) {
          this.nextHit -= delta
          if (this.nextHit <= 0 && this.world.ready) {
            const p =
              this.pointer && this.world.aim === 'source' && this.finger !== null
                ? this.pointer
                : this.world.target
            this.hit(false, p, true)
            this.nextHit = Math.max(0, this.nextHit + this.sim.holdDelay() / 1000)
          }
        }
        if (!this.book.hasPage) {
          if (this.world.plant) {
            this.plantSeconds -= delta
            if (this.plantSeconds <= 0) {
              this.world.bonus(false)
              this.plantDue = rand(13, 23)
            }
          } else if ((this.plantDue -= delta) <= 0) {
            this.plantSeconds = this.plantLife
            this.world.bonus(true, Math.random() > 0.5 ? 1 : -1)
            this.audio.cue('open')
          }
        }
      }
      if (this.world.observeFrame(delta)) {
        this.world.resize()
        this.hud.resize()
      }
      this.world.render(delta)
      this.photo.afterDraw()
      this.friendOffer(delta)
      this.hud.sync(this.plantSeconds / this.plantLife, this.mark, this.hold)
      if (this.bookDirty && this.elapsed > this.changedAt) {
        this.syncBook()
        this.changedAt = this.elapsed + 0.152
      }
      if (this.dirty && this.elapsed - this.lastSave > 0.84) this.persist()
      if (this.elapsed >= this.achievementsWait) {
        this.achievementsWait = this.elapsed + 1.6
        const a = achievements(this.sim)
        for (let i = 0; i < a.length; i++) {
          if (!this.doneFlags[i] && a[i].v >= a[i].n) {
            this.doneFlags[i] = true
            if (!this.busy && this.book.page !== 'end') this.hud.toast(a[i].title, a[i].art, 'Milestone')
          }
        }
      }
    }
    requestAnimationFrame(this.frame)
  }
  private open(page: Page) {
    this.stop()
    this.invite = 0
    this.world.leave()
    // Opening stock or a bill banks visible loot before the first render.
    if (tabs.includes(page as Tab)) this.world.loot.flush()
    if (page === 'config') this.persist()
    this.audio.cue('open')
    this.book.show(page)
  }
  private close() {
    this.audio.cue('tap')
    this.book.show()
    this.world.canvas.focus({ preventScroll: true })
    this.persist()
  }
  private travel(z: Zone, arrived?: () => void) {
    if (!this.sim.unlocked(z)) return
    if (this.s.zone === z) {
      this.close()
      arrived?.()
      return
    }
    this.busy = true
    this.stop()
    this.world.loot.flush()
    this.audio.cue('open')
    this.hud.transition(() => {
      this.book.show()
      this.world.leave()
      this.sim.travel(z)
      this.loadZone()
      this.hud.resize()
      this.refresh()
      this.busy = false
      this.world.canvas.focus({ preventScroll: true })
      this.persist()
      arrived?.()
    }, z)
  }
  private showLandmark(zone: Zone, after: 'map' | 'milestone' | 'end') {
    const replay = after === 'map'
    if (!restored(zone, this.s.step)) return
    this.busy = true
    this.stop()
    this.world.loot.flush()
    this.hud.transition(
      () => {
        this.book.show()
        this.sim.travel(zone)
        this.world.leave()
        if (!this.world.isCurrent(zone, true)) this.loadZone()
        this.world.view(true, !replay)
        this.hud.resize()
        this.refresh()
        this.persist()
        this.hud.landmark(orders[milestone(zone) - 1].landmark, replay)
        this.world.flash = this.pref.motion && !replay ? 0.218 : 0
        this.viewLeft = replay ? 0 : this.pref.motion ? (after === 'end' ? 3.72 : 2.37) : 1.55
        this.finishView = () => {
          this.finishView = undefined
          this.viewLeft = 0
          this.hud.transition(() => {
            this.world.view(false)
            this.hud.landmark()
            this.hud.resize()
            this.busy = false
            if (after === 'end') this.audio.cue('quest')
            this.open(after)
          })
        }
      },
      zone === this.s.zone ? undefined : zone,
    )
  }
  private setDistrict(z: Zone) {
    if (!this.sim.focus(z)) return
    const b = this.book
    b.order = b.pinned = -1
    this.cachedReady = false
    this.refresh(false)
    this.persist()
    if (b.page === 'orders') {
      this.audio.cue('tap')
      b.render(true)
    } else this.open('orders')
  }
  private visitPort(z?: Zone, finished = '') {
    if (this.s.step !== orders.length || this.port.active || this.busy) return
    this.stop()
    this.world.leave()
    this.world.loot.flush()
    this.persist()
    this.busy = true
    this.hud.transition(() => {
      this.book.show()
      this.port.show(z, finished)
      this.busy = false
    })
  }
  private ship() {
    if (this.book.page !== 'orders' || this.book.order >= 0) return
    const job = project(this.s),
      p = job.project,
      z = job.zone
    const dock = this.s.harbor.docks[z]
    const before = homeBonus(dock.loads)
    if (!this.sim.ship()) return
    this.book.pinned = -1
    this.cachedReady = false
    this.refresh(false)
    this.persist()
    const delta = homeBonus(dock.loads) - before
    const gain = delta ? ' · +' + delta + '% yield' : ''
    if (!p.voyage && p.load + 1 === p.total) {
      const completed = totalBuilt(this.s) === 50
      this.visitPort(z, completed ? 'Amberport complete · 50 / 50' : job.title + gain)
      return
    }
    this.audio.cue('quest')
    this.world.flash = this.pref.motion ? 0.162 : 0
    this.hud.toast(
      (p.voyage ? '+' + number(job.coins) + ' coins' : 'Shipment delivered') + gain,
      p.voyage ? 'voyage' : homeIcon[z],
      job.title,
    )
    this.book.render(true)
  }
  private deliver() {
    const b = this.book,
      g = this.sim,
      job = b.job
    if (!job) return
    const story = b.order < 0
    const earnsLevel = g.level().level < MAX_LEVEL
    if (!g.complete(story ? undefined : b.order)) return
    this.cachedReady = false
    this.audio.cue('quest')
    this.world.flash = this.pref.motion ? 0.162 : 0
    if (story || b.order === b.pinned) b.pinned = -1
    this.refresh()
    this.persist()
    const learned = story && recipes.find((r) => r.step === g.s.step)
    const reward = '+' + number(job.coins) + ' coins' + (earnsLevel ? '  ·  +' + number(job.xp) + ' XP' : '')
    if (!job.landmark)
      this.hud.toast(
        learned ? 'Recipe unlocked · ' + items[learned.id].name : reward,
        learned ? learned.id : 'coin',
        learned ? reward : '',
      )
    if (!story) {
      const earned = decorations(this.s.deliveries)
      if (earned > decorations(this.s.deliveries - 1)) {
        const zone = zones[earned - 1]
        this.showDecorations()
        this.hud.toast(locales[zone].name, 'lantern', 'Festival lights')
        if (this.pref.garlands && zone === this.s.zone && this.pref.motion) this.world.weather.golden(0, 3.8, 2.4)
      }
      b.render(true)
      return
    }
    const unlock = job.unlock
    if (job.landmark) {
      b.justUnlocked = unlock
      b.finishedZone = job.zone
      this.showLandmark(job.zone, unlock ? 'milestone' : 'end')
    } else {
      this.book.order = -1
      this.book.render(true)
      this.hud.update(-1)
    }
  }
  private finishCraft(total: number, icon: Item, ingredients: ReturnType<Hud['ingredients']>) {
    this.audio.cue('craft')
    const order = this.book.page === 'orders'
    this.hud.toast(order ? 'Order crafted' : items[icon].name + '  +' + number(total), icon)
    this.refresh()
    this.book.render()
    this.hud.assemble(order ? '.require.met .art' : '.result .art', ingredients)
    this.persist()
  }
  private craftBill() {
    const g = this.sim,
      b = this.book
    if (!b.job || !canMake(g, b.job.cost)) return
    const p = b.bill.batches
    const inputs = this.hud.ingredients('.prep .material-pin .art')
    let amount = 0
    for (const craft of p) {
      if (g.craft(craft.id, craft.batches)) amount += craft.batches
    }
    this.finishCraft(amount, p[p.length - 1].id, inputs)
  }
  private craft() {
    const b = this.book,
      id = b.recipe
    const count = b.batches
    const inputs = this.hud.ingredients()
    if (this.sim.craft(id, count)) {
      b.batches = 1
      this.finishCraft(count, id, inputs)
    }
  }
  private async loadFile(input: HTMLInputElement) {
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    try {
      const data = file.size < 240000 && unpack(await file.text())
      if (!data) throw Error('format')
      this.incoming = data
      this.book.importedStep = data.state.step
      this.open('restore')
    } catch {
      this.hud.toast('Choose an Ambervale JSON save', 'orders', 'Couldn’t load file')
    }
  }
  private replace(data: Saved) {
    const restored = createGame(data?.state)
    const preferences = data?.preferences ?? { ...this.pref, tracked: -1 }
    const warned = !this.saves.ok
    const saved = this.saves.save(restored, preferences, [])
    if (!saved) this.warnStorage()
    else if (this.warned) {
      this.warned = false
      this.hud.manualSave(false)
    }
    if (!saved && !warned) {
      // Storage became unavailable while the sheet was open. Show the new
      // session-only terms before allowing a destructive replacement.
      this.book.render(true)
      this.hud.toast('Your current game is safe', 'orders', 'Autosave unavailable')
      return
    }
    // Keep the canvas, media and controls. The simulation owns a single mutable state
    // object shared with every panel. Replace its contents as a unit after saving.
    this.busy = true
    this.stop()
    this.world.loot.discard()
    this.dirty = false
    this.hud.transition(() => {
      this.book.show()
      this.hud.resetMessages()
      delete this.sim.s.launchStep
      Object.assign(this.sim.s, restored.s)
      Object.assign(this.pref, preferences)
      this.book = new Book(this.sim, this.hud, this.pref, this.saves)
      this.world.motion = this.pref.motion
      this.world.quality = this.pref.quality
      this.world.leave()
      this.world.flash = 0
      this.audio.volumes()
      this.loadZone()
      this.readMilestones()
      this.hud.resize()
      this.hud.update(this.book.pinned)
      this.incoming = undefined
      this.cooldown = 0
      this.cachedReady = this.bookDirty = this.busy = false
      this.world.canvas.focus({ preventScroll: true })
      if (!saved)
        this.hud.toast('Save a copy before leaving', 'orders', data ? 'Loaded in this tab' : 'Playing in this tab')
      else if (data) this.hud.toast('Game loaded', 'orders')
    })
  }
  private tab(tab: Tab) {
    const b = this.book
    if (b.page === tab) {
      this.close()
      return
    }
    if (tab === 'tools') b.tool = this.s.zone
    if (tab === 'bag') {
      b.selected = raw[this.s.zone][0]
      b.filter = 0
    }
    if (tab === 'orders') b.order = b.pinned
    if (tab === 'craft') {
      const id = this.goal && planCraft(this.goal.cost, this.s.bag).batches[0]?.id
      b.recipe = id ?? recipes.find((r) => r.step <= this.s.step && craftLimit(r, this.s.bag) > 0)?.id ?? b.recipe
      b.batches = 1
    }
    this.open(tab)
  }
  private command(cmd: string) {
    const [op, key] = cmd.split(':')
    const g = this.sim,
      b = this.book,
      p = this.pref,
      z = key as Zone,
      item = key as Item
    const same = (page: Page) => page === b.page
    if (tabs.includes(op as Tab)) {
      this.tab(op as Tab)
      return
    }
    if (op === 'close') {
      this.close()
      return
    }
    if (op === 'companion' && same('award') && zones.includes(z)) b.ally = z
    if (op === 'play-friend') {
      this.playFriend()
      return
    }
    if (op === 'focus') {
      this.setDistrict(z)
      return
    }
    if (op === 'harbor') {
      this.visitPort()
      return
    }
    if (op === 'ship') {
      this.ship()
      return
    }
    if (op === 'offline') {
      void keepOffline(() => {
        if (this.book.page === 'config') this.book.render()
      })
      return
    }
    if (op === 'photo') {
      this.stop()
      this.world.loot.flush()
      this.book.show()
      this.persist()
      this.photo.show()
      return
    }
    if (op === 'down') {
      const area = this.hud.panel.querySelector<HTMLElement>('.scroll')!
      area.scrollBy({ top: area.clientHeight * 0.73, behavior: p.motion ? 'smooth' : 'instant' })
      return
    }
    if (op === 'return' && b.returnTo) {
      this.open(b.returnTo)
      return
    }
    if (op === 'auto' || op === 'stop') {
      if (op === 'stop' || this.auto) this.stop()
      else if (this.playing) {
        this.hit(false, this.world.target, true)
        this.heldStart()
        this.auto = true
        this.hud.setAuto(true)
      }
      this.world.canvas.focus({ preventScroll: true })
      return
    }
    if (op === 'map') {
      if (same('map')) {
        this.close()
        return
      }
      b.cursorZone = this.s.zone
      this.open('map')
      return
    }
    if (['config', 'guide', 'confirm', 'award', 'end'].includes(op)) {
      this.open(op as Page)
      return
    }
    if (op === 'dest' || op === 'region') {
      if (!same('map')) {
        b.cursorZone = z
        this.open('map')
        return
      }
      if (g.unlocked(z) && b.cursorZone === z) {
        this.travel(z)
        return
      }
      b.cursorZone = z
    }
    if (op === 'gather' && b.page === 'orders' && g.s.step > 0) {
      b.pinned = b.order
      this.markDirty()
      this.travel(z, () => {
        if (!this.playing || this.localOrderDone()) return
        this.heldStart()
        this.gatheringOrder = this.auto = true
        this.hud.setAuto(true)
        this.hit(false, this.world.target, true)
      })
      return
    }
    if (op === 'go') {
      this.travel(z)
      return
    }
    if (op === 'view') {
      this.showLandmark(z, 'map')
      return
    }
    if (op === 'task' || op === 'story') {
      b.order = op === 'story' ? -1 : b.pinned
      if (same('orders')) {
        b.render(true)
        return
      }
      this.open('orders')
      return
    }
    if (op === 'filter') b.filter = Number(key)
    if (op === 'select') b.selected = item
    if (op === 'material') {
      const it = items[item]
      if (it.kind === 'made') {
        if (b.page === 'orders' || b.page === 'bag' || b.page === 'tools') b.returnTo = b.page
        b.recipe = item
        b.batches = 1
        this.open('craft')
      } else if (!g.unlocked(it.zone)) {
        b.cursorZone = it.zone
        this.open('map')
      } else this.travel(it.zone)
      return
    }
    if (op === 'cabinet') {
      const index = zones.indexOf(this.s.zone) * 5
      const found = this.s.curios.slice(index, index + 5).findIndex((n) => n > 0)
      b.curio = index + Math.max(0, found)
      this.open('cabinet')
      return
    }
    if (op === 'curio') b.curio = Number(key)
    if (op === 'tool') b.tool = z
    if (op === 'upgrade' || op === 'gild') {
      const gild = op === 'gild'
      if (!(gild ? g.gild(z) : g.improve(z))) return
      const inputs = this.hud.ingredients()
      this.audio.cue('craft')
      this.hud.toast(
        locales[z].tool + (gild ? ' · Gilding ' + this.s.gilding[z] : ' · Rank ' + this.s.tools[z]),
        toolArt(z, this.s.tools[z], this.s.gilding[z]),
      )
      this.refresh()
      b.render()
      this.hud.assemble('.tool-info .large', inputs)
      this.persist()
      return
    }
    if (op === 'skill') {
      const perk = perks.find((v) => v.id === key)
      if (!perk || !g.learn(key)) return
      this.audio.cue('rare')
      this.hud.toast(perk.name + ' · ' + this.s.perks[key], perk.icon, 'Skill upgraded')
      this.refresh()
      b.render()
      this.hud.assemble('.perk:has([data-do="skill:' + key + '"]) .art', [])
      this.persist()
      return
    }
    if (op === 'catalogue') {
      b.showAllRecipes = !b.showAllRecipes
      if (!b.showAllRecipes && recipes.find((r) => r.id === b.recipe)!.step > this.s.step)
        b.recipe = recipes.find((r) => r.step > this.s.step)?.id ?? b.recipe
    }
    if (op === 'recipe') {
      if (b.page === 'orders' || b.page === 'bag' || b.page === 'tools') b.returnTo = b.page
      b.recipe = item
      b.batches = 1
      if (!same('craft')) {
        this.open('craft')
        return
      }
    }
    if (op === 'amount') {
      const r = recipes.find((v) => v.id === b.recipe)!
      const goal = b.returnTo === 'orders' ? b.job : this.goal
      const target = goal && planCraft(goal.cost, this.s.bag).batches.find((v) => v.id === b.recipe)
      const n =
        key === 'plus'
          ? b.batches + 1
          : key === 'minus'
            ? b.batches - 1
            : key === 'need'
              ? (target?.batches ?? 1)
              : key === 'max'
                ? craftLimit(r, this.s.bag)
                : Number(key)
      b.batches = Math.max(1, n)
    }
    if (op === 'make') {
      this.craft()
      return
    }
    if (op === 'order') {
      b.order = key === 'main' ? -1 : Number(key)
      if (!same('orders')) {
        this.open('orders')
        return
      }
    }
    if (op === 'pin' || op === 'unpin') {
      b.pinned = op === 'pin' ? b.order : -1
      this.markDirty()
      this.hud.toast(this.goal.title, 'orders', 'Now tracking')
      this.hud.update(b.pinned)
    }
    if (op === 'deliver') {
      this.deliver()
      return
    }
    if (op === 'prepare') {
      this.craftBill()
      return
    }
    if (op === 'mute') {
      p.muted = !p.muted
      this.audio.volumes()
      this.hud.update(b.pinned)
      this.markDirty()
    }
    if (op === 'toggle') {
      const k = key as 'motion' | 'continuous' | 'numbers' | 'showHints' | 'garlands'
      p[k] = !p[k]
      this.world.motion = p.motion
      if (k === 'garlands') this.showDecorations()
      this.hud.update(b.pinned)
      this.markDirty()
    }
    if (op === 'quality') {
      p.quality = key as Preferences['quality']
      this.world.quality = p.quality
      this.world.resize()
      this.hud.resize()
      this.markDirty()
    }
    if (op === 'screen') {
      void (
        document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
      ).catch(() => this.hud.toast('Fullscreen unavailable', 'map'))
    }
    if (op === 'export') this.saves.download(this.sim, p, this.world.loot.pending)
    if (op === 'import') document.getElementById('import')!.click()
    if (op === 'accept' && this.incoming) {
      this.replace(this.incoming)
      return
    }
    if (op === 'reset') {
      this.replace(null)
      return
    }
    this.audio.cue('tap')
    b.render()
    if ((op === 'select' || op === 'curio') && this.hud.panel.querySelector('.item-info')) {
      this.hud.panel
        .querySelector('.item-info')
        ?.scrollIntoView({ block: 'nearest', behavior: p.motion ? 'smooth' : 'instant' })
    }
  }
}
