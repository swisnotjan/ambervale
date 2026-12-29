import type { Zone } from './contract.ts'
import { outings } from './friends.ts'

export interface Spot {
  /** Positions and radii on a square with (0,0) at its top left corner. */
  x: number
  y: number
  r: number
  id: number
  value: number
  lit: boolean
  show: boolean
  open: boolean
  matched: boolean
}
export type Signal = 'hit' | 'miss' | 'watch' | 'turn'
interface Feedback {
  type: Signal
  id: number
}

export class Outing {
  readonly goal: number
  readonly limit: number
  readonly spots: Spot[] = []
  private clock = 0
  private next = 0
  private delay = 0
  private pressed = -1
  private turn = 0
  private index = 0
  private route: number[] = []
  private echoRound = 0
  private flipped: number[] = []
  private lights = 0
  private sequence = 0
  private fruit = 0
  private feedback: Feedback[] = []
  private random: () => number
  right = 0
  preview = false
  done = false
  ring = 1
  green = false
  get remaining() {
    return Math.max(0, 1 - this.clock / this.limit)
  }
  constructor(
    public z: Zone,
    random: () => number = Math.random,
    private gentle = false,
  ) {
    this.random = random
    this.goal = outings[z].goal
    this.limit = { forest: 13.6, mine: 26, meadow: 16, river: 15, snow: 24 }[z] * (gentle ? 1.38 : 1)
    const add = (x: number, y: number, r: number, value: number) => {
      this.spots.push({
        x,
        y,
        r,
        id: this.spots.length,
        value,
        lit: false,
        show: true,
        open: false,
        matched: false,
      })
    }
    if (z === 'forest') {
      for (let i = 0; i < 3; i++) add(0.214 + i * 0.286, 0.118, 0.123, i)
      for (const q of this.spots) q.show = false
      this.queue()
    }
    if (z === 'mine') {
      for (let i = 0; i < 3; i++) add(0.197 + i * 0.303, i === 1 ? 0.405 : 0.552, 0.149, i)
      this.repeat()
    }
    if (z === 'meadow' || z === 'snow') {
      const deck = this.shuffle([0, 1, 2, 3, 0, 1, 2, 3])
      for (let i = 0; i < 9; i++) {
        if (z === 'snow' && i === 4) continue
        add(
          0.24 + (i % 3) * 0.26,
          0.24 + Math.floor(i / 3) * 0.26,
          0.125,
          z === 'snow' ? deck[this.spots.length] : i,
        )
      }
      if (z === 'meadow') this.path()
      else {
        this.preview = true
        this.delay = 1.86
        for (const q of this.spots) q.open = true
      }
    }
    if (z === 'river') {
      add(0.5, 0.519, 0.297, 0)
      this.moveFish()
    }
  }
  private shuffle(a: number[]) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.random() * (i + 1))
      const q = a[i]
      a[i] = a[j]
      a[j] = q
    }
    return a
  }
  private queue() {
    const a = this.shuffle([0, 1, 2])
    if (a[0] === this.route.at(-1)) a.reverse()
    this.route.push(...a)
  }
  private repeat() {
    this.index = this.sequence = 0
    this.route = []
    for (let j = 0; j < this.echoRound + 2; j++) {
      const n =
        this.route.length === 0
          ? Math.floor(this.random() * 3)
          : (this.route.at(-1)! + 1 + Math.floor(this.random() * 2)) % 3
      this.route.push(n)
    }
    this.delay = 0.49
    this.preview = true
  }
  private path() {
    const seed = this.random()
    let route =
      seed < 0.34 ? [0, 1, 2, 5, 8, 7, 6, 3] : seed < 0.67 ? [0, 1, 2, 5, 4, 3, 6, 7] : [1, 2, 5, 8, 7, 4, 3, 0]
    const turns = Math.floor(this.random() * 4)
    for (let t = 0; t < turns; t++) route = route.map((a) => (a % 3) * 3 + 2 - Math.floor(a / 3))
    if (this.random() < 0.5) route.reverse()
    this.route = route
    this.index = 0
    for (const q of this.spots) {
      q.matched = false
      q.show = route.includes(q.id)
      q.lit = q.id === route[0]
    }
  }
  get nextFlower() {
    return this.z === 'meadow' ? this.spots[this.route[this.index + 1]] : undefined
  }
  get echoCount() {
    return {
      total: this.route.length,
      index: this.preview ? Math.min(this.route.length, this.sequence) : this.index,
    }
  }
  get catches() {
    return this.turn
  }
  private moveFish() {
    const p = this.spots[0]
    p.x = 0.282 + 0.436 * this.random()
    p.y = 0.315 + 0.364 * this.random()
    p.lit = p.open = false
    this.ring = 1
    this.pressed = -1
    // Each bite lasts the same time but arrives on a slightly different beat.
    this.next = 0.398 + this.random() * 0.291
  }
  private emit(type: Signal, id: number) {
    this.feedback.push({ type, id })
  }
  drain() {
    const result = this.feedback
    this.feedback = []
    return result
  }
  private success(i: number) {
    this.right++
    this.emit('hit', i)
    if (this.right === this.goal) this.done = true
  }
  /** Pointer, sweep and keyboard input all resolve to one target here. */
  choose(id: number) {
    if (this.done || this.preview || !Number.isInteger(id)) return
    const q = this.spots[id]
    if (!q || !q.show || q.matched) return
    if (this.z === 'forest') {
      q.show = false
      this.success(id)
    } else if (this.z === 'mine') {
      if (this.lights > 0) return
      if (this.route[this.index] !== id) {
        this.emit('miss', id)
        this.preview = true
        this.delay = 0.457
        this.sequence = this.index
        return
      }
      this.success(id)
      q.lit = true
      this.lights = 0.133
      this.index++
      if (this.index === this.route.length && !this.done) {
        this.echoRound++
        this.repeat()
      }
    } else if (this.z === 'meadow') {
      if (!q.lit) return
      this.success(id)
      q.lit = false
      q.matched = true
      this.index++
      if (this.index === this.route.length) {
        this.preview = !this.done
        this.delay = 0.498
      } else this.spots[this.route[this.index]].lit = true
    } else if (this.z === 'river') {
      if (this.pressed === this.turn || this.clock < 0.242) return
      this.pressed = this.turn
      if (this.green) {
        this.green = false
        q.open = q.lit = true
        this.success(0)
      } else this.emit('miss', 0)
    } else if (!q.open && this.flipped.length < 2) {
      q.open = true
      this.flipped.push(id)
      if (this.flipped.length === 1) {
        this.emit('turn', id)
        return
      }
      const first = this.spots[this.flipped[0]]
      if (first.value === q.value) {
        this.success(id)
        first.matched = q.matched = true
        this.flipped = []
      } else {
        this.emit('miss', id)
        this.delay = 0.655
      }
    }
  }
  step(dt: number) {
    if (this.done || dt <= 0) return
    this.clock += dt
    this.delay -= dt
    const gentle = this.gentle
    const speed = gentle ? 1.38 : 1
    if (this.z === 'forest') {
      if (this.fruit < this.goal && this.clock >= this.next) {
        if (this.fruit === this.route.length) this.queue()
        const q = this.spots[this.route[this.fruit]]
        if (!q.show) {
          q.show = true
          q.y = 0.065
          q.x = 0.214 + q.id * 0.286
          this.fruit++
          this.next = this.clock + speed * (0.586 + this.random() * 0.174)
        }
      }
      for (const q of this.spots) {
        if (!q.show) continue
        q.y += (dt * (0.236 + 0.383 * q.y)) / speed
        if (!gentle) q.x = 0.214 + q.id * 0.286 + 0.033 * Math.sin(q.y * 7 + q.id * 5)
        if (q.y >= 0.954) q.show = false
      }
      if (this.fruit === this.goal && this.spots.every((q) => !q.show)) this.done = true
    }
    if (this.z === 'mine') {
      this.lights -= dt
      if (this.lights <= 0) for (const q of this.spots) q.lit = false
      if (this.preview && this.delay <= 0) {
        if (this.sequence === this.route.length) this.preview = false
        else {
          const id = this.route[this.sequence++]
          this.lights = 0.433 * speed
          this.delay = 0.689 * speed
          this.spots[id].lit = true
          this.emit('watch', id)
        }
      }
    }
    if (this.z === 'meadow' && this.preview && this.delay <= 0) {
      this.preview = false
      this.path()
    }
    if (this.z === 'river') {
      const turnLength = this.limit / this.goal
      const elapsed = this.clock / turnLength
      if (Math.floor(elapsed) > this.turn) {
        this.turn++
        this.moveFish()
      }
      const delta = elapsed - this.turn - this.next
      this.ring = Math.max(0.083, Math.min(1, 0.423 - delta * 1.044))
      this.green = Math.abs(delta) < 0.133 && this.pressed !== this.turn
      this.spots[0].open = this.pressed === this.turn
    }
    if (this.z === 'snow' && this.delay <= 0) {
      if (this.preview) {
        for (const q of this.spots) q.open = false
        this.preview = false
      }
      if (this.flipped.length === 2) {
        for (const id of this.flipped) this.spots[id].open = false
        this.flipped = []
      }
    }
    if (this.clock >= this.limit) this.done = true
  }
}
