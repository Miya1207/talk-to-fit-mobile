import { describe, expect, it } from 'vitest'
import catalog from '../../docs/d/catalog.json'
import { generate, SLOTS, STYLES, suggestedParts, type Style, type Gear, type Goal, type Level } from '../src/plan/generate'
import { isBodyweight, target } from '../src/plan/training'

const names = new Map(catalog.map((e) => [e.name, { id: e.id, name: e.name }]))

describe('plans', () => {
  it('only names exercises of the catalog', () => {
    for (const slot of Object.values(SLOTS)) for (const g of ['gym', 'dumbbell', 'body'] as Gear[]) for (const n of slot[g]) expect(names.has(n), n).toBe(true)
  })
  it('fills every day for every wish', () => {
    for (const goal of ['muscle', 'strength', 'fat'] as Goal[])
      for (const gear of ['gym', 'dumbbell', 'body'] as Gear[])
        for (const level of ['new', 'some', 'much'] as Level[])
          for (const days of [2, 3, 4, 5, 6]) for (const style of Object.keys(STYLES) as Style[]) {
            const p = generate({ goal, gear, level, days, style, parts: suggestedParts(days) }, (n) => names.get(n))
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
    const loaded = Object.values(SLOTS).flatMap((s) => [...s.gym, ...s.dumbbell]).filter(isBodyweight)
    expect([...new Set(loaded)]).toEqual(['Stability Ball Leg Curl', 'Pull Ups', 'Hanging Knee Raises', 'Dead Bug', 'Reverse Crunch'])
  })
  it('adds reps without a weight, and never adds weight to them', () => {
    const set = (reps: number) => ({ weight: null, reps, rir: null, done: true })
    expect(target([set(8), set(7)], 6, 15, true).reps).toBe(8)
    expect(target([set(15)], 6, 15, true)).toMatchObject({ weight: null, reps: 15 })
  })
})
