import { describe, expect, it } from 'vitest'
import catalog from '../../docs/d/catalog.json'
import { aim, FOCUS, generate, minutes, SLOTS, STYLES, suggestedParts, type Focus, type Style, type Gear, type Goal, type Level } from '../src/plan/generate'
import { loadFavs } from '../src/favs'
import { isBodyweight, nextWorkout, spare, target } from '../src/plan/training'
import type { Session, SetLog } from '../src/plan/db'
import { agenda, carryOn, clashes, dateOf, layout, nextDay, pace, plus, restDays, tired, verdict, worse } from '../src/plan/recovery'
import { coverage, ENOUGH, GROUPS, POWER, weekly, type Group } from '../src/plan/volume'

const usual = { time: 90, sleep: 'good', twice: true, weekdays: [] as number[] } as const

const names = new Map(catalog.map((e) => [e.name, { id: e.id, name: e.name, muscles: e.muscles.map((m) => ({ english: m.name, share: m.share })) }]))
const byId = new Map([...names.values()].map((e) => [e.id, e]))
const find = (id: string) => byId.get(id)

describe('plans', () => {
  it('only names exercises of the catalog', () => {
    for (const slot of Object.values(SLOTS)) for (const g of ['gym', 'dumbbell', 'body'] as Gear[]) for (const n of slot[g]) expect(names.has(n), n).toBe(true)
  })
  it('fills every day for every wish', () => {
    for (const goal of ['muscle', 'strength', 'fat'] as Goal[])
      for (const gear of ['gym', 'dumbbell', 'body'] as Gear[])
        for (const level of ['new', 'some', 'much'] as Level[])
          for (const days of [2, 3, 4, 5, 6]) for (const style of Object.keys(STYLES) as Style[]) {
            const p = generate({ ...usual, goal, gear, level, days, style, parts: suggestedParts(days) }, (n) => names.get(n))
            expect(p.days).toHaveLength(days)
            for (const d of p.days) {
              expect(d.exercises.length).toBeGreaterThanOrEqual(3)
              expect(new Set(d.exercises.map((e) => e.id)).size).toBe(d.exercises.length)
              for (const e of d.exercises) expect(e.startSets <= e.maxSets && e.repMin < e.repMax).toBe(true)
              if (gear === 'body') for (const e of d.exercises) expect(isBodyweight(e.name), e.name).toBe(true)
              if (gear === 'dumbbell') for (const e of d.exercises) expect(/barbell|machine|cable|smith/i.test(e.name), e.name).toBe(false)
            }
          }
  })
  it('asks for a weight with every loaded exercise', () => {
    const loaded = Object.entries(SLOTS).filter(([k]) => !POWER.has(k) && !['groin', 'scap', 'nordic', 'cuff', 'twist', 'grip'].includes(k)).map(([, s]) => s).flatMap((s) => [...s.gym, ...s.dumbbell]).filter(isBodyweight)
    expect([...new Set(loaded)]).toEqual(['Stability Ball Leg Curl', 'Pull Ups', 'Hanging Knee Raises', 'Dead Bug', 'Reverse Crunch'])
  })
  it('adds reps without a weight, and never adds weight to them', () => {
    const set = (reps: number) => ({ weight: null, reps, rir: null, done: true })
    expect(target([set(8), set(7)], 6, 15, true).reps).toBe(8)
    expect(target([set(15)], 6, 15, true)).toMatchObject({ weight: null, reps: 15 })
  })

  const sums = (days: number, level: Level, goal: Goal = 'muscle', gear: Gear = 'gym', style: Style = 'auto') =>
    coverage(generate({ ...usual, goal, gear, level, days, style, parts: suggestedParts(days) }, (n) => names.get(n)), find)

  it('trains every large muscle at least twice a week when it follows the research', () => {
    for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[]) for (const gear of ['gym', 'dumbbell', 'body'] as Gear[])
      for (const c of sums(days, level, 'muscle', gear)) if (!c.small || c.group === 'core') expect(c.days, `${days} ${level} ${gear} ${c.label}`).toBeGreaterThanOrEqual(2)
  })
  const all = (style: Style, days: number, level: Level = 'some', more = {}) =>
    generate({ ...usual, goal: 'muscle', gear: 'gym', level, days, style, parts: suggestedParts(days), ...more }, (n) => names.get(n), undefined, 1)
  it('holds every way to split to the same rules', () => {
    for (const style of Object.keys(STYLES) as Style[]) for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[]) {
      if (style === 'ppl' && days === 2) continue
      const p = all(style, days, level)
      const at = `${style} ${days} ${level}`
      for (const c of coverage(p, find)) if (!c.small || c.group === 'core') expect(c.days, `${at} ${c.label}`).toBeGreaterThanOrEqual(2)
      for (const d of p.days) for (const g of Object.keys(GROUPS) as Group[]) expect(weekly([d], g, 'maxSets', find), `${at} ${g}`).toBeLessThanOrEqual(ENOUGH)
      expect(new Set(p.weekdays).size).toBe(days)
      // Only whole-body training on four days or more cannot give every large muscle two days.
      if (style !== 'full' || days < 4) expect(clashes(p.days, p.weekdays!, find, 1, 'normal').filter((c) => !GROUPS[c.group].small), at).toEqual([])
    }
  })
  it('keeps to the time and the days a person has', () => {
    for (const style of Object.keys(STYLES) as Style[]) for (const days of [3, 4, 5, 6]) {
      const p = all(style, days, 'much', { time: 45, weekdays: [0, 1, 3, 4, 5, 6].slice(0, days) })
      expect([...p.weekdays!].sort()).toEqual([0, 1, 3, 4, 5, 6].slice(0, days))
      for (const d of p.days) expect(minutes(d.exercises, (e) => e.maxSets), `${style} ${days} ${d.name}`).toBeLessThanOrEqual(50)
    }
  })
  it('gives more rest and fewer sets to a person who recovers slowly', () => {
    const total = (p: ReturnType<typeof all>) => p.days.reduce((s, d) => s + d.exercises.reduce((n, e) => n + e.maxSets, 0), 0)
    expect(total(all('auto', 3, 'some', { sleep: 'poor' }))).toBeLessThan(total(all('auto', 3)))
    expect(restDays(6, 2, 'slow')).toBe(3)
    expect(restDays(6, 2, 'normal')).toBe(2)
    expect(restDays(6, 2, 'fast')).toBe(2)
    expect(restDays(12, 2, 'normal')).toBe(3)
    expect(restDays(2, 2, 'normal')).toBe(1)
    expect(restDays(12, 0, 'slow')).toBe(4)
  })

  const set = (weight: number, reps: number): SetLog => ({ weight, reps, rir: null, done: true })
  const plan = all('auto', 3)
  const session = (date: string, reps: number, more: Partial<Session> = {}): Session =>
    ({ programId: 1, week: 1, dayIndex: 0, date: `${date}T04:00:00.000Z`, finished: true, exercises: plan.days[0].exercises.map((e) => ({ ...e, targetWeight: 40, targetReps: 8, note: '', previous: [], sets: [set(40, reps), set(40, reps), set(40, reps), set(40, reps)] })), ...more })
  it('learns the recovery from the log', () => {
    expect(worse([set(40, 10)], [set(42.5, 6)])).toBe(false)
    expect(worse([set(40, 10)], [set(40, 8)])).toBe(true)
    expect(worse([set(40, 10)], [set(40, 9)])).toBe(false)
    const run = (reps: number[]) => reps.map((r, i) => session(plus('2026-12-01', i * 3), r))
    expect(pace(run([8, 8, 9])).pace).toBe('normal')
    expect(pace(run([10, 7, 10, 7, 10, 7])).pace).toBe('slow')
    expect(pace(run([8, 8, 9, 9, 10, 10, 10])).pace).toBe('fast')
    expect(pace([], 'poor').pace).toBe('slow')
  })
  it('waits for tired muscles, and never forever', () => {
    const today = '2026-12-28'
    const done = [session(today, 8)]
    const ready = tired(done, find, 2, 'normal', today)
    expect(ready.size).toBeGreaterThan(3)
    for (const day of ready.values()) expect(day > today && day <= plus(today, 4)).toBe(true)
    const p = { ...plan, id: 1, weekdays: [1, 2, 4] }
    expect(nextDay(p, done, 1, find, ready, today).day).toBe('2026-12-30')
    expect(nextDay(p, done, 1, find, new Map(), '2027-01-09').day).toBe('2027-01-09')
    expect(nextDay({ ...p, weekdays: [9, 9, 9] }, done, 1, find, new Map(), today).day >= today).toBe(true)
  })
  it('follows what was really done', () => {
    const on = (date: string, dayIndex = 0, week = 1): Session => ({ ...session(date, 8), dayIndex, week })
    const p = { ...plan, id: 1, weekdays: [1, 3, 5], createdAt: '2026-12-28T09:00:00' }
    const none = new Map()
    const next = (done: Session[], i: number, today: string) => nextDay(p, done, i, find, none, today).day
    // Monday's workout on Tuesday: the next one stays on Wednesday, unless muscles are tired.
    expect(next([on('2026-12-29')], 1, '2026-12-29')).toBe('2026-12-30')
    // Done on the day of the next one: it follows soon, not a week later.
    expect(next([on('2026-12-30')], 1, '2026-12-30')).toBe('2026-12-31')
    expect(next([on('2026-12-30'), on('2027-01-01', 1)], 2, '2027-01-01')).toBe('2027-01-02')
    expect(next([on('2026-12-31'), on('2027-01-01', 1)], 2, '2027-01-01')).toBe('2027-01-03')
    // Back in step, a little early, twice the same, and after a long break.
    expect(next([on('2026-12-29'), on('2026-12-31', 1), on('2027-01-02', 2)], 0, '2027-01-02')).toBe('2027-01-04')
    expect(next([on('2026-12-28'), on('2026-12-29', 1)], 2, '2026-12-29')).toBe('2027-01-01')
    expect(next([on('2026-12-28'), on('2026-12-28')], 1, '2026-12-28')).toBe('2026-12-30')
    expect(next([on('2026-12-28'), on('2027-01-20', 1)], 2, '2027-01-20')).toBe('2027-01-22')
    expect(next([], 0, '2026-12-29')).toBe('2026-12-29')

    const week = agenda(p, [on('2026-12-29')], [on('2026-12-29')], find, 2, 'normal', '2026-12-29', '2027-01-03')
    expect([...week.values()]).toEqual([1, 2])
    expect([...week.keys()][0] >= '2026-12-30').toBe(true)
    expect([...agenda(p, [], [], find, 2, 'normal', '2026-12-29', '2027-01-03').entries()][0]).toEqual(['2026-12-29', 0])
  })
  it('goes on where the last plan stopped when a new one is made', () => {
    const split = all('ppl', 3)
    const did = (date: string, dayIndex: number): Session => ({ ...session(date, 8), dayIndex, exercises: split.days[dayIndex].exercises.map((e) => ({ ...e, targetWeight: 40, targetReps: 8, note: '', previous: [], sets: [set(40, 8)] })) })
    // Tuesday's workout was done, a new plan was made on Wednesday, and Thursday was missed.
    const p = { ...split, id: 2, weekdays: [3, 5, 0], createdAt: '2026-12-30T18:00:00' }
    const on = carryOn(p, [did('2026-12-29', 0)], find, 'free')!
    expect(on).toEqual({ from: { day: 1, date: '2026-12-29' }, weekdays: [2, 4, 6] })
    const next = { ...p, ...on }
    expect(nextWorkout(next, [])).toEqual({ week: 1, dayIndex: 1 })
    expect(nextDay(next, [], 1, find, new Map(), '2026-12-30').day).toBe('2026-12-31')
    expect(nextDay(next, [], 1, find, new Map(), '2027-01-02').day).toBe('2027-01-02')
    expect([...agenda(next, [], [did('2026-12-29', 0)], find, 2, 'normal', '2027-01-02', '2027-01-03').values()][0]).toBe(1)
    // Named days stay, and only the workouts on chosen days trade places.
    expect(carryOn(p, [did('2026-12-29', 0)], find, 'fixed')!.weekdays).toEqual([3, 5, 0])
    expect(carryOn(p, [did('2026-12-29', 0)], find, 'chosen')!.weekdays).toEqual([0, 3, 5])
    // Two days done, other muscles, too long ago, a whole round, and nothing at all.
    expect(carryOn(p, [did('2026-12-28', 0), did('2026-12-29', 1)], find, 'free')!.from!.day).toBe(2)
    expect(carryOn(p, [did('2026-12-29', 1)], find, 'free')).toBeNull()
    expect(carryOn(p, [did('2026-12-20', 0)], find, 'free')).toBeNull()
    expect(carryOn(p, [did('2026-12-26', 0), did('2026-12-28', 1), did('2026-12-30', 2)], find, 'free')).toBeNull()
    expect(carryOn(p, [], find, 'free')).toBeNull()
    expect(nextWorkout({ ...p, from: { day: 99, date: '' } }, [])).toEqual({ week: 1, dayIndex: 0 })
  })
  it('counts a workout on the day it was done', () => {
    const s = session('2026-12-28', 8)
    s.date = '2026-12-28T09:00:00'
    const [now, soon] = [new Date('2026-12-29T18:00:00'), new Date('2026-12-28T10:00:00')]
    expect(dateOf(s, now)).toBe(now.toISOString())
    expect(dateOf(s, soon)).toBe(s.date)
    s.exercises.forEach((e) => e.sets.forEach((x) => (x.done = false)))
    expect(dateOf(s, now)).toBe(now.toISOString())
  })
  it('makes a workout smaller after a bad night', () => {
    expect(verdict({ sleep: 0, sore: 1, energy: 0 })).toBe('go')
    expect(verdict({ sleep: 1, sore: 1, energy: 0 })).toBe('less')
    expect(verdict({ sleep: 0, sore: 2, energy: 0 })).toBe('rest')
    expect(layout(plan.days, find, 1, 'normal', 1, null, true).weekdays[0]).toBe(1)
  })
  it('reaches about ten weekly sets for growth from three days on', () => {
    for (const days of [3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[])
      for (const c of sums(days, level)) if (!c.small) expect(c.end, `${days} ${level} ${c.label}`).toBeGreaterThanOrEqual(9)
  })
  it('uses the exercises that a person kept first', () => {
    const liked = { chest: ['Machine Chest Press'], glute: ['Barbell Hip Thrust'], row: ['Kettlebell Row'], side: ['Leaning Cable Lateral Raise'] }
    for (const style of ['auto', 'half', 'ppl', 'parts'] as Style[]) for (const days of [3, 4, 5, 6]) {
      const p = all(style, days, 'some', { liked })
      const used = p.days.flatMap((d) => d.exercises.map((e) => e.name))
      for (const n of Object.values(liked).flat()) expect(used, `${style} ${days}`).toContain(n)
      for (const d of p.days) expect(new Set(d.exercises.map((e) => e.id)).size).toBe(d.exercises.length)
      for (const d of p.days) for (const g of Object.keys(GROUPS) as Group[]) expect(weekly([d], g, 'maxSets', find)).toBeLessThanOrEqual(ENOUGH)
      if (style !== 'parts') for (const c of coverage(p, find)) if (!c.small) expect(c.days, `${style} ${days} ${c.label}`).toBeGreaterThanOrEqual(2)
    }
    // Not without the things for it, and not where it hurts.
    const names2 = (more: object) => all('auto', 3, 'some', { liked, ...more }).days.flatMap((d) => d.exercises.map((e) => e.name))
    expect(names2({ gear: 'body' }).some((n) => Object.values(liked).flat().includes(n))).toBe(false)
    expect(names2({ gear: 'dumbbell' })).not.toContain('Kettlebell Row')
    expect(names2({ hurt: ['Machine Chest Press'] })).not.toContain('Machine Chest Press')
  })
  it('reads the kept exercises, whatever is there', () => {
    expect(loadFavs('["a","b","a",3]')).toEqual(['a', 'b'])
    expect([loadFavs(null), loadFavs('{x'), loadFavs('{}')]).toEqual([[], [], []])
  })
  it('brings out what a person wants to show, and still trains the rest', () => {
    for (const focus of [['shoulders'], ['waist'], ['shoulders', 'waist'], ['glute'], ['back'], ['chest'], ['arms'], ['legs'], ['glute', 'waist']] as Focus[][])
      for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some'] as Level[]) for (const gear of ['gym', 'dumbbell'] as Gear[]) {
        const wish = { gear, focus }
        const p = all('auto', days, level, wish)
        const plain = coverage(all('auto', days, level, { gear }), find)
        const at = `${focus} ${days} ${level} ${gear}`
        const cover = coverage(p, find)
        for (const [g] of focus.flatMap((f) => FOCUS[f].groups)) {
          const [now, then] = [cover, plain].map((c) => c.find((x) => x.group === g)!)
          expect(now.days, `${at} ${g}`).toBeGreaterThanOrEqual(2)
          expect(now.end, `${at} ${g}`).toBeGreaterThan(Math.min(then.end, aim({ goal: 'muscle', level, focus }, g, 1) * 0.95))
        }
        for (const c of cover) if (!c.small) expect(c.days, `${at} ${c.label}`).toBeGreaterThanOrEqual(2)
        for (const d of p.days) {
          expect(new Set(d.exercises.map((e) => e.id)).size).toBe(d.exercises.length)
          for (const g of Object.keys(GROUPS) as Group[]) expect(weekly([d], g, 'maxSets', find), `${at} ${g}`).toBeLessThanOrEqual(ENOUGH)
        }
      }
    expect(all('auto', 3, 'new', { focus: ['shoulders'] }).name).toContain('塑形')
    expect(all('auto', 3, 'new', { goal: 'jump', focus: ['shoulders'] }).focus).toBeUndefined()
  })
  it('keeps workouts to a sensible length and never removes sets later', () => {
    for (const style of Object.keys(STYLES) as Style[]) for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[]) {
      const p = generate({ ...usual, goal: 'muscle', gear: 'gym', level, days, style, parts: suggestedParts(days) }, (n) => names.get(n))
      for (const d of p.days) {
        expect(d.exercises.reduce((s, e) => s + e.maxSets, 0)).toBeLessThanOrEqual({ new: 22, some: 26, much: 30 }[level])
        for (const e of d.exercises) expect(e.startSets <= e.maxSets && e.maxSets <= 5).toBe(true)
      }
    }
  })
  it('never asks for failure', () => {
    for (const goal of ['muscle', 'strength', 'fat'] as Goal[]) for (let week = 1; week <= 6; week++) expect(spare({ goal, level: 'much', weeks: 6 }, week)).toBeGreaterThanOrEqual(1)
  })
})
