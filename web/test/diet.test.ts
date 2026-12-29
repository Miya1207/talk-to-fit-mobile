import { afterEach, describe, expect, it, vi } from 'vitest'
import foods from '../src/foods.json'
import { addsUp, readAnswer, recognise } from '../src/diet/photo'
import { DAILY, daily, extra, forDay, loadOf, menu, portionOf } from '../src/diet/day'
import { advise, measure, resting, targets, trend, type Profile } from '../src/diet/targets'

const man: Profile = { sex: 'male', age: 21, height: 175, weight: 70, activity: 1.55, goal: 'gain', adjust: 0 }
const woman: Profile = { ...man, sex: 'female', height: 162, weight: 55 }

describe('daily numbers', () => {
  it('follows the formula of Mifflin and St Jeor', () => {
    expect(resting(man)).toBeCloseTo(700 + 1093.75 - 105 + 5)
    expect(resting(woman)).toBeCloseTo(550 + 1012.5 - 105 - 161)
  })
  it('adds up, and never goes below rest or more than 500 under use', () => {
    for (const sex of ['male', 'female'] as const) for (const age of [18, 30, 65]) for (const height of [145, 165, 190]) for (const weight of [38, 50, 70, 110, 180])
      for (const activity of [1.4, 1.55, 1.7, 2]) for (const goal of ['gain', 'keep', 'cut'] as const) for (const adjust of [-300, 0, 400]) {
        const p = { sex, age, height, weight, activity, goal, adjust }
        const t = targets(p)
        expect(t.kcal).toBeGreaterThanOrEqual(Math.min(p.sex === 'male' ? 1500 : 1200, t.use - 5))
        expect(t.kcal).toBeGreaterThanOrEqual(resting(p))
        if (!adjust) expect(t.use - t.kcal).toBeLessThanOrEqual(510)
        expect(Math.abs(t.protein * 4 + t.carbs * 4 + t.fat * 9 - t.kcal)).toBeLessThanOrEqual(12)
        expect(t.carbs, JSON.stringify(p)).toBeGreaterThanOrEqual(110)
      }
  })
  it('does not help an underweight person to lose more', () => {
    const t = targets({ ...woman, weight: 45, goal: 'cut' })
    expect(t.goal).toBe('keep')
    expect(t.kcal).toBeGreaterThanOrEqual(t.use - 10)
    expect(t.notes.length).toBe(1)
  })
  it('gives 1.6 g of protein for growth and stays in the range', () => {
    expect(targets(man).protein).toBe(110)
    for (const goal of ['gain', 'cut'] as const) {
      const t = targets({ ...man, goal })
      expect(t.protein).toBeGreaterThanOrEqual(t.proteinRange[0])
      expect(t.protein).toBeLessThanOrEqual(t.proteinRange[1])
    }
  })
  it('reads the scale only with enough weights', () => {
    const list = [1, 3, 5, 8, 10, 12].map((d) => ({ date: `2026-12-${String(28 - d).padStart(2, '0')}`, kg: d < 7 ? 69.5 : 70 }))
    expect(trend(list, '2026-12-28')).toBeCloseTo(-0.5)
    expect(trend(list.slice(0, 5), '2026-12-28')).toBeNull()
    expect(advise('cut', -1.2, 70).step).toBeGreaterThan(0)
    expect(advise('cut', -0.4, 70).step).toBe(0)
  })
})

describe('the day', () => {
  const week = [20, 20, 20]
  const load = (sets: number) => ({ kind: sets ? 'done' : 'rest', name: '', sets, week }) as const
  it('moves carbohydrates to training days and keeps the week', () => {
    for (const p of [man, woman, { ...woman, goal: 'cut' as const }]) {
      const t = targets(p)
      const [hard, off] = [forDay(t, load(20)), forDay(t, load(0))]
      expect(hard.carbs).toBeGreaterThan(t.carbs)
      expect(hard.protein).toBe(off.protein)
      expect(off.kcal).toBeGreaterThanOrEqual(t.least)
      expect(off.carbs).toBeGreaterThanOrEqual(Math.min(120, t.carbs))
      if (p.goal !== 'cut') expect(Math.abs(3 * hard.shift + 4 * off.shift)).toBeLessThanOrEqual(20)
      expect(Math.abs(hard.protein * 4 + hard.carbs * 4 + hard.fat * 9 - hard.kcal)).toBeLessThanOrEqual(12)
    }
    expect(forDay(targets(man), null).shift).toBe(0)
    expect(extra(100)).toBe(1)
  })
  it('knows a training day from a rest day', () => {
    const next = JSON.stringify({ day: '2026-12-28', name: '腿', sets: 18, week })
    expect(loadOf('2026-12-28', '2026-12-28', [], [], next)).toMatchObject({ kind: 'plan', sets: 18 })
    expect(loadOf('2026-12-28', '2026-12-28', [], [], next.replace('12-28', '12-30'))).toMatchObject({ kind: 'rest', sets: 0 })
    // Monday's workout is still open on Tuesday.
    expect(loadOf('2026-12-29', '2026-12-29', [], [], next)).toMatchObject({ kind: 'plan' })
    expect(loadOf('2026-12-28', '2026-12-29', [], [], next)).toMatchObject({ kind: 'rest' })
    expect(loadOf('2026-12-28', '2026-12-28', [], [], '')).toBeNull()
    expect(loadOf('2026-12-28', '2026-12-28', [], [], '{bad')).toBeNull()
  })
  it('fills what is missing with everyday food, not far over', () => {
    expect(daily('protein')).toHaveLength(DAILY.protein.length)
    expect(daily('carbs')).toHaveLength(DAILY.carbs.length)
    for (const f of [...daily('protein').map((x) => portionOf(x, 'protein')), ...daily('carbs').map((x) => portionOf(x, 'carbs'))]) expect(f.holds).toBeGreaterThanOrEqual(5)
    for (let turn = 0; turn < 12; turn++) for (const [p, c] of [[110, 300], [40, 80], [0, 0], [-20, 50], [90, -10]]) {
      const list = menu(p, c, turn)
      const sum = (i: number) => list.reduce((s, { food, times }) => s + (food.per100[i] * (food.portions[0][1] as number) * times) / 100, 0)
      expect(sum(1)).toBeGreaterThanOrEqual(p - 12)
      expect(sum(2)).toBeLessThanOrEqual(Math.max(c, 0) + 30)
    }
  })
  it('works out the use of energy from a diary and a scale', () => {
    const day = (n: number) => `2026-12-${String(n).padStart(2, '0')}`
    const eaten = Array.from({ length: 27 }, (_, i) => ({ date: day(i + 1), kcal: 2300 }))
    const weights = [1, 5, 9, 13, 17, 21, 25, 28].map((n) => ({ date: day(n), kg: 70 - (0.5 * (n - 1)) / 7 }))
    const m = measure(eaten, weights, man, '2026-12-28')
    expect(Math.abs(m.raw! - 2850)).toBeLessThanOrEqual(5)
    expect(m.use!).toBeGreaterThan(m.formula)
    expect(m.use!).toBeLessThan(m.raw!)
    expect(measure(eaten.slice(0, 8), weights, man, '2026-12-28').use).toBeNull()
    // Half of the food was not written down.
    expect(measure(eaten.map((e) => ({ ...e, kcal: 1250 })), weights.map((w) => ({ ...w, kg: 70 })), man, '2026-12-28')).toMatchObject({ use: null, odd: true })
    expect(targets({ ...man, adjust: 200 }, 2800).use).toBe(2800)
  })
})

describe('foods', () => {
  it('has sound numbers', () => {
    expect(new Set(foods.map((f) => f.zh)).size).toBe(foods.length)
    for (const f of foods) {
      const [kcal, p, c, fat] = f.per100
      expect(kcal >= 0 && kcal <= 902 && p + c + fat <= 101, f.zh).toBe(true)
      if (!/酒/.test(f.zh)) expect(Math.abs(4 * p + 4 * c + 9 * fat - kcal), f.zh).toBeLessThanOrEqual(Math.max(16, kcal * 0.2))
      for (const [, grams] of f.portions as [string, number][]) expect(grams > 0 && grams <= 500).toBe(true)
    }
  })
})

describe('answers about a photo', () => {
  afterEach(() => vi.unstubAllGlobals())
  const good = '{"items":[{"name":"米饭","grams":200,"kcal":260,"protein":4.8,"carbs":57,"fat":0.4}]}'
  it('reads JSON inside other text', () => {
    expect(readAnswer('好的：\n```json\n' + good + '\n```\n希望有帮助')).toEqual([{ name: '米饭', grams: 200, kcal: 260, protein: 4.8, carbs: 57, fat: 0.4 }])
    expect(addsUp(readAnswer(good)[0])).toBe(true)
  })
  it('drops what cannot be true', () => {
    expect(readAnswer('{"items":[{"name":"x","grams":10,"kcal":900},{"name":"","grams":1,"kcal":1},{"name":"y","grams":-5,"kcal":1},null,{"name":"z","grams":"50","kcal":"60"}]}')).toHaveLength(1)
    expect(() => readAnswer('不知道')).toThrow()
  })
  it('explains what went wrong with the service', async () => {
    class Reader { result = 'data:image/jpeg;base64,AA'; onload = () => {}; onerror = () => {}; readAsDataURL() { queueMicrotask(() => this.onload()) } }
    vi.stubGlobal('FileReader', Reader)
    const s = { base: 'https://a.example/v1/', model: 'm', key: 'k' }
    const calls: [string, RequestInit][] = []
    const answer = (status: number, body: unknown) => vi.stubGlobal('fetch', async (u: string, i: RequestInit) => (calls.push([u, i]), new Response(JSON.stringify(body), { status })))
    answer(401, {})
    await expect(recognise(new Blob(), '', s)).rejects.toThrow('密钥')
    answer(200, { choices: [{ message: { content: good } }] })
    expect(await recognise(new Blob(), '少油', s)).toHaveLength(1)
    expect(calls[1][0]).toBe('https://a.example/v1/chat/completions')
    expect(String(calls[1][1].body)).toContain('少油')
    answer(200, { choices: [] })
    await expect(recognise(new Blob(), '', s)).rejects.toThrow('没有看懂')
  })
})
