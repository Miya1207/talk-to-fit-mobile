import type { ExerciseLog, Session, SetLog } from './db'
import { SLOTS } from './generate'
import { POWER } from './volume'

/** What to lift next, and how: fixed rules on the person's own log. */
export type Move = 'first' | 'up' | 'same' | 'down'
export type Past = { date: string; sets: SetLog[] }

/** The smallest change that most gyms allow. */
export const step = (weight: number) => (weight < 20 ? 1 : 2.5)
/** About `part` of a weight, at least one step less, never nothing. */
export const lighter = (weight: number, part = 0.9) => {
  const by = step(weight)
  return Math.max(Math.min(by, weight), Math.min(weight - by, Math.floor((weight * part) / by) * by))
}

const heavy = (sets: SetLog[]) => Math.max(0, ...sets.map((s) => s.weight ?? 0))
const atTop = (sets: SetLog[]) => sets.filter((s) => (s.weight ?? 0) === heavy(sets) && s.reps !== null).map((s) => s.reps!)
/** Every set of the heaviest weight stayed under the range. */
const under = (p: Past, repMin: number) => atTop(p.sets).some((r) => r < repMin)

/** Too heavy twice in a row, with a weight that did not go down. */
export const tooHeavy = (past: Past[], repMin: number) => past.length > 1 && under(past[0], repMin) && under(past[1], repMin) && heavy(past[0].sets) >= heavy(past[1].sets)

/** Three workouts with the same weight and no more repetitions. */
export function stuck(past: Past[]) {
  if (past.length < 3) return false
  const total = (p: Past) => atTop(p.sets).reduce((a, b) => a + b, 0) / Math.max(1, atTop(p.sets).length)
  const [a, b, c] = past
  return heavy(a.sets) > 0 && heavy(a.sets) === heavy(b.sets) && heavy(b.sets) === heavy(c.sets) && total(a) <= total(b) && total(b) <= total(c)
}

/** The weight for the rest of the sets, after one that went much better or worse than planned. */
export function adjust(set: SetLog, e: Pick<ExerciseLog, 'repMin' | 'repMax' | 'unit'>) {
  if (e.unit || !set.weight || set.reps === null || set.drop) return set.weight
  if (set.reps >= e.repMax + 3) return set.weight + step(set.weight)
  if (set.reps <= e.repMin - 2) return lighter(set.weight)
  return set.weight
}

/** Muscles that rest while the other one works. The best partners come first. */
const PAIRS = [['biceps', 'triceps'], ['quad', 'ham'], ['fly', 'rear'], ['fly', 'straight'], ['calf', 'core'], ['side', 'core'], ['biceps', 'core'], ['triceps', 'core'], ['side', 'calf'], ['side', 'triceps'], ['side', 'biceps']]
/** Exercises where going close to the limit is safe enough for a drop. */
export const canDrop = (e: ExerciseLog) => !SLOTS[e.slot]?.big && !POWER.has(e.slot) && !['core', 'twist', 'cuff', 'scap', 'groin', 'nordic', 'throw', 'hop'].includes(e.slot) && !e.unit && (e.targetWeight ?? 0) >= 4
export const hasDrop = (e: ExerciseLog) => e.sets.some((s) => s.drop)
export const addDrop = (e: ExerciseLog) => void e.sets.push({ weight: e.targetWeight ? lighter(e.targetWeight, 0.8) : null, reps: null, rir: null, done: false, drop: true })
export const plainSets = (e: ExerciseLog) => e.sets.filter((s) => !s.drop)

/** Two exercises that take turns stand next to each other. */
export function pair(list: ExerciseLog[], a: number, b: number) {
  const id = Math.max(0, ...list.map((e) => e.pair ?? 0)) + 1
  const [first, second] = [list[Math.min(a, b)], list[Math.max(a, b)]]
  first.pair = second.pair = id
  list.splice(list.indexOf(second), 1)
  list.splice(list.indexOf(first) + 1, 0, second)
}
export const partner = (list: ExerciseLog[], e: ExerciseLog) => (e.pair ? list.find((x) => x !== e && x.pair === e.pair) : undefined)

/** One pair and one drop at most, and only with exercises that the person knows. */
export function arrange(list: ExerciseLog[], past: (id: string) => Past[]) {
  const drop = list.find((e) => canDrop(e) && e.move === 'same' && stuck(past(e.id)))
  if (drop) addDrop(drop)
  const known = (slot: string) => list.findIndex((e) => e.slot === slot && !hasDrop(e) && e.sets.length > 1 && past(e.id).length >= 2)
  for (const [x, y] of PAIRS) {
    const [a, b] = [known(x), known(y)]
    if (a < 0 || b < 0) continue
    pair(list, a, b)
    break
  }
  return list
}
/** Back to plain sets, for example after a bad night. */
export function simple(s: Session) {
  for (const e of s.exercises) {
    e.sets = plainSets(e)
    delete e.pair
  }
}

/** Repetitions that a set is planned with. */
export const goalOf = (e: Pick<ExerciseLog, 'targetReps'>, set: SetLog) => (set.drop ? Math.max(3, Math.ceil(e.targetReps * 0.6)) : e.targetReps)

const count = (e: ExerciseLog) => e.sets.filter((x) => x.done).length
/** The exercise that comes next: pairs take turns. */
export function upNext(s: Session) {
  const e = s.exercises.find((x) => count(x) < x.sets.length)
  const other = e && partner(s.exercises, e)
  return other && count(other) < other.sets.length && count(other) < count(e) ? other : e
}
/** Seconds of rest after a set of `e`. None inside a pair, and none before a drop. */
export function breakAfter(s: Session, e: ExerciseLog) {
  const next = upNext(s)
  if (!next) return 0
  if (next === e && e.sets.find((x) => !x.done)?.drop && count(e) > 0) return 0
  const other = partner(s.exercises, e)
  if (next === other && count(next) < count(e)) return 0
  return Math.max(e.rest, other?.rest ?? 0)
}
