import type { Zone } from '../sim/contract'
import { ShadeMap, type Glow } from './light'
import { Builder } from './model'
import type { P3 } from './math'
export interface Actor {
  kind: 'sails' | 'boat' | 'lift' | 'fish' | 'float' | 'beacon' | 'waterwheel' | 'smoke' | 'cascade'
  model: Builder
  p: P3
  yaw: number
  scale: number
  phase: number
}
export class Stage {
  b: Builder
  ao = new ShadeMap()
  lamps: Glow[] = []
  actors: Actor[] = []
  constructor(
    public zone: Zone,
    public restored: boolean,
    seed: number,
    expectedQuads = 131072,
  ) {
    this.b = new Builder(seed, expectedQuads)
  }
  actor(kind: Actor['kind'], p: P3, yaw = 0, scale = 1) {
    const model = new Builder(this.b.r.int(1, 1e6), 1024)
    this.actors.push({ kind, p, yaw, scale, phase: this.b.r.angle(), model })
    return model
  }
  glow(strength = 1, color = 0xffaa36) {
    this.lamps.push({ p: this.b.xyz(), strength, color })
  }
}
