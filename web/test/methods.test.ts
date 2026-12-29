import { describe, expect, it } from 'vitest'
import type { ExerciseLog, Session, SetLog } from '../src/plan/db'
import { cheer, nextUp } from '../src/plan/company'
import { addDrop, adjust, arrange, breakAfter, lighter, simple, stuck, upNext, type Past } from '../src/plan/methods'
import { pastOf, target } from '../src/plan/training'

const set = (weight: number | null, reps: number, more: Partial<SetLog> = {}): SetLog => ({ weight, reps, rir: null, done: true, ...more })
const past = (weight: number, ...reps: number[][]): Past[] => reps.map((r, i) => ({ date: `2026-12-${20 - i * 3}T10:00:00`, sets: r.map((n) => set(weight, n)) }))
const now = new Date('2026-12-22T10:00:00')
const next = (p: Past[], day = now) => target(p[0]?.sets ?? [], 8, 12, false, p, day)

describe('the next weight', () => {
  it('goes up, stays or goes down', () => {
    expect(next([])).toMatchObject({ weight: null, reps: 8, move: 'first' })
    expect(next(past(40, [12, 12, 12]))).toMatchObject({ weight: 42.5, reps: 8, move: 'up' })
    expect(next(past(40, [16, 16, 16]))).toMatchObject({ weight: 45, move: 'up' })
    expect(next(past(40, [10, 9, 9]))).toMatchObject({ weight: 40, reps: 10, move: 'same' })
    expect(next(past(40, [7, 6, 6]))).toMatchObject({ weight: 40, reps: 8, move: 'same' })
    expect(next(past(40, [7, 6, 6], [8, 7, 6]))).toMatchObject({ weight: 35, reps: 8, move: 'down' })
    expect(next(past(40, [10, 10, 10]), new Date('2027-01-20T10:00:00'))).toMatchObject({ weight: 35, move: 'down' })
  })
  it('never goes to nothing', () => {
    for (const w of [1, 2, 5, 12, 19, 20, 22.5, 60, 100]) {
      expect(lighter(w)).toBeGreaterThan(0)
      expect(lighter(w)).toBeLessThanOrEqual(w)
      if (w > 1) expect(lighter(w)).toBeLessThan(w)
    }
    expect(lighter(100, 0.8)).toBe(80)
  })
  it('changes the sets that are left', () => {
    const e = { repMin: 8, repMax: 12 }
    expect(adjust(set(40, 10), e)).toBe(40)
    expect(adjust(set(40, 15), e)).toBe(42.5)
    expect(adjust(set(40, 6), e)).toBe(35)
    expect(adjust(set(null, 20), e)).toBeNull()
  })
  it('does not take a drop for a bad set', () => {
    const s = { id: 1, date: '2026-12-20', exercises: [{ id: 'x', sets: [set(40, 12), set(32.5, 6, { drop: true })] }] } as unknown as Session
    expect(pastOf('x', [s])[0].sets).toHaveLength(1)
  })
})

describe('pairs and drops', () => {
  const log = (slot: string, sets = 2, more: Partial<ExerciseLog> = {}): ExerciseLog => ({ id: slot, slot, name: slot, startSets: sets, maxSets: sets, repMin: 10, repMax: 15, rest: 75, targetWeight: 10, targetReps: 10, note: '', move: 'same', previous: [], sets: Array.from({ length: sets }, () => ({ weight: 10, reps: null, rir: null, done: false })), ...more })
  const session = (exercises: ExerciseLog[]): Session => ({ programId: 1, week: 1, dayIndex: 0, date: '2026-12-28', finished: false, exercises })
  const twice = () => past(10, [11, 11], [10, 10])

  it('pairs small opposite muscles that are known', () => {
    const list = arrange([log('chest'), log('triceps'), log('side'), log('biceps')], twice)
    expect(list.map((e) => e.slot)).toEqual(['chest', 'triceps', 'biceps', 'side'])
    expect(list.filter((e) => e.pair).map((e) => e.slot)).toEqual(['triceps', 'biceps'])
    expect(arrange([log('chest'), log('row')], twice).some((e) => e.pair)).toBe(false)
    expect(arrange([log('triceps'), log('biceps')], () => []).some((e) => e.pair)).toBe(false)
  })
  it('adds a drop only when an exercise is stuck, and never to a big one', () => {
    const same = past(10, [11, 11], [11, 11], [11, 11])
    expect(stuck(same)).toBe(true)
    expect(stuck(past(10, [12, 12], [11, 11], [11, 11]))).toBe(false)
    const list = arrange([log('squat'), log('side', 3), log('ham', 3)], () => same)
    expect(list.map((e) => e.sets.length)).toEqual([2, 4, 3])
    expect(list[1].sets.at(-1)).toMatchObject({ drop: true, weight: 8 })
    const s = session(list)
    simple(s)
    expect(s.exercises.map((e) => e.sets.length)).toEqual([2, 3, 3])
  })
  it('takes turns, and rests only after both', () => {
    const [a, b] = [log('triceps', 2, { pair: 1, rest: 60 }), log('biceps', 3, { pair: 1, rest: 90 })]
    const s = session([a, b, log('core', 1)])
    const order: string[] = []
    const rests: number[] = []
    for (let e = upNext(s); e; e = upNext(s)) {
      const n = e.sets.findIndex((x) => !x.done)
      e.sets[n] = set(10, 10)
      order.push(e.slot)
      rests.push(breakAfter(s, e))
      expect(cheer(s, s.exercises.indexOf(e), n)).toBeTruthy()
    }
    expect(order).toEqual(['triceps', 'biceps', 'triceps', 'biceps', 'biceps', 'core'])
    expect(rests).toEqual([0, 90, 0, 90, 90, 0])
    expect(nextUp(s)).toBe('')
  })
  it('goes into a drop without a rest', () => {
    const e = log('side', 1)
    addDrop(e)
    const s = session([e, log('core', 1)])
    e.sets[0] = set(10, 10)
    expect(breakAfter(s, e)).toBe(0)
    expect(cheer(s, 0, 0)).toContain('8 公斤')
    expect(nextUp(s)).toContain('递减组')
    e.sets[1].done = true
    expect(breakAfter(s, e)).toBe(75)
  })
})
