import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import catalog from '../../docs/d/catalog.json'
import foods from '../src/foods.json'
import needs from '../src/gear.json'
import english from '../src/en.json'
import stepsEn from '../src/steps/en.json'
import stepsZh from '../src/steps/zh.json'
import tipsEn from '../src/steps/tips-en.json'
import tipsOf from '../src/steps/tips-of.json'
import tipsZh from '../src/steps/tips-zh.json'
import play from '../src/steps/play.json'
import { canDo, isThing, THINGS, thingsOf, wordsOf, type Thing } from '../src/gear'
import { choices, generate, idOf, NAMES, SLOTS, suggestedParts, type Goal, type Level, type Style } from '../src/plan/generate'
import { hardOn } from '../src/body/pain'
import { keyOf, texts } from '../i18n-plugin.ts'

const entries = new Map(catalog.map((e) => [e.name, { id: e.id, name: e.name, muscles: e.muscles.map((m) => ({ english: m.name, share: m.share })) }]))
const all = Object.keys(THINGS) as Thing[]

describe('things to train with', () => {
  it('fits the catalog, and has a picture of everything', () => {
    for (const e of catalog) expect(idOf(e.name)).toBe(e.id)
    for (const [id, text] of Object.entries(needs)) {
      expect(catalog.some((e) => e.id === id), id).toBe(true)
      for (const t of text.split(/[ |]/)) expect(isThing(t), `${id} ${t}`).toBe(true)
    }
    for (const t of all) {
      expect(existsSync(new URL(`../public/gear/${t}.webp`, import.meta.url)), t).toBe(true)
      expect(catalog.some((e) => thingsOf(e.id).includes(t)), t).toBe(true)
    }
    for (const n of NAMES) expect(entries.has(n), n).toBe(true)
  })
  it('finds exercises by the names of things', () => {
    expect(wordsOf('cable-pec-fly')).toContain('龙门架')
    expect(wordsOf('suspension-row').toLowerCase()).toContain('trx')
    expect(canDo('barbell-bench-press', ['barbell', 'bench'])).toBe(false)
    expect(canDo('barbell-bench-press', ['barbell', 'bench', 'rack'])).toBe(true)
    expect(canDo('bodyweight-step-up', ['chair'])).toBe(true)
  })
  it('only plans what the things at hand allow', () => {
    const sets: Thing[][] = [[], ['band'], ['dumbbell'], ['dumbbell', 'chair', 'band'], ['kettlebell', 'pullup'], ['suspension'], ['barbell', 'rack', 'bench'], ['smith', 'cable'], ['backpack', 'chair'], ['legpress', 'latmachine', 'chestmachine'], all]
    for (const have of sets)
      for (const goal of ['muscle', 'strength', 'badminton', 'climb', 'ski'] as Goal[])
        for (const level of ['new', 'much'] as Level[])
          for (const days of [2, 3, 4, 6]) for (const style of ['auto', 'parts', 'full', 'ppl'] as Style[]) for (const avoid of [undefined, ['knee'], ['shoulder']] as const) {
            if (!entries.size || (style === 'ppl' && days < 3)) continue
            const p = generate({ goal, gear: 'gym', have, level, days, style, parts: suggestedParts(days), time: 60, sleep: 'good', twice: true, weekdays: [], avoid: avoid && [...avoid] }, (n) => entries.get(n))
            for (const d of p.days) {
              expect(d.exercises.length, `${have} ${goal} ${days} ${style} ${avoid} ${d.name}`).toBeGreaterThanOrEqual(3)
              for (const e of d.exercises) {
                expect(canDo(e.id, have), `${e.name} with ${have}`).toBe(true)
                if (avoid) expect(hardOn(e.name, [...avoid]), e.name).toBe(false)
              }
            }
          }
  })
  it('prefers weights over bodyweight when there are some', () => {
    const wish = { gear: 'gym', level: 'some' } as const
    expect(choices('squat', { ...wish, have: ['dumbbell'] })[0]).toMatch(/Dumbbell/)
    expect(choices('row', { ...wish, have: ['band'] })[0]).toBe('Band Row')
    for (const slot of Object.keys(SLOTS)) expect(choices(slot, { ...wish, have: all }).length).toBeGreaterThan(0)
  })
})

describe('steps', () => {
  it('explains every exercise in both languages', () => {
    for (const e of catalog) {
      const [a, b] = [(stepsZh as Record<string, string[]>)[e.id], (stepsEn as Record<string, string[]>)[e.id]]
      expect(a.length, e.id).toBeGreaterThanOrEqual(4)
      expect(b, e.id).toHaveLength(a.length)
      expect(a.join('') + b.join('')).not.toMatch(/[{}[\]|/]\s|undefined/)
      expect(b.join('')).not.toMatch(/[\u4e00-\u9fff]/)
    }
  })
})

describe('steps with the model', () => {
  it('has a part of the movement for every step, inside the movement', () => {
    for (const e of catalog) {
      const parts = (play as Record<string, (number | number[])[]>)[e.id]
      expect(parts.length, e.id).toBe((stepsZh as Record<string, string[]>)[e.id].length)
      for (const p of parts) {
        const [a, b] = Array.isArray(p) ? p : [Math.max(0, p), e.frames - 1]
        expect(a >= 0 && a < b && b < e.frames, `${e.id} ${p}`).toBe(true)
      }
    }
  })
})

describe('English', () => {
  const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(`${dir}/${e.name}`) : e.name.endsWith('.ts') && e.name !== 'i18n.ts' ? [`${dir}/${e.name}`] : []))
  const root = new URL('../src', import.meta.url).pathname
  const table = english as Record<string, string>
  it('has every text of the site, with the same gaps', () => {
    const gaps = (s: string) => [...new Set([...s.matchAll(/\{(\d+)[|}]/g)].map((m) => m[1]))].sort().join()
    const keys = files(root).flatMap((f) => texts(readFileSync(f, 'utf8'), f).map(keyOf))
    expect(keys.length).toBeGreaterThan(1000)
    for (const k of keys) {
      expect(table[k], k).toBeDefined()
      expect(gaps(table[k]), k).toBe(gaps(k))
    }
    for (const f of foods) for (const k of [f.zh, f.group, ...f.portions.map((p) => p[0] as string)]) expect(table[k], k).toBeDefined()
  })
})

it('has tips of four parts in both languages for every exercise', () => {
  const [zh, en, of] = [tipsZh, tipsEn, tipsOf] as unknown as [Record<string, string[]>, Record<string, string[]>, Record<string, string>]
  expect(Object.keys(of).sort()).toEqual(Object.keys(stepsZh).sort())
  for (const kind of new Set(Object.values(of))) {
    expect([kind, zh[kind].length, en[kind].length]).toEqual([kind, 4, 4])
    for (const s of zh[kind]) expect(s.length, s).toBeLessThan(125)
    for (const s of en[kind]) expect(/[\u4e00-\u9fff]/.test(s), s).toBe(false)
  }
  expect(zh[of['captains-chair-knee-raise']][0]).toContain('腹横肌')
  expect(zh[of['dead-bug']][0]).toContain('把气吐完')
})
