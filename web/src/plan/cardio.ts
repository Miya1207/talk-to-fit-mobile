import type { Site } from '../body/pain'
import type { Program } from './db'

/** Endurance beside the strength training: how often, what, and on which days. */
export type CardioKind = 'walk' | 'run' | 'bike' | 'elliptical' | 'row' | 'stairs' | 'swim' | 'rope'
/** `id` is the exercise in the library. `hard` ones load knees and feet. */
export const CARDIO: Record<CardioKind, { label: string; id: string; hard?: boolean }> = {
  walk: { label: '快走、爬坡走', id: 'incline-treadmill-walk' },
  run: { label: '慢跑', id: 'long-run', hard: true },
  bike: { label: '骑车', id: 'steady-state-ride' },
  elliptical: { label: '椭圆机', id: 'elliptical' },
  row: { label: '划船机', id: 'steady-state-rowing-machine' },
  stairs: { label: '爬楼机', id: 'stair-climber', hard: true },
  swim: { label: '游泳', id: 'freestyle-swim' },
  rope: { label: '跳绳', id: 'jump-rope', hard: true },
}
export type CardioWish = { times: number; kind: CardioKind }
export interface Cardio extends CardioWish {
  /** Minutes each time, in the first and the last week. */
  from: number
  to: number
  /** Days of the week, 0 is Sunday. */
  days: number[]
}
export const TIMES = [0, 2, 3, 5]
/** What health guidelines ask of adults in a week, at a pace where talking is still possible. */
export const ENOUGH_MINUTES = 150
const TOP: Record<number, number> = { 2: 45, 3: 50, 5: 30 }

/** Kinds that suit the body right now. */
export const kindsFor = (calm: boolean, sore: Site[]) => (Object.keys(CARDIO) as CardioKind[]).filter((k) => !CARDIO[k].hard || !(calm || sore.some((s) => ['knee', 'ankle', 'hip'].includes(s))))

/** The day of the week that is farthest from the ones that are taken. */
export function freeDay(taken: number[]) {
  const far = (d: number) => Math.min(7, ...taken.map((o) => Math.min((d - o + 7) % 7, (o - d + 7) % 7)))
  return [1, 2, 3, 4, 5, 6, 0].reduce((best, d) => (far(d) > far(best) ? d : best))
}

/** Rest days first, but one day stays free. Then the days with strength training, after the weights. */
export function cardioDays(lifting: number[], times: number) {
  const week = [1, 2, 3, 4, 5, 6, 0]
  const free = week.filter((d) => !lifting.includes(d))
  const gap = (a: number, b: number) => Math.min((a - b + 7) % 7, (b - a + 7) % 7)
  const spread = (from: number[], n: number, taken: number[]) => {
    const out = [...taken]
    const left = [...from]
    while (n-- > 0 && left.length) {
      const next = left.reduce((best, d) => {
        const far = (x: number) => Math.min(7, ...out.map((o) => gap(x, o)))
        return far(d) > far(best) ? d : best
      })
      out.push(next)
      left.splice(left.indexOf(next), 1)
    }
    return out
  }
  const some = spread(free, Math.min(times, Math.max(0, free.length - 1)), [])
  return spread(lifting, times - some.length, some).sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7))
}

export function cardioFor(wish: CardioWish, lifting: number[], active: 'none' | 'some' | 'much'): Cardio | undefined {
  if (!TOP[wish.times]) return undefined
  const to = TOP[wish.times]
  return { ...wish, from: Math.min(to, active === 'none' ? 15 : active === 'some' ? 20 : 30), to, days: cardioDays(lifting, wish.times) }
}

/** Minutes each time in a week of the plan, in steps of five. */
export const cardioMinutes = (c: Cardio, week: number, weeks: number) => Math.round((c.from + ((c.to - c.from) * (Math.min(week, weeks) - 1)) / Math.max(1, weeks - 1)) / 5) * 5

/** Only what is sound comes in from outside. */
export const soundCardio = (c: Program['cardio']) => !c || (c.kind in CARDIO && [c.times, c.from, c.to].every(Number.isFinite) && Array.isArray(c.days) && c.days.every((d) => d >= 0 && d <= 6))
