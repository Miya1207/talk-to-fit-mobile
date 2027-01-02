import type { Program, Session, SetLog } from './db'
import { setsForWeek } from './progression'
import { nextWorkout, startOf } from './training'
import { credit, GROUPS, weekly, type Group, type Worked } from './volume'

type Find = (id: string) => Worked | undefined
export type Pace = 'slow' | 'normal' | 'fast'
export const DAY = 86_400_000
const ALL = Object.keys(GROUPS) as Group[]

/** YYYY-MM-DD in the time of the phone. */
export const local = (date: Date | string = new Date()) => new Date(date).toLocaleDateString('sv')
export const plus = (day: string, n: number) => {
  const d = new Date(`${day}T12:00:00`)
  d.setDate(d.getDate() + n)
  return local(d)
}
export const between = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY)

/**
 * Days a muscle rests before its next hard workout. Studies find performance back after about 24 hours with few sets
 * away from failure, 48 with ordinary workouts, and up to 72 after failure or a lot of work.
 */
export function restDays(sets: number, reserve: number, pace: Pace) {
  if (sets < 2) return 0
  const usual = sets <= 3 ? 1 : sets <= 11 ? 2 : 3
  const more = (reserve < 1 ? 1 : 0) + (pace === 'slow' ? 1 : 0)
  return Math.min(4, Math.max(Math.min(usual, 2), usual + more - (pace === 'fast' ? 1 : 0)))
}

/** Did an exercise go down since last time? Fewer repetitions after adding weight is normal and does not count. */
export function worse(before: SetLog[], after: SetLog[]): boolean | null {
  const best = (sets: SetLog[]) => sets.filter((s) => s.done && s.reps).sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0) || b.reps! - a.reps!)[0]
  const [a, b] = [best(before), best(after)]
  if (!a || !b) return null
  if ((b.weight ?? 0) > (a.weight ?? 0)) return false
  if ((b.weight ?? 0) < (a.weight ?? 0)) return b.reps! <= a.reps! + 1
  return b.reps! <= a.reps! - 2
}

/**
 * How fast a person recovers, from their own log: did they do worse than last time when the same exercise came
 * back within a week, and how did they feel before the workout? A guess, not a measurement.
 */
export function pace(sessions: Session[], sleep: 'good' | 'poor' = 'good'): { pace: Pace; seen: number; bad: number } {
  const done = sessions.filter((s) => s.finished).sort((a, b) => a.date.localeCompare(b.date))
  const last = new Map<string, { date: string; sets: SetLog[] }>()
  const votes: { bad: boolean; gap: number }[] = []
  for (const s of done) {
    let down = 0
    let all = 0
    let gap = 7
    for (const e of s.exercises) {
      if (!e.sets.some((x) => x.done)) continue
      const old = last.get(e.id)
      last.set(e.id, { date: s.date, sets: e.sets })
      const days = old ? between(local(old.date), local(s.date)) : 0
      if (!old || days < 1 || days > 7) continue
      const w = worse(old.sets, e.sets)
      if (w === null) continue
      all++
      gap = Math.min(gap, days)
      if (w) down++
    }
    if (all >= 2) votes.push({ bad: down * 2 >= all || s.check?.sore === 2, gap })
  }
  const recent = votes.slice(-8)
  const bad = recent.filter((v) => v.bad).length
  const seen = recent.length
  // Without enough workouts, only the sleep a person told us about counts.
  if (seen < 4) return { pace: sleep === 'poor' ? 'slow' : 'normal', seen, bad }
  if (bad / seen >= 0.5) return { pace: 'slow', seen, bad }
  if (seen >= 6 && bad === 0 && sleep === 'good' && recent.filter((v) => v.gap <= 3).length >= 3) return { pace: 'fast', seen, bad }
  return { pace: 'normal', seen, bad }
}

/** The first day on which each muscle is ready again. Muscles that are ready now are left out. */
export function tired(sessions: Session[], find: Find, reserve: number, speed: Pace, today: string) {
  const ready = new Map<Group, string>()
  for (const s of sessions) {
    const on = local(s.date)
    if (between(on, today) > 4) continue
    for (const group of ALL) {
      const sets = s.exercises.reduce((sum, e) => sum + e.sets.filter((x) => x.done).length * credit(find(e.id), group), 0)
      const until = plus(on, restDays(sets, reserve, speed))
      if (until > today && until > (ready.get(group) ?? '')) ready.set(group, until)
    }
  }
  return ready
}

type Days = Program['days']
const loads = (days: Days, find: Find) => ALL.map((group) => days.map((d) => weekly([d], group, 'maxSets', find)))

/** The places where a muscle comes back too early, in a week that repeats. `on` holds the day of the week of each workout. */
export function clashes(days: Days, on: number[], find: Find, reserve: number, speed: Pace) {
  const table = loads(days, find)
  const found: { group: Group; has: number; needs: number }[] = []
  ALL.forEach((group, g) => {
    const hard = on.map((weekday, i) => ({ weekday, sets: table[g][i] })).filter((d) => d.sets >= 2).sort((a, b) => a.weekday - b.weekday)
    if (hard.length < 2) return
    hard.forEach((d, i) => {
      const has = (hard[(i + 1) % hard.length].weekday - d.weekday + 7) % 7 || 7
      const needs = restDays(d.sets, reserve, speed)
      if (has < needs) found.push({ group, has, needs })
    })
  })
  return found
}

function* orders(n: number, taken: number[] = []): Generator<number[]> {
  if (taken.length === n) return void (yield taken)
  for (let i = 0; i < n; i++) if (!taken.includes(i)) yield* orders(n, [...taken, i])
}
function* subsets(from: number[], n: number): Generator<number[]> {
  if (n === 0) return void (yield [])
  for (let i = 0; i <= from.length - n; i++) for (const rest of subsets(from.slice(i + 1), n - 1)) yield [from[i], ...rest]
}

/**
 * Puts the workouts on days of the week (0 is Sunday) so that every muscle gets its rest. The first one is today, or the
 * next of the days that suit the person. `free` allows another order of the workouts.
 */
export function layout(days: Days, find: Find, reserve: number, speed: Pace, start: number, chosen: number[] | null, free: boolean): { order: number[]; weekdays: number[] } {
  const n = days.length
  const table = loads(days, find)
  const need = table.map((row) => row.map((sets) => restDays(sets, reserve, speed)))
  const ahead = (w: number) => (w - start + 7) % 7
  const sets = chosen && chosen.length === n ? [chosen.map(ahead).sort((a, b) => a - b)] : [...subsets([1, 2, 3, 4, 5, 6], n - 1)].map((s) => [0, ...s])
  let best = { cost: Infinity, order: [] as number[], weekdays: [] as number[] }
  for (const on of sets) {
    // Even gaps, and no long runs of workouts.
    const gaps = on.map((d, i) => (on[(i + 1) % n] - d + 7) % 7 || 7)
    const even = gaps.reduce((sum, g) => sum + (g - 7 / n) ** 2, 0) * 0.05
    for (const order of free ? orders(n) : [[...days.keys()]]) {
      let cost = even
      for (let g = 0; g < ALL.length && cost < best.cost; g++) {
        let first = -1
        let last = -1
        const weight = GROUPS[ALL[g]].small ? 0.4 : 1
        const step = (from: number, to: number, gap: number) => {
          const lack = need[g][order[from]] - gap
          if (lack > 0) cost += weight * lack * lack * (table[g][order[to]] >= 4 ? 1 : 0.5)
        }
        for (let i = 0; i < n; i++) {
          if (table[g][order[i]] < 2) continue
          if (last >= 0) step(last, i, on[i] - on[last])
          else first = i
          last = i
        }
        if (last > first) step(last, first, on[first] + 7 - on[last])
      }
      if (cost < best.cost - 1e-9) best = { cost, order, weekdays: on.map((d) => (d + start) % 7) }
    }
  }
  return { order: best.order, weekdays: best.weekdays }
}

const onOrAfter = (day: string, weekday: number) => {
  while (new Date(`${day}T12:00:00`).getDay() !== weekday) day = plus(day, 1)
  return day
}

/** Whether a workout trained about the same muscles as a day of a plan. */
function alike(a: Days[number], b: Days[number], find: Find) {
  const [x, y] = [a, b].map((d) => ALL.map((group) => weekly([d], group, 'maxSets', find)))
  const times = (p: number[], q: number[]) => p.reduce((sum, v, i) => sum + v * q[i], 0)
  return times(x, y) >= 0.75 * Math.sqrt(times(x, x) * times(y, y)) && times(x, y) > 0
}

/**
 * A new plan in the middle of a week goes on where the old one stopped: days that were trained in the six days before
 * it was made are not asked for again. `slots` says what may happen to the days of the week: "free" moves all of them, "chosen"
 * only changes which workout falls on which, "fixed" leaves them alone.
 */
export function carryOn(program: Program, every: Session[], find: Find, slots: 'free' | 'chosen' | 'fixed'): Pick<Program, 'from' | 'weekdays'> | null {
  const made = local(program.createdAt)
  const before = every.filter((s) => s.finished && s.programId !== program.id && between(local(s.date), made) >= 0 && between(local(s.date), made) <= 6).sort((a, b) => a.date.localeCompare(b.date))
  let day = 0
  let date = ''
  for (const s of before) {
    if (day === program.days.length || !alike({ name: '', exercises: s.exercises }, program.days[day], find)) continue
    day++
    date = local(s.date)
  }
  const n = program.days.length
  // A whole round is done: the next one begins with the first day anyway.
  if (!day || day === n) return null
  const weekday = new Date(`${date}T12:00:00`).getDay()
  let weekdays = program.weekdays
  if (weekdays && slots === 'free') {
    const turn = weekday - weekdays[day - 1] + 7
    weekdays = weekdays.map((w) => (w + turn) % 7)
  } else if (weekdays && slots === 'chosen') {
    const coming = [...weekdays].sort((a, b) => ((a - weekday + 6) % 7) - ((b - weekday + 6) % 7))
    weekdays = weekdays.map((_, i) => coming[(i - day + n) % n])
  }
  return { from: { day, date }, weekdays }
}

/**
 * The day for the next workout: the planned one, later when its muscles are still tired. A workout that was done late
 * keeps its place in the plan, so the ones after it follow soon instead of waiting for their day in the next week.
 */
export function nextDay(program: Program, sessions: Session[], dayIndex: number, find: Find, ready: Map<Group, string>, today: string) {
  const done = sessions.filter((s) => s.finished).map((s) => ({ day: local(s.date), weekday: program.weekdays?.[s.dayIndex] })).sort((a, b) => a.day.localeCompare(b.day))
  const weekday = program.weekdays?.[dayIndex]
  const real = (w: number | undefined): w is number => w !== undefined && w >= 0 && w <= 6
  let planned = today
  if (real(weekday)) {
    /** The day that the plan had for the last workout. */
    let due = startOf(program) ? program.from!.date : ''
    for (const d of done) {
      if (!real(d.weekday)) continue
      const made = local(program.createdAt)
      let on = onOrAfter(due ? plus(due, 1) : made < d.day ? made : d.day, d.weekday)
      while (plus(on, 7) <= d.day) on = plus(on, 7)
      // Far too early for its day: an extra workout, which moves nothing.
      if (between(d.day, on) < 4) due = on
      else due ||= d.day
    }
    const last = done.at(-1)?.day
    let day = onOrAfter(due ? plus(due, 1) : local(program.createdAt), weekday)
    if (last && day <= last) {
      // Catching up, but never three days in a row.
      const row = done.some((d) => d.day === plus(last, -1))
      day = plus(last, row ? 2 : 1)
    }
    if (day > today) planned = day
  }
  const waiting = [...ready].filter(([group]) => weekly([program.days[dayIndex]], group, 'maxSets', find) >= 2)
  const until = waiting.reduce((late, [, day]) => (day > late ? day : late), planned)
  return { day: until, waiting: waiting.filter(([, day]) => day > planned).map(([group]) => group) }
}

/** The days of the coming workouts up to `end`, when each one is done on its day. */
export function agenda(program: Program, sessions: Session[], every: Session[], find: Find, reserve: number, speed: Pace, today: string, end: string) {
  const days = new Map<string, number>()
  const more: Session[] = []
  for (let from = today; from <= end; ) {
    const next = nextWorkout(program, [...sessions, ...more])
    if (!next) break
    const { day } = nextDay(program, [...sessions, ...more], next.dayIndex, find, tired([...every, ...more], find, reserve, speed, from), from)
    if (day > end) break
    days.set(day, next.dayIndex)
    more.push({
      programId: program.id!, ...next, date: `${day}T12:00:00`, finished: true,
      exercises: program.days[next.dayIndex].exercises.map((e) => ({ ...e, targetWeight: null, targetReps: e.repMin, note: '', previous: [], sets: Array.from({ length: setsForWeek(e, next.week, program.weeks) }, () => ({ weight: null, reps: null, rir: null, done: true })) })),
    })
    from = plus(day, 1)
  }
  return days
}

/** A workout belongs to the day it was really done, not to the day it was opened. */
export function dateOf(s: Session, now: Date) {
  const begun = s.exercises.some((e) => e.sets.some((x) => x.done))
  const old = begun ? now.getTime() - Date.parse(s.date) > 6 * 3_600_000 : local(s.date) !== local(now)
  return old ? now.toISOString() : s.date
}

export interface Check {
  /** 0 is fine, 2 is bad. */
  sleep: number
  sore: number
  energy: number
}
export const verdict = (c: Check): 'go' | 'less' | 'rest' => (c.sore === 2 || (c.sleep === 2 && c.energy === 2) ? 'rest' : c.sleep + c.sore + c.energy >= 2 ? 'less' : 'go')
