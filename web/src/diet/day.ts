import foods from './foods'
import type { Program, Session } from '../plan/db'
import { local } from '../plan/recovery'
import type { Targets } from './targets'

/** The training of a day. `week` holds the sets of every workout of the plan. */
export interface Load {
  kind: 'done' | 'plan' | 'rest'
  name: string
  sets: number
  week: number[]
}

/** `next` is what the plan page wrote down about the coming workout. */
export function loadOf(day: string, today: string, sessions: Session[], programs: Program[], next: string): Load | null {
  let plan: { day: string; name: string; sets: number; week: number[] } | null = null
  try {
    plan = JSON.parse(next || 'null')
  } catch {
    // Written by another version.
  }
  const there = sessions.filter((s) => local(s.date) === day)
  const sets = there.reduce((n, s) => n + s.exercises.reduce((m, e) => m + e.sets.filter((x) => x.done).length, 0), 0)
  const week = Array.isArray(plan?.week) && plan.week.every(Number.isFinite) ? plan.week : []
  const nameOf = (s: Session) => programs.find((p) => p.id === s.programId)?.days[s.dayIndex]?.name ?? '训练'
  if (sets > 0) {
    const open = there.some((s) => !s.finished)
    // In the middle of a workout, count the whole of it.
    return { kind: 'done', name: nameOf(there[0]), sets: open && day === today ? Math.max(sets, plan?.sets ?? 0) : sets, week }
  }
  if (!plan || !week.length) return null
  // A workout that is overdue is planned for today.
  return day === today && plan.day <= day ? { kind: 'plan', name: plan.name, sets: plan.sets, week } : { kind: 'rest', name: '', sets: 0, week }
}

/** Carbohydrates for a workout, in g per kg of body weight. Our own scale inside the 3 to 7 g that reviews discuss. */
export const extra = (sets: number) => Math.min(1, Math.max(0, sets) * 0.05)

/** Moves carbohydrates from rest days to training days. The week as a whole stays the same. */
export function forDay(t: Targets, load: Load | null): Targets & { shift: number } {
  if (!load) return { ...t, shift: 0 }
  const usual = load.week.reduce((sum, sets) => sum + extra(sets), 0) / 7
  let shift = Math.round(((extra(load.sets) - usual) * t.base) / 5) * 5
  // Rest days keep enough carbohydrates and energy.
  if (shift < 0) shift = Math.min(0, Math.max(shift, Math.ceil((Math.min(120, t.carbs) - t.carbs) / 5) * 5, Math.ceil((t.least - t.kcal) / 20) * 5))
  return { ...t, carbs: t.carbs + shift, kcal: t.kcal + shift * 4, shift }
}

type Food = (typeof foods)[number]
const pick = (names: string[]) => names.map((n) => foods.find((f) => f.zh === n)).filter((f): f is Food => f !== undefined)
/** Only things that every canteen or supermarket has. */
export const DAILY = {
  protein: ['鸡蛋（水煮）', '全脂牛奶', '鸡腿肉（去皮，烤熟）', '老豆腐', '虾（熟）', '鲈鱼（熟）', '鸡胸肉（去皮，烤熟）', '牛腱子（炖熟）', '无糖豆浆（SILK）'],
  carbs: ['米饭', '鸡蛋面（煮熟）', '红薯（去皮煮）', '玉米（煮）', '香蕉', '土豆（带皮煮，去皮吃）', '燕麦片（干）', '全麦面包'],
}
export const NAMES = { protein: 1, carbs: 2 } as const
export const daily = (key: keyof typeof DAILY) => pick(DAILY[key])
export const plain = (name: string) => name.replace(/（.*?）| ?\(.*?\)/g, '')

/** What one usual portion holds. */
export function portionOf(food: Food, key: keyof typeof DAILY) {
  const [label, grams] = food.portions[0] as [string, number]
  return { label: label.replace(/（.*?）|中等| ?\(.*?\)|medium /g, ''), grams, holds: Math.round((food.per100[NAMES[key]] * grams) / 100) }
}

/** One way to fill what is missing with everyday food; `turn` changes it from day to day. */
export function menu(protein: number, carbs: number, turn: number) {
  const list = new Map<Food, number>()
  const add = (from: Food[], left: () => number, key: 'protein' | 'carbs', near: number, most: number) => {
    for (let i = 0; i < most && left() > near; i++) {
      // The portion that comes closest without going far over.
      const food = from[i % from.length]
      if (portionOf(food, key).holds > left() + near) continue
      list.set(food, (list.get(food) ?? 0) + 1)
      protein -= (food.per100[1] * portionOf(food, key).grams) / 100
      carbs -= (food.per100[2] * portionOf(food, key).grams) / 100
    }
  }
  // An egg, milk and rice like most days have them, and one or two other things that change.
  const [egg, milk, ...rest] = daily('protein')
  const [rice, ...others] = daily('carbs')
  const meat = rest.slice(0, 6)
  const [first, second] = [meat[turn % 6], meat[(turn + 1) % 6]]
  const other = others[turn % 5]
  add([egg, milk, first, second, egg, first, second], () => protein, 'protein', 6, 28)
  add([rice, other, rice, rice], () => carbs, 'carbs', 12, 40)
  return [...list].map(([food, times]) => ({ food, times }))
}
