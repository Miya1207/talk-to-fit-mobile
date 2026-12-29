import type { Exercise, Program } from './db'

/** How hard an exercise works each muscle, from the catalog. */
export interface Worked {
  id: string
  muscles: { english: string; share: number }[]
}

export type Group = 'chest' | 'back' | 'quad' | 'ham' | 'glute' | 'side' | 'biceps' | 'triceps' | 'calf' | 'core'

export const GROUPS: Record<Group, { label: string; muscles: string[]; small?: boolean }> = {
  chest: { label: '胸', muscles: ['Chest'] },
  back: { label: '背', muscles: ['Lats', 'Upper Back'] },
  quad: { label: '大腿前侧', muscles: ['Quads'] },
  ham: { label: '大腿后侧', muscles: ['Hamstrings'] },
  glute: { label: '臀', muscles: ['Glutes'] },
  // Presses train the front and rows the rear, so the middle is the part that can fall short.
  side: { label: '肩（中束）', muscles: ['Side Delts'], small: true },
  biceps: { label: '肱二头肌', muscles: ['Biceps'], small: true },
  triceps: { label: '肱三头肌', muscles: ['Triceps'], small: true },
  calf: { label: '小腿', muscles: ['Calves'], small: true },
  core: { label: '核心', muscles: ['Core', 'Obliques'], small: true },
}

/**
 * A set counts fully for the muscles that do the work and half for the helpers, as in
 * Pelland et al. 2025. The limits on the share are our own reading of the catalog.
 */
export function credit(exercise: Worked | undefined, group: Group) {
  const share = Math.max(0, ...(exercise?.muscles ?? []).filter((m) => GROUPS[group].muscles.includes(m.english)).map((m) => m.share))
  return share >= 0.75 ? 1 : share >= 0.3 ? 0.5 : 0
}

/** Jumps, throws and lifts at full speed. They train power, and count half for the size of a muscle. */
export const POWER = new Set(['jump', 'hop', 'bound', 'clean', 'throw', 'land'])

type Find = (id: string) => Worked | undefined
type Days = { exercises: Exercise[] }[]
type Field = 'startSets' | 'maxSets'

export const weekly = (days: Days, group: Group, field: Field, find: Find) =>
  days.reduce((sum, d) => sum + d.exercises.reduce((s, e) => s + e[field] * credit(find(e.id), group) * (POWER.has(e.slot) ? 0.5 : 1), 0), 0)

/** Days a week with at least two sets for the muscle. */
export const often = (days: Days, group: Group, find: Find) => days.filter((d) => weekly([d], group, 'maxSets', find) >= 2).length

/** Beyond about this many sets of a muscle in one workout, studies no longer see a clear gain. */
export const ENOUGH = 11

/** Adds sets where a muscle is furthest from its goal, within the limits of an exercise and a workout. */
export function fill(days: Days, field: Field, goal: (group: Group) => number, perExercise: number, perDay: number, find: Find, long: (exercises: Exercise[]) => boolean = () => false) {
  const full = new Set<Group>()
  for (;;) {
    let worst: Group | undefined
    let need = 0
    for (const group of Object.keys(GROUPS) as Group[]) {
      if (full.has(group)) continue
      const lack = 1 - weekly(days, group, field, find) / goal(group)
      if (lack > need + 1e-9) [worst, need] = [group, lack]
    }
    if (!worst) return
    let best: { exercise: Exercise; sets: number; day: number } | undefined
    for (const d of days) {
      const day = d.exercises.reduce((s, e) => s + e[field], 0)
      if (day >= perDay || long(d.exercises)) continue
      for (const exercise of d.exercises) {
        if (POWER.has(exercise.slot)) continue
        const sets = exercise[field]
        if (sets >= perExercise || credit(find(exercise.id), worst) < 1) continue
        if ((Object.keys(GROUPS) as Group[]).some((g) => credit(find(exercise.id), g) > 0 && weekly([d], g, field, find) + credit(find(exercise.id), g) > ENOUGH)) continue
        if (!best || sets < best.sets || (sets === best.sets && day < best.day)) best = { exercise, sets, day }
      }
    }
    if (best) best.exercise[field]++
    else full.add(worst)
  }
}

export function coverage(program: Pick<Program, 'days'>, find: Find) {
  return (Object.keys(GROUPS) as Group[]).map((group) => ({
    group,
    label: GROUPS[group].label,
    small: Boolean(GROUPS[group].small),
    start: weekly(program.days, group, 'startSets', find),
    end: weekly(program.days, group, 'maxSets', find),
    days: often(program.days, group, find),
  }))
}

/** Exercises without a weight to write down. */
export const isBodyweight = (name: string) =>
  !/barbell|dumbbell|kettlebell|machine|cable|smith|lat pulldown|pulldown|ez bar|leg curl \(|seated leg curl|lying leg curl|pec deck|landmine|weighted|plate|bar pushdown|calf press|front squat|trap bar|floor press|arnold press|clean|snatch|jerk|belt squat|leg press|hip thrust machine/i.test(name)
