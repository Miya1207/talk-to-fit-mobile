// Adapted from https://github.com/Basartemiz/workout-tracker (MIT, © 2026 Basartemiz).
import { db, type Exercise, type ExerciseLog, type Program, type Session, type SetLog } from './db'
import { isBodyweight, POWER } from './volume'
import { arrange, lighter, step, tooHeavy, type Move, type Past } from './methods'
import { between, local } from './recovery'
import { setsForWeek, suggestNext, targetRir } from './progression'

/** "8–12 次", "每侧 30 秒". */
export function amount(e: Pick<Exercise, 'repMin' | 'repMax' | 'unit' | 'side'>) {
  if (e.unit && e.repMin >= 120 && e.repMin % 60 === 0 && e.repMax % 60 === 0) return e.repMin === e.repMax ? `${e.repMin / 60} 分钟` : `${e.repMin / 60}–${e.repMax / 60} 分钟`
  const n = e.repMin === e.repMax ? String(e.repMin) : `${e.repMin}–${e.repMax}`
  if (e.unit) return e.side ? `每侧 ${n} 秒` : `${n} 秒`
  return e.side ? `每侧 ${n} 次` : `${n} 次`
}

export { isBodyweight }

/**
 * Repetitions to leave in reserve. Growth gains a little from stopping closer to failure, strength does not,
 * and failure itself is not needed.
 */
export function spare(program: Pick<Program, 'goal' | 'level' | 'weeks' | 'careful'>, week: number) {
  if (program.careful) return 3
  if (program.goal && !['muscle', 'fat'].includes(program.goal)) return 3
  return Math.max(program.level === 'new' ? 2 : 1, targetRir(week, program.weeks))
}

/** What was done with an exercise, newest first. Drops do not count: they are lighter on purpose. */
export function pastOf(id: string, sessions: Session[], except?: number): Past[] {
  return sessions
    .filter((s) => s.id !== except)
    .sort((a, b) => b.date.localeCompare(a.date))
    .flatMap((s) => {
      const sets = s.exercises.find((e) => e.id === id)?.sets.filter((x) => x.done && !x.drop) ?? []
      return sets.length ? [{ date: s.date, sets }] : []
    })
}

/** After so many days off, the first workout is a little lighter. */
const LONG = 21

export function target(previous: SetLog[], repMin: number, repMax: number, bodyweight: boolean, past: Past[] = [], now = new Date()): { weight: number | null; reps: number; note: string; move?: Move } {
  const loaded = previous.some((s) => s.done && (s.weight ?? 0) > 0)
  if (bodyweight && !loaded) {
    const reps = previous.filter((s) => s.done && s.reps != null).map((s) => s.reps!)
    if (!reps.length) return { weight: null, reps: repMin, note: `第一次做：先试 ${repMin} 次，动作标准最重要` }
    const fewest = Math.min(...reps)
    if (fewest >= repMax) return { weight: null, reps: repMax, note: '次数已经做满，可以换更难的动作，或者加一点重量' }
    return { weight: null, reps: Math.max(repMin, fewest + 1), note: `上次最少 ${fewest} 次，这次每组多做 1 次` }
  }
  const next = suggestNext(previous, repMin, repMax)
  if (next.weight === null) return { ...next, move: 'first', note: `第一次做：填一个能标准做完 ${repMin} 次、还有余力的重量。之后每次的重量会自动安排` }
  const was = Math.max(...previous.map((s) => s.weight ?? 0))
  const days = past.length ? between(local(past[0].date), local(now)) : 0
  if (days >= LONG) return { weight: lighter(was), reps: repMin, move: 'down', note: `隔了 ${days} 天，先从 ${was} 公斤减到 ${lighter(was)} 公斤找回感觉` }
  if (next.reason === 'repeat' && tooHeavy(past, repMin)) return { weight: lighter(was), reps: repMin, move: 'down', note: `连续两次没到 ${repMin} 次，从 ${was} 公斤减到 ${lighter(was)} 公斤，做稳了再加` }
  if (next.reason === 'increase') {
    // Far more than planned: the weight was much too light.
    const easy = previous.filter((s) => s.weight === was).every((s) => (s.reps ?? 0) >= repMax + 4)
    const weight = easy ? next.weight + step(next.weight) : next.weight
    return { weight, reps: next.reps, move: 'up', note: `上次全部做满，这次加到 ${weight} 公斤` }
  }
  return { weight: next.weight, reps: next.reps, move: 'same', note: next.reason === 'addRep' ? `重量不变，这次争取每组 ${next.reps} 次` : `上次没到 ${repMin} 次，先用同样的重量做稳` }
}

/** For exercises that are held. */
function hold(previous: SetLog[], e: Exercise) {
  const done = previous.filter((s) => s.done && s.reps != null).map((s) => s.reps!)
  if (!done.length) return { weight: null, reps: e.repMin, note: `第一次做：先坚持 ${e.repMin} 秒，姿势标准最重要` }
  const last = Math.min(...done)
  return { weight: previous.find((s) => s.done && (s.weight ?? 0) > 0)?.weight ?? null, reps: Math.min(e.repMax, Math.max(e.repMin, last + 5)), note: `上次最少 ${last} 秒，姿势不变形再加时间` }
}

/** The numbers for the next time, from the log. */
export function prescribe(exercise: Exercise, english: string, past: Past[]) {
  const previous = past[0]?.sets ?? []
  if (exercise.unit) return { ...hold(previous, exercise), move: undefined }
  if (POWER.has(exercise.slot) && isBodyweight(english)) return { weight: null, reps: exercise.repMax, note: '每次都用全力，落地轻、站稳。跳得没刚才高了，就结束这个动作。', move: undefined }
  return target(previous, exercise.repMin, exercise.repMax, isBodyweight(english), past)
}

export async function logFor(exercise: Exercise, english: string, count: number, except?: number): Promise<ExerciseLog> {
  const past = pastOf(exercise.id, await db.sessions.toArray(), except)
  const next = prescribe(exercise, english, past)
  return {
    ...exercise,
    targetWeight: next.weight,
    targetReps: next.reps,
    note: next.note,
    ...(next.move && { move: next.move }),
    previous: past[0]?.sets ?? [],
    sets: Array.from({ length: count }, () => ({ weight: next.weight, reps: null, rir: null, done: false })),
  }
}

/** A new workout. `methods` allows pairs and drops, once a few workouts are in the log. */
export async function freshSession(program: Program, week: number, dayIndex: number, english: (id: string) => string, methods: boolean): Promise<Session> {
  const exercises = await Promise.all(program.days[dayIndex].exercises.map((e) => logFor(e, english(e.id), setsForWeek(e, week, program.weeks))))
  const every = await db.sessions.toArray()
  if (methods && every.filter((s) => s.finished).length >= KNOWN) arrange(exercises, (id) => pastOf(id, every))
  const session: Session = { programId: program.id!, week, dayIndex, date: new Date().toISOString(), finished: false, exercises }
  session.id = await db.sessions.add(session)
  return session
}
/** Workouts before the first pair or drop. */
export const KNOWN = 6

export async function findOrCreateSession(program: Program, week: number, dayIndex: number, english: (id: string) => string, methods = false) {
  const same = await db.sessions
    .where({ programId: program.id })
    .filter((s) => s.week === week && s.dayIndex === dayIndex)
    .toArray()
  // The same day can be done twice: go on with the open one, unless it was only opened on another day.
  const open = same.find((s) => !s.finished)
  if (open && (local(open.date) === local() || open.exercises.some((e) => e.sets.some((x) => x.done)))) return open
  if (open) await db.sessions.delete(open.id!)
  return freshSession(program, week, dayIndex, english, methods)
}

/** The day that the plan begins with. Not the first one when that was just trained with the plan before. */
export const startOf = (program: Pick<Program, 'from' | 'days'>) => {
  const day = program.from?.day ?? 0
  return Number.isInteger(day) && day > 0 && day < program.days.length ? day : 0
}

/** The workout after the furthest finished one, or null at the end. Skipped days stay skipped. */
export function nextWorkout(program: Program, sessions: Session[]) {
  const workouts = Array.from({ length: program.weeks * program.days.length }, (_, i) => ({
    week: Math.floor(i / program.days.length) + 1,
    dayIndex: i % program.days.length,
  }))
  let last = startOf(program) - 1
  workouts.forEach((w, i) => {
    if (sessions.some((s) => s.week === w.week && s.dayIndex === w.dayIndex && s.finished)) last = i
  })
  return workouts[last + 1] ?? null
}
