import { asset, type Preferences } from './storage'
import type { Zone } from './sim'

const soundName: Record<Zone, string> = {
  forest: 'wood',
  mine: 'stone',
  meadow: 'grass',
  river: 'water',
  snow: 'crystal',
}
const songFor: Record<Zone, number> = { forest: 1, mine: 5, meadow: 3, river: 4, snow: 2 }
const tracks = [1, 2, 3, 4, 5]
type Cue = 'pickup' | 'rare' | 'open' | 'tap' | 'craft' | 'quest'
const mix: Record<Cue, number> = { pickup: 0.212, rare: 0.31, tap: 0.364, open: 0.394, craft: 0.48, quest: 0.446 }

/** The graph only plays and mixes recordings. All sources are local MP3 assets. */
export class Sound {
  private ctx?: AudioContext
  private master!: GainNode
  private taps!: GainNode
  private bg!: GainNode
  private nature!: GainNode
  private echo!: GainNode
  private samples = new Map<string, Promise<AudioBuffer | null>>()
  private soundscape: { voice: AudioBufferSourceNode; gain: GainNode; zone: Zone } | null = null
  private soundtrack?: HTMLAudioElement
  private plainBackground?: HTMLAudioElement
  private plainVoices = new Map<HTMLAudioElement, number>()
  private paused = true
  private song = 1
  private queue: number[] = []
  private songTimer = 0
  private lastSample = 0
  private lastDing = -1
  private lastRare = -2
  private chain = 0
  private zone: Zone = 'forest'
  private request = 0
  constructor(private pref: Preferences) {}
  get active() {
    return !this.paused && (this.ctx ? this.ctx.state === 'running' : this.soundtrack?.paused === false)
  }
  private connection() {
    const ctx = (this.ctx = new AudioContext({ latencyHint: 'interactive' }))
    const bus = (output: AudioNode, value = 1) => {
      const a = ctx.createGain()
      a.gain.value = value
      a.connect(output)
      return a
    }
    const cap = ctx.createDynamicsCompressor()
    cap.threshold.value = -7
    cap.ratio.value = 5
    cap.knee.value = 6
    cap.attack.value = 0.004
    cap.release.value = 0.22
    cap.connect(ctx.destination)
    this.master = bus(cap)
    this.taps = bus(this.master)
    this.bg = bus(this.master)
    this.nature = bus(this.master)
    this.echo = ctx.createGain()
    // Reflections of the actual pickaxe recording, softly panned away from the dry hit.
    for (const [offset, gain, pan] of [
      [0.096, 0.222, -0.42],
      [0.174, 0.152, 0.59],
      [0.307, 0.087, -0.26],
      [0.454, 0.044, 0.29],
    ]) {
      const delay = ctx.createDelay(0.6),
        filter = ctx.createBiquadFilter(),
        stereo = ctx.createStereoPanner()
      delay.delayTime.value = offset
      filter.type = 'lowpass'
      filter.frequency.value = 2700 - offset * 2830
      stereo.pan.value = pan
      this.echo.connect(delay).connect(filter).connect(stereo).connect(bus(this.taps, gain))
    }
    this.volumes(true)
    this.effectSet(this.zone)
    for (const key of Object.keys(mix)) void this.load(key)
  }
  private file(name: string) {
    const path = 'audio/' + name + '.mp3'
    const src = asset(path)
    // Older Windows WebKit ports allow media elements with file: sources only.
    // The local project also ships a copy of every recording in public/audio.
    return !this.ctx && src.startsWith('blob:') && location.protocol === 'file:' ? './public/' + path : src
  }
  private playlist() {
    this.song = songFor[this.zone]
    this.queue = tracks.filter((id) => id !== this.song)
    this.soundtrack = new Audio()
    const song = this.soundtrack
    song.preload = 'auto'
    if (this.ctx) this.ctx.createMediaElementSource(song).connect(this.bg)
    else this.volumes(true)
    song.onended = () => {
      // Finish the phrase even on quick trips. Prefer the current landscape at the next pause.
      if (!this.queue.length) this.queue = [...tracks]
      const own = songFor[this.zone]
      const next =
        own !== this.song && this.queue.includes(own) ? own : (this.queue.find((id) => id !== this.song) ?? 1)
      this.queue = this.queue.filter((id) => id !== next)
      this.song = next
      window.clearTimeout(this.songTimer)
      this.songTimer = window.setTimeout(() => {
        this.songTimer = 0
        if (!this.paused) this.playSong(true)
      }, 11300)
    }
  }
  /** Decode the first set of recorded impacts behind the loading screen.
   * Music, ambience and effects still wait for an explicit player gesture. */
  prepare() {
    if (this.ctx || typeof AudioContext === 'undefined' || this.pref.muted) return
    try {
      this.connection()
      const ctx = this.ctx as AudioContext | undefined
      if (ctx?.state === 'running') {
        void ctx
          .suspend()
          .then(() => {
            if (!this.paused) return ctx.resume()
          })
          .catch(() => {})
      }
    } catch {
      this.disconnect()
    }
  }
  private disconnect() {
    void this.ctx?.close().catch(() => {})
    this.ctx = undefined
    this.samples.clear()
  }
  start() {
    if (!this.soundtrack) {
      try {
        if (!this.ctx && typeof AudioContext !== 'undefined') this.connection()
        this.playlist()
      } catch {
        this.disconnect()
        this.playlist()
      }
    }
    const ctx = this.ctx
    if (ctx?.state === 'suspended' || String(ctx?.state) === 'interrupted') void ctx?.resume().catch(() => {})
    if (!this.paused) {
      if (this.soundtrack?.paused && !this.soundtrack.ended && !this.songTimer) this.playSong()
      return
    }
    this.paused = false
    this.playSong()
    void this.environment()
  }
  private playSong(next = false) {
    const player = this.soundtrack
    if (!player || this.songTimer) return
    if (!player.src || next || player.ended) player.src = this.file('music-' + this.song)
    void player.play().catch(() => {})
  }
  suspend() {
    this.paused = true
    this.soundtrack?.pause()
    this.plainBackground?.pause()
    for (const voice of this.plainVoices.keys()) voice.pause()
    this.plainVoices.clear()
    if (this.ctx?.state === 'running') void this.ctx.suspend().catch(() => {})
  }
  volumes(instant = false) {
    if (!this.ctx) {
      const p = this.pref,
        k = p.muted ? 0 : 1
      if (this.soundtrack) this.soundtrack.volume = k * p.music * 0.0071
      if (this.plainBackground) this.plainBackground.volume = k * p.ambient * 0.0038
      for (const [audio, n] of this.plainVoices) audio.volume = Math.min(1, (k * n * p.sounds) / 72)
      return
    }
    const p = this.pref,
      t = this.ctx.currentTime
    const change = (node: GainNode, n: number) => {
      node.gain.cancelScheduledValues(t)
      if (instant) node.gain.value = n
      else node.gain.setTargetAtTime(n, t, 0.039)
    }
    change(this.master, p.muted ? 0 : 1)
    change(this.taps, p.sounds / 72)
    change(this.bg, p.music * 0.0071)
    change(this.nature, p.ambient * 0.0038)
  }
  private load(key: string): Promise<AudioBuffer | null> {
    const cached = this.samples.get(key)
    if (cached) return cached
    const file = asset('audio/' + key + '.mp3')
    const result = fetch(file)
      .then((r) => r.arrayBuffer())
      .then((raw) => this.ctx!.decodeAudioData(raw))
      .catch(() => null)
    this.samples.set(key, result)
    return result
  }
  private effectSet(z: Zone) {
    const n = soundName[z]
    for (let i = 1; i <= 4; i++) void this.load(n + '-' + i)
    void this.load('break-' + n)
    void this.load('grass-1')
  }
  private async environment() {
    if (!this.ctx) {
      if (this.plainBackground?.dataset.zone !== this.zone) {
        this.plainBackground?.pause()
        const voice = (this.plainBackground = new Audio(this.file('amb-' + this.zone)))
        voice.loop = true
        voice.dataset.zone = this.zone
        this.volumes()
      }
      if (!this.paused) void this.plainBackground.play().catch(() => {})
      return
    }
    if (this.soundscape?.zone === this.zone) return
    const request = ++this.request,
      zone = this.zone
    const buffer = await this.load('amb-' + zone)
    if (!buffer || this.request !== request || this.zone !== zone) return
    const ctx = this.ctx,
      t = ctx.currentTime
    const old = this.soundscape
    if (old) {
      old.gain.gain.cancelScheduledValues(t)
      old.gain.gain.setTargetAtTime(0, t, 0.306)
      old.voice.stop(t + 1.6)
      this.samples.delete('amb-' + old.zone)
    }
    const voice = ctx.createBufferSource(),
      gain = ctx.createGain()
    voice.buffer = buffer
    voice.loop = true
    voice.connect(gain)
    gain.connect(this.nature)
    gain.gain.value = 0
    gain.gain.setTargetAtTime(1, t, 0.412)
    voice.start()
    this.soundscape = { voice, gain, zone }
  }
  location(z: Zone) {
    this.zone = z
    if (this.ctx) this.effectSet(z)
    if (this.soundtrack) void this.environment()
  }
  private plainSample(key: string, level: number, rate: number) {
    if (this.plainVoices.size >= 9 || this.paused || this.pref.muted || !this.pref.sounds) return
    const a = new Audio(this.file(key))
    a.volume = Math.min(1, (level * this.pref.sounds) / 72)
    a.playbackRate = rate
    this.plainVoices.set(a, level)
    const done = () => this.plainVoices.delete(a)
    a.onended = done
    void a.play().catch(done)
  }
  private async sample(key: string, level: number, rate: number, pan: number, echo = false) {
    const ctx = this.ctx
    if (this.paused || this.pref.muted) return
    if (!ctx) {
      this.plainSample(key, level, rate)
      if (echo)
        window.setTimeout(() => {
          if (this.zone === 'mine') this.plainSample(key, level * 0.24, rate)
        }, 143)
      return
    }
    const start = performance.now()
    const buffer = await this.load(key)
    if (!buffer || performance.now() - start > 470 || this.paused) return
    const voice = ctx.createBufferSource(),
      g = ctx.createGain(),
      p = ctx.createStereoPanner()
    voice.buffer = buffer
    voice.playbackRate.value = rate
    p.pan.value = Math.min(0.76, Math.max(-0.76, pan))
    g.gain.value = level
    voice.connect(g).connect(p).connect(this.taps)
    if (echo) p.connect(this.echo)
    voice.start()
  }
  hit(breaking: boolean, crit: boolean, plant: boolean) {
    const material = plant ? 'grass' : soundName[this.zone]
    const n = (this.lastSample + 1 + Math.floor(Math.random() * 3)) % 4
    this.lastSample = n
    const name = breaking && !plant ? 'break-' + material : material + '-' + (plant ? 1 : n + 1)
    const level = (breaking ? 0.606 : 0.56) * (crit ? 1.13 : 1) * (this.zone === 'mine' ? 1.09 : 1)
    void this.sample(
      name,
      level,
      (0.959 + Math.random() * 0.082) * (crit ? 1.06 : 1),
      Math.random() * 0.2 - 0.1,
      this.zone === 'mine',
    )
  }
  cue(key: Cue, pan = 0) {
    if (this.paused) return
    const now = this.ctx?.currentTime ?? performance.now() / 1000
    let rate = 1
    if (key === 'pickup') {
      const gap = now - this.lastDing
      if (gap < 0.071) return
      this.lastDing = now
      this.chain = gap < 0.395 ? Math.min(this.chain + 1, 5) : 0
      rate = 0.953 + this.chain * 0.046 + Math.random() * 0.039
    }
    if (this.ctx && (key === 'rare' || key === 'quest')) {
      if (key === 'rare' && now - this.lastRare < 0.68) return
      this.lastRare = now
      this.bg.gain.cancelScheduledValues(now)
      this.bg.gain.setTargetAtTime(this.pref.music * 0.0035, now, 0.038)
      this.bg.gain.setTargetAtTime(this.pref.music * 0.0071, now + 1.4, 0.51)
    }
    if (key === 'tap' || key === 'craft') rate = 0.973 + Math.random() * 0.073
    void this.sample(key, mix[key], rate, pan)
  }
}
