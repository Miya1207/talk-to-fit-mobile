export type DietGoal = 'gain' | 'keep' | 'cut'
export interface Profile {
  sex: 'male' | 'female'
  age: number
  height: number
  weight: number
  activity: number
  goal: DietGoal
  /** Calories added or taken away after looking at the trend of the weight. */
  adjust: number
  /** Percent, from a scale. See `bodyFat`. */
  fat?: number
}
export interface Targets {
  kcal: number
  protein: number
  carbs: number
  fat: number
  /** The range that research supports, in grams. */
  proteinRange: [number, number]
  rest: number
  use: number
  bmi: number
  /** The body weight that protein and carbohydrates follow. */
  base: number
  /** The lowest energy that is ever advised. */
  least: number
  goal: DietGoal
  /** Why the numbers differ from what was asked for. */
  notes: string[]
}

const to = (n: number, step: number) => Math.round(n / step) * step

/** What a scale can show for a living body, in percent. */
export const soundFat = (fat: unknown): fat is number => typeof fat === 'number' && fat >= 3 && fat <= 60

/** The share of fat to work with: the middle of the last five readings, since they jump with water and food. Older than two months does not count. */
export function bodyFat(weights: { date: string; fat?: number }[], today: string) {
  const some = weights.filter((w) => soundFat(w.fat) && Date.parse(today) - Date.parse(w.date) <= 60 * 86_400_000).sort((a, b) => a.date.localeCompare(b.date)).slice(-5).map((w) => w.fat!).sort((a, b) => a - b)
  if (!some.length) return undefined
  return Math.round(((some[(some.length - 1) >> 1] + some[some.length >> 1]) / 2) * 10) / 10
}

/**
 * Resting energy in kcal a day: Mifflin-St Jeor 1990 from height and weight. With the share of fat, half of it comes
 * from the lean mass (Cunningham 1980). Only half, because scales at home can be several points off.
 */
export function resting(p: Pick<Profile, 'sex' | 'age' | 'height' | 'weight' | 'fat'>) {
  const size = 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === 'male' ? 5 : -161)
  return p.fat === undefined ? size : (size + 500 + 22 * p.weight * (1 - p.fat / 100)) / 2
}

/** Energy of a kilogram of body weight, the usual rule of thumb. */
const KG = 7700

/** `measured` is the use of energy worked out from the person's own records. */
export function targets(p: Profile, measured?: number): Targets {
  const notes: string[] = []
  const rest = resting(p)
  const use = measured ?? rest * p.activity
  const bmi = p.weight / (p.height / 100) ** 2
  let goal = p.goal
  if (goal === 'cut' && bmi < 18.5) {
    goal = 'keep'
    notes.push('你的体重已经偏轻，再减对健康不好，所以这里按“保持”计算。如果体重是不知不觉降下来的，建议去看医生。')
  }
  // Fat that the body cannot do without, plus room for the error of the scale.
  if (goal === 'cut' && p.fat !== undefined && p.fat < (p.sex === 'male' ? 8 : 16)) {
    goal = 'keep'
    notes.push('按你填的体脂率，已经很低了，再减对健康不好，所以这里按“保持”计算。如果是秤测得不准，可以改掉体脂率。')
  }
  let kcal = use
  if (goal === 'cut') {
    // At most 500 kcal, a fifth of the day, and 0.7% of the body weight a week.
    kcal -= Math.min(500, use * 0.2, (0.007 * p.weight * KG) / 7)
  } else if (goal === 'gain') kcal += Math.max(100, use * 0.05)
  if (measured === undefined) kcal += p.adjust
  // Never below the energy of a body at rest, nor below the usual least of 1200 and 1500 kcal.
  const least = Math.ceil(Math.max(rest, Math.min(use, p.sex === 'male' ? 1500 : 1200)) / 10) * 10
  if (kcal < least) notes.push('再少就太低了，所以停在这个下限。想再快一点，可以多走动，不要再少吃。')
  kcal = Math.max(to(kcal, 10), least)
  // With a high weight, the protein follows the weight at a BMI of 25.
  const base = Math.min(p.weight, 25 * (p.height / 100) ** 2)
  const fat = to((kcal * 0.25) / 9, 5)
  // On little food, carbohydrates come before the extra protein.
  const room = (kcal - fat * 9 - 120 * 4) / 4
  const protein = to(Math.max(base * 1.6, Math.min(base * (goal === 'cut' ? 2 : 1.6), room)), 5)
  const carbs = Math.max(0, to((kcal - protein * 4 - fat * 9) / 4, 5))
  return { kcal, protein, carbs, fat, proteinRange: [to(base * 1.6, 5), to(base * 2.2, 5)], rest: to(rest, 10), use: to(use, 10), bmi, base, least, goal, notes }
}

export interface Weighed {
  date: string
  kg: number
}

const DAY = 86_400_000

/**
 * Works out how much energy a person uses from what they ate and how their weight went, over up to four weeks:
 * use = eaten - change of the body. With few days the formula counts more, since the scale jumps from day to day.
 */
export function measure(eaten: { date: string; kcal: number }[], weights: Weighed[], p: Pick<Profile, 'sex' | 'age' | 'height' | 'weight' | 'activity' | 'fat'>, today: string) {
  const rest = resting(p)
  const formula = rest * p.activity
  const age = (date: string) => Math.round((Date.parse(today) - Date.parse(date)) / DAY)
  const seen = weights.filter((w) => age(w.date) >= 0 && age(w.date) <= 28).sort((a, b) => a.date.localeCompare(b.date))
  const sum = new Map<string, number>()
  for (const e of eaten) sum.set(e.date, (sum.get(e.date) ?? 0) + e.kcal)
  const span = seen.length ? age(seen[0].date) - age(seen.at(-1)!.date) : 0
  // Days with very little on them were most likely not written down in full.
  const days = [...sum].filter(([date, kcal]) => seen.length && date >= seen[0].date && age(date) >= 1 && kcal >= rest * 0.7).map(([, kcal]) => kcal)
  const state = { formula: to(formula, 10), days: days.length, weights: seen.length, span }
  if (days.length < 10 || seen.length < 6 || span < 14) return { ...state, use: null, raw: null, trust: 0, odd: false }
  const x = seen.map((w) => -age(w.date))
  const mx = mean(x)
  const my = mean(seen.map((w) => w.kg))
  const slope = seen.reduce((s, w, i) => s + (x[i] - mx) * (w.kg - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0)
  const raw = mean(days) - slope * KG
  const odd = raw < formula * 0.7 || raw > formula * 1.4
  const trust = Math.min(0.8, (span / 35) * Math.min(1, days.length / (span * 0.7)))
  return { ...state, raw: to(raw, 10), trust, odd, use: odd ? null : formula + trust * (raw - formula) }
}

const mean = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length

/** Change a week in kg: the last seven days against the seven before. Needs three weights in each. */
export function trend(weights: Weighed[], today: string) {
  const age = (w: Weighed) => Math.round((Date.parse(today) - Date.parse(w.date)) / 86_400_000)
  const now = weights.filter((w) => age(w) >= 0 && age(w) < 7).map((w) => w.kg)
  const before = weights.filter((w) => age(w) >= 7 && age(w) < 14).map((w) => w.kg)
  if (now.length < 3 || before.length < 3) return null
  return mean(now) - mean(before)
}

/** The formula can be off for a person, the scale tells. Small steps only. */
export function advise(goal: DietGoal, change: number, weight: number): { text: string; step: number } {
  const percent = (100 * change) / weight
  if (goal === 'cut') {
    if (percent < -1) return { text: '掉得有点快，容易连肌肉一起掉。建议每天多吃 150 千卡。', step: 150 }
    if (percent > -0.2) return { text: '体重基本没降。可以每天少吃 100 千卡，或每天多走 20–30 分钟。', step: -100 }
    return { text: '速度合适，保持现在的吃法。', step: 0 }
  }
  if (goal === 'gain') {
    if (percent > 0.5) return { text: '涨得有点快，多出来的更可能是脂肪。建议每天少吃 100 千卡。', step: -100 }
    if (percent < 0.05) return { text: '体重没有涨。可以每天多吃 100 千卡。', step: 100 }
    return { text: '速度合适，保持现在的吃法。', step: 0 }
  }
  if (Math.abs(percent) > 0.4) return percent > 0 ? { text: '体重在涨。想保持的话，每天少吃 100 千卡。', step: -100 } : { text: '体重在降。想保持的话，每天多吃 100 千卡。', step: 100 }
  return { text: '体重很稳定，保持现在的吃法。', step: 0 }
}
