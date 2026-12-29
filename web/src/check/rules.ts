/**
 * Looks at a bench press with fixed rules. The numbers come from tests with the 3D model of this site, where the true
 * position of every joint is known, filmed from many sides. Only what one phone can tell apart is judged. Whether the
 * elbows flare or the hips lift could not be told reliably, so the page does not say anything about it.
 */

/** x and y in pixels of the picture, y goes down, and how sure the model is, 0 to 1. */
export type Point = [x: number, y: number, sure: number]
export interface Frame {
  /** Seconds. */
  t: number
  /** The 33 points of MediaPipe, or null when nobody was seen. */
  p: Point[] | null
}
export type Tool = 'bar' | 'free'
/** Both hands on one bar, or each with its own weight. */
export const toolOf = (id: string): Tool => (/dumbbell|kettlebell|cable/.test(id) ? 'free' : 'bar')
/** On a bench that slopes down the hips are higher than the head, so the body lies flatter in the picture. */
export const slopes = (id: string) => /decline/.test(id)
export const isBench = (id: string) => /bench-press/.test(id)

type Arm = readonly [shoulder: number, elbow: number, wrist: number]
const LEFT: Arm = [11, 13, 15]
const RIGHT: Arm = [12, 14, 16]
export const ARMS = { left: LEFT, right: RIGHT }

/** Below this the points are often wrong by half a metre, above it by about 6 cm. */
export const SURE = 0.75
const FEW = 0.55
/** How much of the height at the top is left at the bottom. */
const SHALLOW: Record<Tool, number> = { bar: 0.36, free: 0.32 }
/** Hands this much wider than the shoulders, as the pictures show it. */
const WIDE = 2.6
/** One hand this far behind the other, as a share of the way: about 0.2 seconds. */
const LAG = 0.13

export const middle = (list: number[]) => {
  if (!list.length) return NaN
  const s = [...list].sort((a, b) => a - b)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
export const part = (list: number[], share: number) => {
  const s = [...list].sort((a, b) => a - b)
  return s[Math.min(s.length - 1, Math.max(0, Math.round(share * (s.length - 1))))]
}
const sure = (p: Point[], arm: Arm) => Math.min(...arm.map((i) => p[i][2]))
const height = (p: Point[], [shoulder, , wrist]: Arm) => p[shoulder][1] - p[wrist][1]

export interface Rep {
  /** Seconds: at the top before, at the bottom, and at the top after. */
  from: number
  low: number
  to: number
  /** 0 is the shoulder, 1 the highest point of the set. */
  bottom: number
  top: number
  down: number
  up: number
}

export type Trouble = 'nobody' | 'unsure' | 'side' | 'low' | 'behind' | 'still'
export type Finding = { id: 'deep' | 'shallow' | 'maybe' | 'fade' | 'short' | 'drop' | 'wide' | 'lag' | 'even' | 'steady'; good: boolean; reps: number[]; value?: number; side?: 'left' | 'right' }
export interface Report {
  trouble: Trouble | null
  /** Share of the pictures that could be used. */
  seen: number
  /** The arm that was measured. */
  near: 'left' | 'right'
  reps: Rep[]
  findings: Finding[]
  /** Hands compared with the shoulders, for a bar. */
  grip?: number
}

/** From where the camera looks, from the body itself. */
export function viewOf(frames: Point[][], down = false): Trouble | null {
  const at = (f: (p: Point[]) => number) => middle(frames.map(f))
  const across = [at((p) => p[11][0] - p[12][0]), at((p) => p[11][1] - p[12][1])]
  const along = [at((p) => (p[23][0] + p[24][0] - p[11][0] - p[12][0]) / 2), at((p) => (p[23][1] + p[24][1] - p[11][1] - p[12][1]) / 2)]
  const [wide, long] = [Math.hypot(across[0], across[1]), Math.hypot(along[0], along[1])]
  // Seen from the feet, the hips are lower in the picture than the shoulders.
  if (along[1] < -0.35 * long) return 'behind'
  if (wide < 0.4 * long) return 'side'
  if (along[1] < (down ? 0.05 : 0.2) * long) return 'side'
  // Far too short for a body: the phone is down at the bench and looks along it.
  if (long < 0.62 * wide) return 'low'
  return null
}

/** Takes single wrong pictures out. */
export function smooth(list: { t: number; v: number }[]) {
  return list.map((x, i) => ({ t: x.t, v: middle(list.slice(Math.max(0, i - 1), i + 2).map((y) => y.v)) }))
}

/** Splits the height of the hands into repetitions. */
export function repsOf(line: { t: number; v: number }[]): Rep[] {
  if (line.length < 5) return []
  const values = line.map((x) => x.v)
  const [low, high] = [part(values, 0.06), part(values, 0.94)]
  const swing = high - low
  // Less than a fifth of the way is no press.
  if (swing < 0.2) return []
  const [lower, upper] = [low + 0.4 * swing, low + 0.65 * swing]
  const reps: Rep[] = []
  let top = -1
  let bottom = -1
  for (let i = 0; i < line.length; i++) {
    const v = line[i].v
    if (bottom < 0) {
      if (v >= upper && (top < 0 || v >= line[top].v - 0.04 * swing)) top = i
      if (v <= lower && top >= 0) bottom = i
      continue
    }
    if (v < line[bottom].v) bottom = i
    if (v < upper) continue
    // Up again: walk on to the highest point before the next way down.
    let end = i
    while (end + 1 < line.length && line[end + 1].v > line[end].v + 0.02 * swing) end++
    const floor = line.slice(top, end + 1).map((x) => x.v)
    reps.push({
      from: line[top].t, low: line[bottom].t, to: line[end].t,
      bottom: middle([...floor].sort((a, b) => a - b).slice(0, 2)), top: Math.max(line[top].v, line[end].v),
      down: line[bottom].t - line[top].t, up: line[end].t - line[bottom].t,
    })
    top = end
    bottom = -1
    i = end
  }
  return reps
}

export function judge(frames: Frame[], tool: Tool, down = false): Report {
  const people = frames.filter((f): f is { t: number; p: Point[] } => f.p !== null)
  const mean = (arm: Arm) => people.reduce((n, f) => n + sure(f.p, arm), 0) / Math.max(1, people.length)
  const near = mean(LEFT) >= mean(RIGHT) ? 'left' : 'right'
  const arm = ARMS[near]
  const other = near === 'left' ? RIGHT : LEFT
  const clear = people.filter((f) => sure(f.p, arm) >= SURE)
  const report: Report = { trouble: null, seen: clear.length / Math.max(1, frames.length), near, reps: [], findings: [] }
  if (!people.length || people.length < 0.4 * frames.length) return { ...report, trouble: 'nobody' }
  const view = clear.length >= 6 ? viewOf(clear.map((f) => f.p), down) : null
  if (view) return { ...report, trouble: view }
  if (report.seen < FEW) return { ...report, trouble: 'unsure' }

  const full = part(clear.map((f) => height(f.p, arm)), 0.92)
  if (!(full > 0)) return { ...report, trouble: 'unsure' }
  const line = smooth(clear.map((f) => ({ t: f.t, v: height(f.p, arm) / full })).filter((x) => x.v > -0.8 && x.v < 1.6))
  const reps = (report.reps = repsOf(line))
  if (!reps.length) return { ...report, trouble: 'still' }
  const add = (id: Finding['id'], good: boolean, which: number[] = [], more: Partial<Finding> = {}) => report.findings.push({ id, good, reps: which, ...more })
  const all = (test: (r: Rep) => boolean) => reps.flatMap((r, i) => (test(r) ? [i + 1] : []))

  // How far down.
  const line2 = SHALLOW[tool]
  const shallow = all((r) => r.bottom > line2 + 0.05)
  const depth = middle(reps.map((r) => r.bottom))
  if (depth > line2 + 0.05) add('shallow', false, shallow)
  else if (depth > line2 - 0.03) add('maybe', false)
  else if (shallow.length) add('fade', false, shallow)
  else add('deep', true)

  // The best repetition of the same video is the measure, so the place of the camera does not matter.
  if (reps.length >= 3) {
    const best = part(reps.map((r) => r.top), 0.8)
    const short = all((r) => r.top < best - 0.14)
    if (short.length) add('short', false, short)
    const fast = all((r) => r.down > 0 && r.down < 0.5)
    if (fast.length * 2 > reps.length) add('drop', false, fast)
    if (!short.length && !shallow.length && fast.length * 2 <= reps.length) add('steady', true)
  }

  const both = clear.filter((f) => sure(f.p, other) >= SURE)
  if (both.length >= 12) {
    // The hand that is behind is higher on the way down and lower on the way up. The place of the camera cannot do both.
    const { up, down } = lagOf(both, reps)
    const lag = (down - up) / 2
    if (Math.abs(lag) > LAG) add('lag', false, [], { side: lag > 0 ? 'left' : 'right', value: Math.abs(lag) })
    else if (Number.isFinite(lag)) add('even', true)
  }
  if (tool === 'bar' && both.length >= 8) {
    const grip = middle(both.map(({ p }) => {
      const [x, y] = [p[11][0] - p[12][0], p[11][1] - p[12][1]]
      return ((p[15][0] - p[16][0]) * x + (p[15][1] - p[16][1]) * y) / (x * x + y * y)
    }))
    if (grip > 0.6 && grip < 4) {
      report.grip = grip
      if (grip > WIDE) add('wide', false, [], { value: grip })
    }
  }
  return report
}

/** How far the left hand is above the right one on the way up and on the way down, each as a share of its own way. */
function lagOf(frames: Frame[], reps: Rep[]) {
  const both = frames.filter((f): f is { t: number; p: Point[] } => f.p !== null && sure(f.p, LEFT) >= SURE && sure(f.p, RIGHT) >= SURE)
  const [l, r] = [LEFT, RIGHT].map((arm) => part(both.map((f) => height(f.p, arm)), 0.92))
  const [l0, r0] = [LEFT, RIGHT].map((arm) => part(both.map((f) => height(f.p, arm)), 0.08))
  const gap = (from: number, to: number) => both.filter((f) => f.t > from && f.t < to).map((f) => (height(f.p, LEFT) - l0) / (l - l0) - (height(f.p, RIGHT) - r0) / (r - r0))
  return { up: middle(reps.flatMap((x) => gap(x.low, x.to))), down: middle(reps.flatMap((x) => gap(x.from, x.low))), n: both.length }
}
