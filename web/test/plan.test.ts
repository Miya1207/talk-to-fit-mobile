import { describe, expect, it } from 'vitest'
import catalog from '../../docs/d/catalog.json'
import { generate, SLOTS, STYLES, suggestedParts, type Style, type Gear, type Goal, type Level } from '../src/plan/generate'
import { isBodyweight, spare, target } from '../src/plan/training'
import { coverage } from '../src/plan/volume'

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

  const sums = (days: number, level: Level, goal: Goal = 'muscle', gear: Gear = 'gym', style: Style = 'auto') =>
    coverage(generate({ goal, gear, level, days, style, parts: suggestedParts(days) }, (n) => names.get(n)), find)

  it('trains every large muscle at least twice a week when it follows the research', () => {
    for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[]) for (const gear of ['gym', 'dumbbell', 'body'] as Gear[])
      for (const c of sums(days, level, 'muscle', gear)) if (!c.small) expect(c.days, `${days} ${level} ${gear} ${c.label}`).toBeGreaterThanOrEqual(2)
  })
  it('reaches about ten weekly sets for growth from three days on', () => {
    for (const days of [3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[])
      for (const c of sums(days, level)) if (!c.small) expect(c.end, `${days} ${level} ${c.label}`).toBeGreaterThanOrEqual(9)
  })
  it('keeps workouts to a sensible length and never removes sets later', () => {
    for (const style of Object.keys(STYLES) as Style[]) for (const days of [2, 3, 4, 5, 6]) for (const level of ['new', 'some', 'much'] as Level[]) {
      const p = generate({ goal: 'muscle', gear: 'gym', level, days, style, parts: suggestedParts(days) }, (n) => names.get(n))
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
