import type { Exercise, Program } from './db'
import { GENTLE, hardOn, type Site } from '../body/pain'
import { isSport, SPORT, type Sport } from './sports'
import { layout, type Pace } from './recovery'
import { canDo, type Thing } from '../gear'
import { isBodyweight } from './volume'
import { credit, ENOUGH, fill, GROUPS, often, POWER, weekly, type Group, type Worked } from './volume'

export type Goal = 'muscle' | 'strength' | 'fat' | Sport
export { isSport, SPORT, SPORTS, SURE } from './sports'
export type Gear = 'gym' | 'dumbbell' | 'body'
export type Level = 'new' | 'some' | 'much'
export interface Wish {
  goal: Goal
  gear: Gear
  /** The things at hand, when the person picked them one by one. Then `gear` does not matter. */
  have?: Thing[]
  level: Level
  days: number
  style: Style
  /** With the style `custom`: the parts of each day. */
  parts: Part[][]
  /** Minutes for a workout. */
  time: 45 | 60 | 90
  sleep: 'good' | 'poor'
  /** Adds an exercise on another day for every large muscle that would only be trained once a week. */
  twice: boolean
  /** Days of the week that suit the person, 0 is Sunday. Only used when there are as many as workouts. */
  weekdays: number[]
  /** Places that hurt: exercises that load them are left out. */
  avoid?: Site[]
  /** English names of exercises that hurt right now. */
  hurt?: string[]
  /** Parts to bring out for the looks, two at most. Set, even when empty, when that is the aim. */
  focus?: Focus[]
  /** English names of exercises that the person likes, for each slot. They come first. */
  liked?: Record<string, string[]>
  /** Times a week that the person plays the sport itself. */
  play?: 1 | 3 | 5
  /** From what the person told about themselves. */
  soft?: Site[]
  calm?: boolean
  light?: boolean
  careful?: boolean
  minRep?: number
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

export type Focus = 'shoulders' | 'waist' | 'glute' | 'back' | 'chest' | 'arms' | 'legs'
/** What gets more work, with the exercises to add in turn. `also` holds muscles that help the same look and keep their work. */
export const FOCUS: Record<Focus, { label: string; groups: [Group, string[]][]; also?: Group[] }> = {
  shoulders: { label: '肩练宽', groups: [['side', ['side']]], also: ['back'] },
  waist: { label: '马甲线', groups: [['core', ['twist', 'core']]] },
  glute: { label: '臀', groups: [['glute', ['glute', 'lunge']]] },
  back: { label: '背', groups: [['back', ['pulldown', 'row']]] },
  chest: { label: '胸', groups: [['chest', ['upperchest', 'fly']]] },
  arms: { label: '手臂', groups: [['biceps', ['biceps']], ['triceps', ['triceps']]] },
  legs: { label: '大腿', groups: [['quad', ['quad']]], also: ['ham'] },
}
export const shaping = (wish: Pick<Wish, 'goal' | 'focus'>) => Boolean(wish.focus?.length) && wish.goal === 'muscle'

/** Adds exercises for the parts to bring out: near the start of the day, and on two or three days of the week. */
function focused(plan: string[][], wish: Wish): string[][] {
  if (!shaping(wish)) return plan
  const days = plan.map(([name, slots]) => [name, slots.split(' ')] as [string, string[]])
  for (const [group, add] of wish.focus!.flatMap((f) => FOCUS[f].groups)) {
    const count = (slots: string[]) => slots.filter((s) => add.includes(s)).length
    const n = days.length
    // Up to three days a week there is a day of rest between them anyway.
    const hold = n <= 3 ? [...days.keys()] : [...days.keys()].filter((i) => count(days[i][1]) > 0)
    for (let i = 0; hold.length < 2 && i < n; i++) if (hold.every((d) => Math.min((d - i + n) % n, (i - d + n) % n) > 1)) hold.push(i)
    let turn = 0
    const put = (i: number) => {
      const slot = add[turn++ % add.length]
      const slots = days[i][1]
      // After the first big lift. The core stays at the end, it holds the body during the others.
      slots.splice(group === 'core' ? slots.length : 1, 0, slot)
    }
    for (const i of hold) if (!count(days[i][1])) put(i)
    const want = Math.ceil(aim(wish, group, 1) / MOST[wish.level].exercise[1])
    for (let total = hold.reduce((s, i) => s + count(days[i][1]), 0); total < want; total++) put(hold.reduce((a, b) => (count(days[b][1]) < count(days[a][1]) ? b : a)))
  }
  return days.map(([name, slots]) => [name, slots.join(' ')])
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
  jump: { label: '起跳', big: true, gym: ['Box Jump', 'Vertical Jump', 'Jump Squats', 'Tuck Jump'], dumbbell: ['Vertical Jump', 'Jump Squats', 'Tuck Jump'], body: ['Vertical Jump', 'Jump Squats', 'Tuck Jump'] },
  hop: { label: '脚踝弹性', gym: ['Pogo Hops', 'Single Leg Hop'], dumbbell: ['Pogo Hops', 'Single Leg Hop'], body: ['Pogo Hops', 'Single Leg Hop'] },
  bound: { label: '向前、向侧跳', big: true, gym: ['Broad Jump', 'Skater Bound', 'Bounds', 'Single Leg Bound'], dumbbell: ['Broad Jump', 'Skater Bound', 'Bounds'], body: ['Broad Jump', 'Skater Bound', 'Bounds'] },
  clean: { label: '快速提拉', big: true, gym: ['Hang Power Clean', 'Power Clean - no overhead press'], dumbbell: ['Dumbbell Push Press', 'Single Arm Dumbbell Snatch'], body: ['Jump Squats', 'Broad Jump'] },
  throw: { label: '抛掷', gym: ['Medicine Ball Throw'], dumbbell: ['Dumbbell Push Press'], body: ['Push Up'] },
  groin: { label: '大腿内侧', gym: ['Copenhagen Plank', 'Machine Hip Adduction', 'Slider Adductor Slide'], dumbbell: ['Copenhagen Plank', 'Dumbbell Lateral Lunge'], body: ['Copenhagen Plank', 'Bodyweight Alternating Lateral Lunge'] },
  land: { label: '落地', big: true, gym: ['2-to-1 Landing', 'Snap Down Landing'], dumbbell: ['2-to-1 Landing', 'Snap Down Landing'], body: ['2-to-1 Landing', 'Snap Down Landing'] },
  nordic: { label: '大腿后侧慢放', gym: ['Eccentric Nordic Assisted', 'Nordic Hamstring Curl'], dumbbell: ['Eccentric Nordic Assisted', 'Nordic Hamstring Curl'], body: ['Eccentric Nordic Assisted', 'Nordic Hamstring Curl'] },
  cuff: { label: '肩外旋', gym: ['Cable External Rotation', 'Cable Rope Face Pulls'], dumbbell: ['Dumbbell Lying Single Arm Rear Lateral Raise', 'Dumbbell Rear Delt Fly'], body: ['Prone Y T Raises'] },
  scap: { label: '肩胛稳定', gym: ['Push-Up Plus', 'Prone Y T Raises'], dumbbell: ['Push-Up Plus', 'Prone Y T Raises'], body: ['Push-Up Plus', 'Prone Y T Raises'] },
  twist: { label: '转体、抗转体', gym: ['Cable Pallof Press', 'Cable Wood Chopper', 'Cable Standing Low To High Wood Chopper'], dumbbell: ['Dumbbell Russian Twist', 'Bird Dog'], body: ['Bodyweight Russian Twist', 'Bird Dog'] },
  grip: { label: '小臂', gym: ['Dumbbell Wrist Curl', 'Dumbbell Wrist Extension'], dumbbell: ['Dumbbell Wrist Curl', 'Dumbbell Wrist Extension'], body: ['Towel Isometric Curls'] },
  core: { label: '核心', gym: ['Kneeling Cable Crunch', 'Hanging Knee Raises', 'Cable Pallof Press', 'Dead Bug'], dumbbell: ['Dumbbell Russian Twist', 'Reverse Crunch', 'Dead Bug'], body: ['Reverse Crunch', 'Dead Bug', 'Bicycle Crunches', 'Hanging Knee Raises'] },
}

/** For people who pick their things one by one: more ways to train a slot, best first. */
const ALSO: Record<string, string[]> = {
  squat: ['Kettlebell Goblet Squat', 'Belt Squat', 'Band Squat', 'Suspension Squat'],
  hinge: ['Kettlebell Romanian Deadlift', 'Kettlebell Sumo Deadlift', 'Smith Machine Sumo Romanian Deadlift', 'Band Romanian Deadlift'],
  glute: ['Kettlebell Hip Thrust', 'Barbell Glute Bridge', 'Glute Kickback Machine', 'Band Pull Through', 'Suspension Hip Press', 'Band Glute Bridge'],
  lunge: ['Barbell Reverse Lunge', 'Smith Machine Bulgarian Split Squat', 'Kettlebell Walking Lunges', 'Suspension Lunge'],
  ham: ['Band Leg Curl', 'Suspension Hamstring Curl'],
  calf: ['Smith Machine Calf Raise', 'Kettlebell Calf Raise'],
  chest: ['Barbell Floor Press', 'Kettlebell Floor Press', 'Cable Chest Press', 'Suspension Chest Press'],
  upperchest: ['Smith Machine Incline Bench Press', 'Kettlebell Incline Bench Press', 'Cable Incline Bench Press'],
  shoulder: ['Smith Machine Seated Overhead Press', 'Two Arm Kettlebell Military Press', 'Cable Overhead Press', 'Band Overhead Press'],
  pulldown: ['Machine Pulldown', 'Band Kneeling Pulldown', 'Band Seated Pulldown'],
  row: ['Hammer Strength Iso-Lateral Row', 'Machine Neutral Row', 'Chest-Supported T-Bar Row', 'Kettlebell Row', 'Cable Single Arm Neutral Grip Row', 'Smith Machine Bent-Over Row', 'Band Row', 'Suspension Row', 'Backpack Row'],
  fly: ['Suspension Chest Fly'],
  straight: ['Band Pullover', 'Prone Y T Raises'],
  side: ['Band Lateral Raise'],
  rear: ['Band High Face Pull', 'Suspension Face Pull'],
  biceps: ['Barbell Curl', 'EZ Bar Preacher Curl', 'Machine Preacher Curl', 'Kettlebell Curl', 'Band Curl', 'Suspension Biceps Curl', 'Backpack Curls'],
  triceps: ['Barbell Skullcrusher', 'Machine Tricep Extension', 'Parallel Bar Dips', 'Band Tricep Kickbacks', 'Suspension Standing Triceps Extension'],
  clean: ['Kettlebell Swing'],
  cuff: ['Band External Rotation'],
  twist: ['Pallof Press', 'Band Wood Chopper'],
  core: ['Machine Crunch', 'Decline Crunch', 'Suspension Knee Tuck'],
}
/** Every name that a plan can use, to show only the things that matter. */
export const NAMES = [...new Set([...Object.values(SLOTS).flatMap((s) => [...s.gym, ...s.dumbbell, ...s.body]), ...Object.values(ALSO).flat(), ...Object.values(GENTLE).flat()])]

/** The id of an English name, as in the catalog. */
export const idOf = (name: string) => name.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** Whether the things at hand are enough for an exercise. */
export const hasFor = (name: string, wish: Pick<Wish, 'gear' | 'have'>) => (wish.have ? canDo(idOf(name), wish.have) : fits(name, wish.gear))

const FULL = [
  ['全身 A', 'squat chest row ham side core'],
  ['全身 B', 'hinge chest pulldown lunge shoulder triceps core'],
  ['全身 C', 'squat upperchest row ham side biceps calf core'],
]
const UPPER = ['上肢 A', 'chest row shoulder pulldown side biceps triceps']
const LOWER = ['下肢 A', 'squat hinge lunge ham calf core']
const PUSH = ['推（胸、肩、三头）', 'chest shoulder upperchest side triceps']
const PULL = ['拉（背、二头）', 'pulldown row rear straight biceps core']
const LEGS = ['腿、核心', 'squat hinge quad ham calf core']
const UPPER2 = ['上肢 B', 'upperchest pulldown fly row side triceps biceps']
const LOWER2 = ['下肢 B', 'hinge squat quad ham core']

const BY_PART: Record<number, Part[][]> = {
  2: [['chest', 'shoulder', 'triceps', 'core'], ['back', 'legs', 'biceps', 'core']],
  3: [['chest', 'triceps', 'core'], ['back', 'biceps'], ['legs', 'shoulder', 'core']],
  4: [['chest', 'triceps'], ['back', 'biceps', 'core'], ['legs'], ['shoulder', 'biceps', 'triceps', 'core']],
  5: [['chest', 'core'], ['back'], ['legs'], ['shoulder', 'core'], ['biceps', 'triceps', 'core']],
  6: [['chest', 'core'], ['back'], ['legs'], ['shoulder', 'core'], ['biceps', 'triceps'], ['glute', 'core']],
}

/** A day of chosen parts: the more parts, the fewer exercises for each. */
export function dayOf(parts: Part[]): string[] {
  const each = parts.length === 1 ? 6 : parts.length === 2 ? 4 : parts.length === 3 ? 3 : parts.length === 4 ? 2 : 1
  return [parts.map((p) => PARTS[p].label).join(' + '), parts.map((p) => PARTS[p].slots.split(' ').slice(0, each).join(' ')).join(' ')]
}

export const suggestedParts = (days: number) => structuredClone(BY_PART[days])

const MORE = {
  upper: [['上肢 A', 'chest row shoulder pulldown core'], ['上肢 B', 'pulldown upperchest row rear core']],
  legs: [['腿和核心', 'squat hinge lunge calf core'], ['腿和核心 B', 'hinge squat ham core']],
}
/** Beginners learn to land before they lift fast. */
const easy = (slots: string) => slots.replace('clean', 'jump').replace('hinge jump lunge', 'hinge lunge')
export const sportDays = (goal: Sport) => [2, 3, 4].filter((n) => n <= SPORT[goal].most)

export function split(wish: Wish): string[][] {
  if (isSport(wish.goal)) {
    // The sport comes first in the days and in the workouts. More days add what it leaves out, not more jumps.
    const { a, b, more, most } = SPORT[wish.goal]
    const [first, second] = [a, b].map(([name, slots]) => [name, wish.level === 'new' ? easy(slots) : slots])
    const [x, y] = MORE[more]
    return [[first, second], [first, x, second], [first, x, second, y]][Math.min(most, Math.max(2, wish.days)) - 2]
  }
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
const REPS: Record<Exclude<Goal, Sport>, { big: [number, number]; small: [number, number]; rest: [number, number] }> = {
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
export const aim = (wish: Pick<Wish, 'goal' | 'level' | 'focus'>, group: Group, when: 0 | 1) => {
  if (shaping(wish)) {
    // More for the parts to bring out, a little less for the rest, so that the time stays the same.
    const chosen = wish.focus!.map((f) => FOCUS[f])
    const more = chosen.some((f) => f.groups.some(([g]) => g === group)) ? (GROUPS[group].small ? 1.7 : 1.35) : group === 'core' || chosen.some((f) => f.also?.includes(group)) ? 1 : 0.8
    return Math.round(AIM.size[wish.level][when] * (GROUPS[group].small ? 0.6 : 1) * more)
  }
  // For a sport, the muscles that it needs get most of the work.
  const part = !isSport(wish.goal) || group === 'core' ? 1 : SPORT[wish.goal].focus.includes(group) ? (group === 'back' ? 1.6 : 1.25) : 0.6
  return Math.round(AIM[wish.goal === 'strength' || isSport(wish.goal) ? 'strength' : 'size'][wish.level][when] * (GROUPS[group].small ? 0.6 : 1) * part)
}

/** For people who start again, are young, or should be careful. */
const LIGHT: (typeof MOST)['new'] = { exercise: [2, 3], day: [14, 18] }

const WEEKS = 6
const HARD = /^barbell|^pull ups|^front squat|nordic h|copenhagen|archer|sissy|^trap bar|pistol/i

const FREE = /dumbbell|floor press/i
const GYM = /barbell|machine|cable|smith|press$|pulldown|leg curl \(|seated leg curl|lying leg curl|pec deck|landmine|belt squat|leg press|leg extension|ball/i
const fits = (name: string, gear: Gear) => gear === 'gym' || (gear === 'dumbbell' && FREE.test(name)) || !(FREE.test(name) || GYM.test(name))

/** The liked exercises of a slot that suit the gear and hurt nowhere. */
export function likedFor(slot: string, wish: Pick<Wish, 'gear' | 'have' | 'avoid' | 'hurt' | 'soft' | 'calm' | 'liked'>) {
  if (wish.calm && POWER.has(slot)) return []
  // What the names do not say, like kettlebells, the list of things does.
  const things: Thing[] | null = wish.have ?? (wish.gear === 'gym' ? null : wish.gear === 'dumbbell' ? ['dumbbell', 'bench', 'chair', 'pullup'] : ['pullup', 'chair'])
  return (wish.liked?.[slot] ?? []).filter((n) => (!things || canDo(idOf(n), things)) && !hardOn(n, [...(wish.avoid ?? []), ...(wish.soft ?? [])], wish.hurt))
}

export function choices(slot: string, wish: Pick<Wish, 'gear' | 'have' | 'level' | 'avoid' | 'hurt' | 'soft' | 'calm' | 'careful' | 'liked'>) {
  const liked = likedFor(slot, wish)
  return [...new Set([...liked, ...usualChoices(slot, wish)])]
}
function usualChoices(slot: string, wish: Pick<Wish, 'gear' | 'have' | 'level' | 'avoid' | 'hurt' | 'soft' | 'calm' | 'careful'>) {
  if (wish.calm && POWER.has(slot)) return []
  // Slow lowering of the whole body is too hard for a careful start.
  const own = slot === 'nordic' && wish.careful ? 'ham' : slot
  let names = SLOTS[own][wish.gear]
  if (wish.have) names = [...new Set([...SLOTS[own].gym, ...SLOTS[own].dumbbell, ...(ALSO[own] ?? []), ...SLOTS[own].body])].filter((n) => hasFor(n, wish))
  if (slot === 'jump' && wish.level === 'new') names = ['Snap Down Landing', ...names]
  if (wish.avoid?.length || wish.hurt?.length) {
    // The gentle ones first, since they were chosen for this.
    const gentle = (GENTLE[slot] ?? []).filter((n) => hasFor(n, wish))
    const calm = (n: string) => !hardOn(n, wish.avoid ?? [], wish.hurt)
    names = names.every(calm) ? names : [...new Set([...names.filter(calm), ...gentle.filter(calm)])]
  }
  // After an old injury, the exercises that load that place the least come first.
  if (wish.soft?.length) names = [...names.filter((n) => !hardOn(n, wish.soft!)), ...names.filter((n) => hardOn(n, wish.soft!))]
  if (wish.level !== 'new') return names
  // Beginners start with the exercises that are easier to learn.
  return [...names.filter((n) => !HARD.test(n)), ...names.filter((n) => HARD.test(n))]
}

/** Repetitions and breaks of an exercise. */
export function shape(slot: string, wish: Pick<Wish, 'goal' | 'gear' | 'level' | 'minRep'>): Pick<Exercise, 'repMin' | 'repMax' | 'rest'> {
  if (slot === 'hop') return { repMin: 8, repMax: 10, rest: 60 }
  if (POWER.has(slot)) return { repMin: 3, repMax: 5, rest: 120 }
  if (slot === 'nordic' && !wish.minRep) return { repMin: 3, repMax: 6, rest: 120 }
  const plan = isSport(wish.goal) ? { ...SPORT[wish.goal], rest: [150, 90] } : REPS[wish.goal]
  const big = Boolean(SLOTS[slot].big)
  let [repMin, repMax] = big ? plan.big : plan.small
  if (wish.gear === 'body') [repMin, repMax] = big ? [6, 15] : [10, 20]
  // Beginners learn the movement with a little less weight.
  else if (wish.level === 'new' && repMin < 5) [repMin, repMax] = [5, 8]
  if (wish.minRep && repMin < wish.minRep) [repMin, repMax] = [wish.minRep, Math.max(repMax, wish.minRep + 5)]
  return { repMin, repMax, rest: plan.rest[big ? 0 : 1] }
}

/** What to add when a large muscle or the core has only one day. */
const AGAIN: [Group, string, string][] = [['quad', 'squat', '大腿前侧'], ['ham', 'hinge', '大腿后侧'], ['glute', 'glute', '臀'], ['back', 'row', '背'], ['chest', 'chest', '胸'], ['core', 'core', '核心']]

export const GOALS: Record<Goal, string> = { muscle: '增肌', strength: '力量', fat: '减脂', ...(Object.fromEntries(Object.entries(SPORT).map(([k, s]) => [k, s.label])) as Record<Sport, string>) }

/** What a plan is called after. */
export const titleOf = (p: Pick<Wish, 'goal' | 'focus'>) => (p.focus && p.goal === 'muscle' ? '塑形' : GOALS[p.goal])

/** Exercises without a weight, by id. */
const byName = new Map(NAMES.map((n) => [idOf(n), isBodyweight(n)]))

type Look = (english: string) => (Worked & { name: string }) | undefined

function build(plan: string[][], wish: Wish, find: Look, picked: Map<string, Worked>) {
  const used: Record<string, number> = {}
  const all = (slot: string) => choices(slot, wish).flatMap((n) => find(n) ?? [])
  // With things of all kinds, light exercises get more repetitions than those with a weight.
  const reps = (slot: string, id: string) => shape(slot, wish.have ? { ...wish, gear: byName.get(id) ? 'body' : 'gym' } : wish)
  return plan.map(([name, slots]) => {
    const today = new Set<string>()
    const exercises: Exercise[] = []
    for (const slot of slots.split(' ')) {
      const some = all(slot)
      const start = used[slot] ?? 0
      // Liked ones take turns among themselves before anything else.
      const liked = likedFor(slot, wish).flatMap((n) => find(n) ?? [])
      const turn = (list: typeof some, i: number) => list[(start + i) % list.length]
      const pick = [...liked.map((_, i) => turn(liked, i)), ...some.map((_, i) => turn(some, i))].find((e) => !today.has(e.id))
      if (!pick) continue
      used[slot] = start + 1
      today.add(pick.id)
      picked.set(pick.id, pick)
      exercises.push({ id: pick.id, name: pick.name, slot, startSets: 2, maxSets: 2, ...reps(slot, pick.id) })
    }
    // When much had to be left out, something else fills the day.
    for (const slot of wish.avoid?.length || wish.calm || wish.have ? ['core', 'row', 'glute', 'chest', 'ham', 'quad', 'biceps', 'side'] : []) {
      if (exercises.length >= 4) break
      const pick = all(slot).find((e) => !today.has(e.id))
      if (!pick) continue
      today.add(pick.id)
      picked.set(pick.id, pick)
      exercises.push({ id: pick.id, name: pick.name, slot, startSets: 2, maxSets: 2, ...reps(slot, pick.id) })
    }
    return { name, exercises }
  })
}

/** Liked exercises whose slot the split does not have: a day that trains the same muscle takes them in, two a day at most. */
const NEAR: Record<string, string[]> = { glute: ['hinge', 'lunge', 'squat'], quad: ['squat', 'lunge'], ham: ['hinge'], lunge: ['squat', 'hinge'], calf: ['squat', 'hinge'], fly: ['chest', 'upperchest'], upperchest: ['chest'], straight: ['pulldown', 'row'], rear: ['row', 'shoulder', 'side'], side: ['shoulder', 'chest'], shoulder: ['chest', 'side'], biceps: ['row', 'pulldown'], triceps: ['chest', 'shoulder'], twist: ['core'], groin: ['squat', 'lunge'], grip: ['row', 'biceps'] }
function welcome(plan: string[][], wish: Wish): string[][] {
  if (!wish.liked || isSport(wish.goal)) return plan
  const days = plan.map(([name, slots]) => [name, slots.split(' ')] as [string, string[]])
  const more = days.map(() => 0)
  for (const slot of Object.keys(wish.liked)) {
    if (!NEAR[slot] || !likedFor(slot, wish).length || days.some(([, s]) => s.includes(slot))) continue
    const to = [...days.keys()].filter((i) => more[i] < 2 && days[i][1].some((s) => NEAR[slot].includes(s))).sort((a, b) => days[a][1].length - days[b][1].length)[0]
    if (to === undefined) continue
    const slots = days[to][1]
    more[to]++
    slots.splice(slots.findIndex((s) => NEAR[slot].includes(s)) + 1, 0, slot)
  }
  return days.map(([name, slots]) => [name, slots.join(' ')])
}

/** Gives every large muscle that has one day a second one, as far away as possible. */
function twice(plan: string[][], wish: Wish, find: Look, picked: Map<string, Worked>) {
  const extra: string[][] = plan.map(() => [])
  let days = build(plan, wish, find, picked)
  const byId = (id: string) => picked.get(id)
  const n = plan.length
  for (const [group, slot, label] of AGAIN) {
    // Nobody has to think of the core themselves.
    if (group === 'core' && often(days, group, byId) === 0) {
      const shortest = [...days.keys()].sort((a, b) => days[a].exercises.length - days[b].exercises.length)[0]
      plan = plan.map((d, i) => (i === shortest ? [d[0], `${d[1]} core`] : d))
      extra[shortest].push(label)
      days = build(plan, wish, find, picked)
    }
    if (often(days, group, byId) !== 1) continue
    const has = days.findIndex((d) => weekly([d], group, 'maxSets', byId) >= 2)
    const far = (i: number) => Math.min((i - has + n) % n, (has - i + n) % n)
    const to = [...days.keys()].filter((i) => i !== has).sort((a, b) => days[a].exercises.length - days[b].exercises.length + 2 * (far(b) - far(a)))[0]
    const slots = plan[to][1].split(' ')
    const core = slots.indexOf('core')
    slots.splice(core < 0 ? slots.length : core, 0, slot)
    extra[to].push(label)
    plan = plan.map((d, i) => (i === to ? [d[0], slots.join(' ')] : d))
    days = build(plan, wish, find, picked)
  }
  return days.map((d, i) => ({ ...d, name: extra[i].length ? `${d.name} · 补${extra[i].join('、')}` : d.name }))
}

/** `find` gives the catalog entry of an English name, `speed` how fast the person recovers, `start` is the day of the week of today. */
export function generate(wish: Wish, find: Look, speed: Pace = wish.sleep === 'poor' ? 'slow' : 'normal', start = new Date().getDay()): Program {
  const picked = new Map<string, Worked>()
  const byId = (id: string) => picked.get(id)
  const start0 = welcome(focused(split(wish), wish), wish)
  let days = wish.twice && !isSport(wish.goal) ? twice(start0, wish, find, picked) : build(start0, wish, find, picked)
  const most = wish.light ? LIGHT : MOST[wish.level]
  const long = (field: 'startSets' | 'maxSets') => (exercises: Exercise[]) => seconds(exercises, (e) => e[field]) / 60 >= wish.time - 2
  // With slow recovery the sets grow half as much.
  const last = (g: Group) => (isSport(wish.goal) && (wish.play ?? 1) >= 3 ? aim(wish, g, 0) : speed === 'slow' ? Math.round((aim(wish, g, 0) + aim(wish, g, 1)) / 2) : aim(wish, g, 1))
  for (const d of days) shorten(d.exercises, wish.time, byId)
  fill(days, 'startSets', (g) => aim(wish, g, 0), most.exercise[0], most.day[0], byId, long('startSets'))
  for (const e of days.flatMap((d) => d.exercises)) {
    // Who plays often already jumps a lot.
    if (POWER.has(e.slot)) e.startSets = wish.level === 'new' || (isSport(wish.goal) && (wish.play ?? 1) >= 3) ? 2 : 3
    e.maxSets = e.startSets
  }
  // Many exercises for one muscle can be too much even with two sets each.
  for (const d of days)
    for (const g of Object.keys(GROUPS) as Group[])
      while (weekly([d], g, 'maxSets', byId) > ENOUGH) {
        const most = d.exercises.filter((e) => e.maxSets > 1 && credit(byId(e.id), g) > 0).sort((a, b) => b.maxSets - a.maxSets)[0]
        if (!most) break
        most.startSets = --most.maxSets
      }
  fill(days, 'maxSets', last, isSport(wish.goal) ? Math.min(4, most.exercise[1]) : most.exercise[1], most.day[1], byId, long('maxSets'))
  const place = layout(days, byId, 1, speed, start, wish.weekdays.length === wish.days ? wish.weekdays : null, wish.style !== 'custom' || isSport(wish.goal))
  days = place.order.map((i) => days[i])
  return { goal: wish.goal, level: wish.level, sleep: wish.sleep, careful: wish.careful, ...(wish.focus && wish.goal === 'muscle' && { focus: wish.focus }), weekdays: place.weekdays, name: `${titleOf(wish)} · 每周 ${days.length} 天`, weeks: WEEKS, days, status: 'active', createdAt: new Date().toISOString() }
}

const seconds = (exercises: Exercise[], sets: (e: Exercise) => number) => exercises.reduce((sum, e) => sum + sets(e) * ((e.unit ? e.repMax : 40) * (e.side ? 2 : 1) + e.rest), 0)

/** Drops exercises from the end until two sets of each fit, but keeps one for every muscle that the day trains. */
function shorten(exercises: Exercise[], time: number, find: (id: string) => Worked | undefined) {
  for (let i = exercises.length - 1; i >= 0 && seconds(exercises, () => 2) / 60 > time; i--) {
    const others = exercises.filter((_, k) => k !== i)
    const groups = (Object.keys(GROUPS) as Group[]).filter((g) => credit(find(exercises[i].id), g) === 1)
    if (groups.every((g) => others.some((e) => credit(find(e.id), g) === 1))) exercises.splice(i, 1)
  }
}

/** Minutes for a workout: about 40 seconds of work per set, and the breaks. */
export const minutes = (exercises: Exercise[], sets: (e: Exercise) => number) =>
  Math.round(seconds(exercises, sets) / 60 / 5) * 5
