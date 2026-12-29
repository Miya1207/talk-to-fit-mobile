// Adapted from https://github.com/Basartemiz/workout-tracker (MIT, © 2026 Basartemiz).
import { db, type Exercise, type ExerciseLog, type Program, type Session, type SetLog } from './db'
import { POWER } from './volume'
import { setsForWeek, suggestNext, targetRir } from './progression'

/** "8–12 次", "每侧 30 秒". */
export function amount(e: Pick<Exercise, 'repMin' | 'repMax' | 'unit' | 'side'>) {
  if (e.unit && e.repMin >= 120 && e.repMin % 60 === 0 && e.repMax % 60 === 0) return e.repMin === e.repMax ? `${e.repMin / 60} 分钟` : `${e.repMin / 60}–${e.repMax / 60} 分钟`
  const n = e.repMin === e.repMax ? String(e.repMin) : `${e.repMin}–${e.repMax}`
  if (e.unit) return e.side ? `每侧 ${n} 秒` : `${n} 秒`
  return e.side ? `每侧 ${n} 次` : `${n} 次`
}

/** Exercises without a weight to write down. */
export const isBodyweight = (name: string) =>
  !/barbell|dumbbell|kettlebell|machine|cable|smith|lat pulldown|pulldown|ez bar|leg curl \(|seated leg curl|lying leg curl|pec deck|landmine|weighted|plate|bar pushdown|calf press|front squat|trap bar|floor press|arnold press|clean|snatch|jerk|belt squat|leg press|hip thrust machine/i.test(name)

/**
 * Repetitions to leave in reserve. Growth gains a little from stopping closer to failure, strength does not,
 * and failure itself is not needed.
 */
export function spare(program: Pick<Program, 'goal' | 'level' | 'weeks' | 'careful'>, week: number) {
  if (program.careful) return 3
  if (program.goal && !['muscle', 'fat'].includes(program.goal)) return 3
  return Math.max(program.level === 'new' ? 2 : 1, targetRir(week, program.weeks))
}

export async function lastSets(id: string, except?: number): Promise<SetLog[]> {
  const sessions = await db.sessions.orderBy('date').reverse().toArray()
  for (const session of sessions) {
    if (session.id === except) continue
    const done = session.exercises.find((e) => e.id === id)?.sets.filter((s) => s.done) ?? []
    if (done.length) return done
  }
  return []
}

export function target(previous: SetLog[], repMin: number, repMax: number, bodyweight: boolean) {
  const loaded = previous.some((s) => s.done && (s.weight ?? 0) > 0)
  if (bodyweight && !loaded) {
    const reps = previous.filter((s) => s.done && s.reps != null).map((s) => s.reps!)
    if (!reps.length) return { weight: null, reps: repMin, note: `第一次做：先试 ${repMin} 次，动作标准最重要` }
    const fewest = Math.min(...reps)
    if (fewest >= repMax) return { weight: null, reps: repMax, note: '次数已经做满，可以换更难的动作，或者加一点重量' }
    return { weight: null, reps: Math.max(repMin, fewest + 1), note: `上次最少 ${fewest} 次，这次每组多做 1 次` }
  }
  const next = suggestNext(previous, repMin, repMax)
  const note = {
    first: `第一次做：选一个能标准做完 ${repMin} 次、还有余力的重量`,
    increase: `上次全部做满，这次加到 ${next.weight} 公斤`,
    addRep: `重量不变，这次争取每组 ${next.reps} 次`,
    repeat: `上次没到 ${repMin} 次，先用同样的重量做稳`,
  }[next.reason]
  return { weight: next.weight, reps: next.reps, note }
}

/** For exercises that are held. */
function hold(previous: SetLog[], e: Exercise) {
  const done = previous.filter((s) => s.done && s.reps != null).map((s) => s.reps!)
  if (!done.length) return { weight: null, reps: e.repMin, note: `第一次做：先坚持 ${e.repMin} 秒，姿势标准最重要` }
  const last = Math.min(...done)
  return { weight: previous.find((s) => s.done && (s.weight ?? 0) > 0)?.weight ?? null, reps: Math.min(e.repMax, Math.max(e.repMin, last + 5)), note: `上次最少 ${last} 秒，姿势不变形再加时间` }
}

export async function logFor(exercise: Exercise, english: string, count: number, except?: number): Promise<ExerciseLog> {
  const previous = await lastSets(exercise.id, except)
  const jump = POWER.has(exercise.slot) && isBodyweight(english)
  const next = exercise.unit ? hold(previous, exercise) : jump ? { weight: null, reps: exercise.repMax, note: '每次都用全力，落地轻、站稳。跳得没刚才高了，就结束这个动作。' } : target(previous, exercise.repMin, exercise.repMax, isBodyweight(english))
  return {
    ...exercise,
    targetWeight: next.weight,
    targetReps: next.reps,
    note: next.note,
    previous,
    sets: Array.from({ length: count }, () => ({ weight: next.weight, reps: null, rir: null, done: false })),
  }
}

export async function findOrCreateSession(program: Program, week: number, dayIndex: number, english: (id: string) => string) {
  const same = await db.sessions
    .where({ programId: program.id })
    .filter((s) => s.week === week && s.dayIndex === dayIndex)
    .toArray()
  // The same day can be done twice: go on with the open one.
  const existing = same.find((s) => !s.finished) ?? same.at(-1)
  if (existing) return existing
  const exercises = await Promise.all(
    program.days[dayIndex].exercises.map((e) => logFor(e, english(e.id), setsForWeek(e, week, program.weeks))),
  )
  const session: Session = { programId: program.id!, week, dayIndex, date: new Date().toISOString(), finished: false, exercises }
  session.id = await db.sessions.add(session)
  return session
}

/** The workout after the furthest finished one, or null at the end. Skipped days stay skipped. */
export function nextWorkout(program: Program, sessions: Session[]) {
  const workouts = Array.from({ length: program.weeks * program.days.length }, (_, i) => ({
    week: Math.floor(i / program.days.length) + 1,
    dayIndex: i % program.days.length,
  }))
  let last = -1
  workouts.forEach((w, i) => {
    if (sessions.some((s) => s.week === w.week && s.dayIndex === w.dayIndex && s.finished)) last = i
  })
  return workouts[last + 1] ?? null
}
