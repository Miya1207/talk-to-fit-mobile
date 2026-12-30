import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { readScale, tall, vote, type Line } from '../src/diet/scale-read'
import { bodyFat, resting, targets, type Profile } from '../src/diet/targets'

/** Text found in made-up screenshots of scale apps, in the usual layouts. */
const screens: { name: string; kg: number; fat: number | null; looks: Line[][] }[] = JSON.parse(readFileSync(new URL('./scale.json', import.meta.url), 'utf8'))
const line = (text: string, x0: number, y0: number, high = 30): Line => ({ text, x0, y0, x1: x0 + text.length * high * 0.6, y1: y0 + high })

describe('screenshots of scale apps', () => {
  it.each(screens.map((s) => [s.name, s] as const))('finds weight and body fat: %s', (_, s) => {
    const got = vote(s.looks.map((l) => readScale(l, 70)))
    expect([got.kg, got.fat]).toEqual([s.kg, s.fat])
  })
  it('does not take another number for the body fat or the weight', () => {
    const got = readScale([line('内脏脂肪 8.5', 50, 100), line('皮下脂肪率 14.2%', 50, 200), line('脂肪量 15.2kg', 50, 300), line('标准体重 66.0kg', 50, 400), line('去脂体重 56.2kg', 50, 500), line('目标体重 60.5kg', 50, 600)])
    expect(got).toEqual({ kg: null, fat: null })
  })
  it('halves jin, by the unit or by the last weight', () => {
    expect(readScale([line('体重 120.4 斤', 50, 100)]).kg).toBe(60.2)
    expect(readScale([line('体重 120.4', 50, 100)], 61).kg).toBe(60.2)
    expect(readScale([line('体重 94.0', 50, 100)], 70).kg).toBe(94)
    expect(readScale([line('体重 120.4 公斤', 50, 100)], 61).kg).toBe(120.4)
  })
  it('reads the percent sign that turned into digits', () => {
    expect(readScale([line('体脂率', 50, 100), line('17.690', 400, 100)]).fat).toBe(17.6)
  })
  it('says when the looks do not agree', () => {
    expect(vote([{ kg: 64.9, fat: 20 }, { kg: 64.9, fat: 20 }, { kg: 64.3, fat: 20 }])).toEqual({ kg: 64.9, fat: 20, unsure: false })
    expect(vote([{ kg: 64.9, fat: null }, { kg: 64.3, fat: null }]).unsure).toBe(true)
    expect(tall([])).toEqual([])
  })
})

describe('body fat', () => {
  const man: Profile = { sex: 'male', age: 21, height: 175, weight: 70, activity: 1.55, goal: 'cut', adjust: 0 }
  it('counts for half of the energy at rest', () => {
    expect(resting({ ...man, fat: 15 })).toBeCloseTo((resting(man) + 500 + 22 * 59.5) / 2)
    // Eight points wrong on the scale stay below 65 kcal.
    expect(Math.abs(resting({ ...man, fat: 23 }) - resting({ ...man, fat: 15 }))).toBeLessThan(65)
  })
  it('does not help a very lean person to lose more', () => {
    expect(targets({ ...man, fat: 7 }).goal).toBe('keep')
    expect(targets({ ...man, fat: 15 }).goal).toBe('cut')
    expect(targets({ ...man, sex: 'female', fat: 15 }).goal).toBe('keep')
  })
  it('takes the middle of the last five readings and forgets old and odd ones', () => {
    const day = (d: number, fat?: number) => ({ date: `2026-12-${String(d).padStart(2, '0')}`, fat })
    expect(bodyFat([day(1, 40), day(20, 18), day(21, 18.4), day(22, 25), day(23), day(24, 17.8), day(25, 18.2)], '2026-12-30')).toBe(18.2)
    expect(bodyFat([{ date: '2026-09-01', fat: 20 }, day(3), day(4, 90)], '2026-12-30')).toBeUndefined()
  })
})
