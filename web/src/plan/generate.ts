import type { Exercise, Program } from './db'
import { fill, GROUPS, type Group, type Worked } from './volume'

export type Goal = 'muscle' | 'strength' | 'fat'
export type Gear = 'gym' | 'dumbbell' | 'body'
export type Level = 'new' | 'some' | 'much'
export interface Wish {
  goal: Goal
  gear: Gear
  level: Level
  days: number
  style: Style
  /** With the style `custom`: the parts of each day. */
  parts: Part[][]
}
export type Style = 'auto' | 'parts' | 'full' | 'half' | 'ppl' | 'custom'
export type Part = 'chest' | 'back' | 'shoulder' | 'legs' | 'glute' | 'biceps' | 'triceps' | 'core'

export const STYLES: Record<Style, string> = { auto: '按研究推荐', parts: '分部位练', full: '每次全身', half: '上下肢分开', ppl: '推 / 拉 / 腿', custom: '自己选部位' }

/** The most important exercise of a part comes first. */
export const PARTS: Record<Part, { label: string; slots: string }> = {
  chest: { label: '胸', slots: 'chest upperchest fly chest' },
  back: { label: '背', slots: 'pulldown row straight row' },
  shoulder: { label: '肩', slots: 'shoulder side rear side' },
  legs: { label: '腿', slots: 'squat hinge quad ham lunge calf' },
  glute: { label: '臀', slots: 'glute lunge hinge glute' },
  biceps: { label: '二头', slots: 'biceps biceps' },
  triceps: { label: '三头', slots: 'triceps triceps' },
  core: { label: '核心', slots: 'core core' },
}

/** Names from the catalog, best first. `big` lifts get fewer reps and longer breaks. */
export const SLOTS: Record<string, { label: string; big?: boolean } & Record<Gear, string[]>> = {
  squat: { label: '深蹲', big: true, gym: ['Barbell Squat', 'Machine Leg Press', 'Machine Hack Squat', 'Front Squat', 'Smith Machine Squat', 'Dumbbell Goblet Squat'], dumbbell: ['Dumbbell Goblet Squat', 'Dumbbell Front Squat', 'Dumbbell Squat'], body: ['Bodyweight Squat', 'Bodyweight Box Squat', 'Jump Squats'] },
  hinge: { label: '硬拉', big: true, gym: ['Barbell Romanian Deadlift', 'Barbell Deadlift', 'Trap Bar Deadlift', 'Dumbbell Stiff Leg Deadlift', 'Machine 45 Degree Back Extension'], dumbbell: ['Dumbbell Stiff Leg Deadlift', 'Dumbbell Deadlift', 'Kickstand Dumbbell Romanian Deadlift'], body: ['Single Legged Romanian Deadlifts', 'Single Leg Glute Bridge'] },
  glute: { label: '臀部', big: true, gym: ['Barbell Hip Thrust', 'Machine Hip Thrust', 'Cable Pull Through'], dumbbell: ['Dumbbell Single Leg Hip Thrust', 'Dumbbell Feet Elevated Glute Bridge'], body: ['Glute Bridge', 'Single-Leg Hip Thrust', 'Frog Pump'] },
  lunge: { label: '单腿', big: true, gym: ['Dumbbell Bulgarian Split Squat', 'Dumbbell Walking Lunges', 'Dumbbell Reverse Lunge', 'Barbell Split Squat'], dumbbell: ['Dumbbell Bulgarian Split Squat', 'Dumbbell Reverse Lunge', 'Dumbbell Walking Lunges'], body: ['Bulgarian Split Squat', 'Bodyweight Reverse Lunge', 'Walking Lunge', 'Bodyweight Step-Up'] },
  quad: { label: '大腿前侧', gym: ['Machine Leg Extension', 'Machine Plate Loaded Leg Extension'], dumbbell: ['Dumbbell Step-Up (Low)', 'Dumbbell Lateral Lunge'], body: ['Bodyweight Step-Up', 'Bodyweight Alternating Lateral Lunge', 'Sissy Squat'] },
  ham: { label: '大腿后侧', gym: ['Seated Leg Curl', 'Lying Leg Curl', 'Stability Ball Leg Curl'], dumbbell: ['Dumbbell Leg Curl', 'Single-Leg Dumbbell Romanian Deadlift'], body: ['Towel Slide Leg Curl', 'Eccentric Nordic Assisted', 'Nordic Hamstring Curl'] },
  calf: { label: '小腿', gym: ['Standing Calf Raise (Machine)', 'Machine Seated Calf Raise', 'Calf Press'], dumbbell: ['Dumbbell Single Leg Calf Raise'], body: ['Single-Leg Standing Calf Raise', 'Bent Knee Soleus Raise'] },
  chest: { label: '胸部推', big: true, gym: ['Barbell Bench Press', 'Dumbbell Bench Press', 'Machine Chest Press', 'Smith Machine Bench Press'], dumbbell: ['Dumbbell Bench Press', 'Floor Press', 'Neutral-Grip Dumbbell Bench Press'], body: ['Push Up', 'Decline Push Up', 'Wide Push-Up', 'Incline Push Up', 'Bodyweight Knee Push Ups'] },
  upperchest: { label: '上胸推', big: true, gym: ['Dumbbell Incline Bench Press', 'Barbell Incline Bench Press', 'Incline Machine Chest Press'], dumbbell: ['Dumbbell Incline Bench Press', 'Dumbbell Incline Chest Fly'], body: ['Decline Push Up', 'Parallel Bar Dips', 'Archer Push-Up'] },
  shoulder: { label: '肩部推', big: true, gym: ['Barbell Overhead Press', 'Dumbbell Seated Overhead Press', 'Selectorized Overhead Press Machine'], dumbbell: ['Dumbbell Seated Overhead Press', 'Standing Dumbbell Overhead Press', 'Arnold Press'], body: ['Pike Push-Up'] },
  pulldown: { label: '背部下拉', big: true, gym: ['Pull Ups', 'Lat Pulldown', 'Neutral-Grip Lat Pulldown', 'Machine Assisted Pull Up'], dumbbell: ['Dumbbell Pullover', 'Dumbbell Row Unilateral'], body: ['Pull Ups', 'Chin Ups', 'Band Assisted Pull-Up', 'Foot Assisted Pull-Up'] },
  row: { label: '背部划船', big: true, gym: ['Barbell Bent Over Row', 'Machine Seated Cable Row', 'Chest-Supported Dumbbell Row', 'Dumbbell Single Arm Row'], dumbbell: ['Dumbbell Single Arm Row', 'Dumbbell Row Bilateral', 'Chest-Supported Dumbbell Row'], body: ['Inverted Row', 'Towel Doorframe Row'] },
  fly: { label: '夹胸', gym: ['Cable Pec Fly', 'Machine Pec Fly', 'Dumbbell Chest Fly'], dumbbell: ['Dumbbell Chest Fly', 'Dumbbell Incline Chest Fly'], body: ['Wide Push-Up', 'Incline Push Up'] },
  straight: { label: '背阔肌', gym: ['Straight-Arm Lat Pulldown', 'Cable Rope Pullover', 'Machine Lat Pullover'], dumbbell: ['Dumbbell Pullover'], body: ['Scapular Pull-Up', 'Supermans'] },
  side: { label: '肩中束', gym: ['Dumbbell Lateral Raise', 'Cable Low Single Arm Lateral Raise', 'Machine Lateral Raise'], dumbbell: ['Dumbbell Lateral Raise', 'Dumbbell Seated Lateral Raises'], body: ['Side Plank Lateral Raise', 'Pike Push-Up'] },
  rear: { label: '肩后束', gym: ['Cable Rope Face Pulls', 'Reverse Pec Deck', 'Dumbbell Rear Delt Fly'], dumbbell: ['Dumbbell Rear Delt Fly', 'Dumbbell Seated Rear Delt Fly'], body: ['Prone Y T Raises', 'Supermans'] },
  biceps: { label: '肱二头肌', gym: ['Dumbbell Curl', 'Cable Bar Curl', 'EZ Bar Preacher Curl', 'Dumbbell Hammer Curl'], dumbbell: ['Dumbbell Curl', 'Dumbbell Hammer Curl', 'Dumbbell Incline Curl'], body: ['Chin Ups', 'Towel Isometric Curls'] },
  triceps: { label: '肱三头肌', gym: ['Cable Rope Pushdown', 'Cable Rope Overhead Tricep Extension', 'EZ Bar Skullcrusher'], dumbbell: ['Dumbbell Seated Overhead Tricep Extension', 'Dumbbell Skullcrusher', 'Dumbbell Tricep Kickback'], body: ['Diamond Push Ups', 'Bench Dips'] },
  core: { label: '核心', gym: ['Kneeling Cable Crunch', 'Hanging Knee Raises', 'Cable Pallof Press', 'Dead Bug'], dumbbell: ['Dumbbell Russian Twist', 'Reverse Crunch', 'Dead Bug'], body: ['Reverse Crunch', 'Dead Bug', 'Bicycle Crunches', 'Hanging Knee Raises'] },
}

const FULL = [
  ['全身 A', 'squat chest row ham side core'],
  ['全身 B', 'hinge chest pulldown lunge shoulder triceps'],
  ['全身 C', 'squat upperchest row ham side biceps calf'],
]
const UPPER = ['上肢 A', 'chest row shoulder pulldown side biceps triceps']
const LOWER = ['下肢 A', 'squat hinge lunge ham calf core']
const PUSH = ['推（胸、肩、三头）', 'chest shoulder upperchest side triceps']
const PULL = ['拉（背、二头）', 'pulldown row rear straight biceps']
const LEGS = ['腿', 'squat hinge quad ham calf core']
const UPPER2 = ['上肢 B', 'upperchest pulldown fly row side triceps biceps']
const LOWER2 = ['下肢 B', 'hinge squat quad ham core']

const BY_PART: Record<number, Part[][]> = {
  2: [['chest', 'shoulder', 'triceps'], ['back', 'legs', 'biceps']],
  3: [['chest', 'triceps'], ['back', 'biceps'], ['legs', 'shoulder']],
  4: [['chest', 'triceps'], ['back', 'biceps'], ['legs', 'core'], ['shoulder', 'biceps', 'triceps']],
  5: [['chest'], ['back'], ['legs'], ['shoulder'], ['biceps', 'triceps', 'core']],
  6: [['chest'], ['back'], ['legs'], ['shoulder'], ['biceps', 'triceps'], ['glute', 'core']],
}

/** A day of chosen parts: the more parts, the fewer exercises for each. */
export function dayOf(parts: Part[]): string[] {
  const each = parts.length === 1 ? 6 : parts.length === 2 ? 4 : parts.length === 3 ? 3 : parts.length === 4 ? 2 : 1
  return [parts.map((p) => PARTS[p].label).join(' + '), parts.map((p) => PARTS[p].slots.split(' ').slice(0, each).join(' ')).join(' ')]
}

export const suggestedParts = (days: number) => structuredClone(BY_PART[days])

export function split(wish: Wish): string[][] {
  if (wish.style === 'custom') return wish.parts.slice(0, wish.days).map(dayOf)
  if (wish.style === 'parts') return BY_PART[wish.days].map(dayOf)
  const half = [UPPER, LOWER, UPPER2, LOWER2]
  const ppl = [PUSH, PULL, LEGS]
  // Every large muscle at least twice a week, as the ACSM advises.
  const auto = wish.days <= 3 ? FULL : wish.days === 4 ? half : wish.days === 5 ? [UPPER, LOWER, ...ppl] : ppl
  const round = { auto, full: FULL, half, ppl }[wish.style]
  return Array.from({ length: wish.days }, (_, i) => round[i % round.length])
}

/**
 * Strength: heavy, about 80% of the maximum or more, with long breaks. Muscle: a wide range of loads works.
 * Losing fat: the same training as for muscle, to keep it. Sources: see the guide.
 */
const REPS: Record<Goal, { big: [number, number]; small: [number, number]; rest: [number, number] }> = {
  muscle: { big: [6, 10], small: [10, 15], rest: [120, 90] },
  strength: { big: [4, 6], small: [8, 12], rest: [180, 90] },
  fat: { big: [6, 10], small: [10, 15], rest: [120, 75] },
}
/** Weekly sets for each large muscle, in the first and in the last week. Small ones get 60%. */
const AIM: Record<'size' | 'strength', Record<Level, [number, number]>> = {
  size: { new: [6, 10], some: [10, 14], much: [12, 18] },
  strength: { new: [5, 8], some: [6, 10], much: [8, 12] },
}
/** The most sets of one exercise and of one workout, in the first and in the last week. */
const MOST: Record<Level, { exercise: [number, number]; day: [number, number] }> = {
  new: { exercise: [3, 4], day: [18, 22] },
  some: { exercise: [4, 5], day: [22, 26] },
  much: { exercise: [4, 5], day: [25, 30] },
}
export const aim = (wish: Pick<Wish, 'goal' | 'level'>, group: Group, when: 0 | 1) =>
  Math.round(AIM[wish.goal === 'strength' ? 'strength' : 'size'][wish.level][when] * (GROUPS[group].small ? 0.6 : 1))

const WEEKS = 6
const HARD = /^barbell|^pull ups|^front squat|nordic|archer|sissy|^trap bar|pistol/i

export function choices(slot: string, wish: Pick<Wish, 'gear' | 'level'>) {
  const names = SLOTS[slot][wish.gear]
  if (wish.level !== 'new') return names
  // Beginners start with the exercises that are easier to learn.
  return [...names.filter((n) => !HARD.test(n)), ...names.filter((n) => HARD.test(n))]
}

/** Repetitions and breaks of an exercise. */
export function shape(slot: string, wish: Pick<Wish, 'goal' | 'gear' | 'level'>): Pick<Exercise, 'repMin' | 'repMax' | 'rest'> {
  const plan = REPS[wish.goal]
  const big = Boolean(SLOTS[slot].big)
  let [repMin, repMax] = big ? plan.big : plan.small
  if (wish.gear === 'body') [repMin, repMax] = big ? [6, 15] : [10, 20]
  // Beginners learn the movement with a little less weight.
  else if (wish.level === 'new' && repMin < 5) [repMin, repMax] = [5, 8]
  return { repMin, repMax, rest: plan.rest[big ? 0 : 1] }
}

export const GOALS: Record<Goal, string> = { muscle: '增肌', strength: '力量', fat: '减脂' }

/** `find` gives the catalog entry of an English name. */
export function generate(wish: Wish, find: (english: string) => (Worked & { name: string }) | undefined): Program {
  const used: Record<string, number> = {}
  const picked = new Map<string, Worked>()
  const days = split(wish).map(([name, slots]) => {
    const today = new Set<string>()
    const exercises: Exercise[] = []
    for (const slot of slots.split(' ')) {
      const all = choices(slot, wish).map(find).filter((e) => e !== undefined)
      const start = used[slot] ?? 0
      const pick = all.map((_, i) => all[(start + i) % all.length]).find((e) => !today.has(e.id))
      if (!pick) continue
      used[slot] = start + 1
      today.add(pick.id)
      picked.set(pick.id, pick)
      exercises.push({ id: pick.id, name: pick.name, slot, startSets: 2, maxSets: 2, ...shape(slot, wish) })
    }
    return { name, exercises }
  })
  const byId = (id: string) => picked.get(id)
  const most = MOST[wish.level]
  fill(days, 'startSets', (g) => aim(wish, g, 0), most.exercise[0], most.day[0], byId)
  for (const e of days.flatMap((d) => d.exercises)) e.maxSets = e.startSets
  fill(days, 'maxSets', (g) => aim(wish, g, 1), most.exercise[1], most.day[1], byId)
  return { goal: wish.goal, level: wish.level, name: `${GOALS[wish.goal]} · 每周 ${wish.days} 天`, weeks: WEEKS, days, status: 'active', createdAt: new Date().toISOString() }
}

/** Minutes for a workout: about 40 seconds of work per set, and the breaks. */
export const minutes = (exercises: Exercise[], sets: (e: Exercise) => number) =>
  Math.round(exercises.reduce((sum, e) => sum + sets(e) * (40 + e.rest), 0) / 60 / 5) * 5
