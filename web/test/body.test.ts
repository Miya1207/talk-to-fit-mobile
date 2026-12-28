import { describe, expect, it } from 'vitest'
import catalog from '../../docs/d/catalog.json'
import zh from '../src/zh.json'
import { feel, FELT, FLAGS, flagsFor, GENTLE, hardOn, levelOf, loadLimits, reasons, SITES, type Report, type Site } from '../src/body/pain'
import { allowed, prompt, readBody, readPlan, type Entry, type Facts } from '../src/coach/plan'
import { loadTaken, steady, SUPPLEMENTS } from '../src/diet/supplements'
import { EVIDENCE, PAPERS } from '../src/plan/evidence'
import { generate, isSport, minutes, SLOTS, SPORT, sportDays, SPORTS, suggestedParts, type Gear, type Goal, type Level, type Wish } from '../src/plan/generate'
import { loadMe, rulesFor, type Condition, type Me } from '../src/me/rules'
import { isBodyweight, spare } from '../src/plan/training'
import { clashes } from '../src/plan/recovery'
import { coverage, ENOUGH, GROUPS, POWER, weekly, type Group } from '../src/plan/volume'

const zhOf = (s: string) => (zh as Record<string, string>)[s] ?? s
const all = new Map<string, Entry>(catalog.map((e) => [e.name, { id: e.id, name: zhOf(e.name), english: e.name, mistakes: e.mistakes, muscles: e.muscles.map((m) => ({ name: zhOf(m.name), english: m.name, share: m.share })) }]))
const byId = new Map([...all.values()].map((e) => [e.id, e]))
const find = (id: string) => byId.get(id)
const base: Wish = { goal: 'muscle', gear: 'gym', level: 'some', days: 3, style: 'auto', parts: suggestedParts(3), time: 60, sleep: 'good', twice: true, weekdays: [] }
const make = (w: Partial<Wish>) => generate({ ...base, ...w, parts: suggestedParts(w.days ?? 3) }, (n) => all.get(n), undefined, 1)
const report: Report = { site: 'knee', type: 'dull', when: 'move', score: 2, since: 'today', flags: [] }

describe('pain', () => {
  it('sends serious signs to a doctor, whatever else is said', () => {
    for (const site of Object.keys(SITES) as Site[]) for (const f of flagsFor(site)) expect(levelOf({ ...report, site, score: 0, flags: [f.id] })).toBe(f.level)
    expect(flagsFor('chest').map((f) => f.id)).toContain('heart')
    expect(flagsFor('lowback').map((f) => f.id)).toContain('cauda')
    expect(levelOf(report)).toBe('watch')
    expect(levelOf({ ...report, type: 'sharp' })).toBe('change')
    expect(levelOf({ ...report, score: 5 })).toBe('change')
    expect(levelOf({ ...report, score: 8 })).toBe('doctor')
    expect(levelOf({ ...report, since: 'weeks' })).toBe('doctor')
    expect(levelOf({ ...report, site: 'chest', when: 'always' })).toBe('doctor')
    expect(new Set(FLAGS.map((f) => f.id)).size).toBe(FLAGS.length)
  })
  it('has a reason for every place, and for every place where a muscle may be felt', () => {
    for (const site of Object.keys(SITES) as Site[]) for (const e of ['', 'Barbell Squat', 'Lat Pulldown', 'Dumbbell Curl']) expect(reasons(site, e).length, `${site} ${e}`).toBeGreaterThan(0)
    const names = new Set(catalog.flatMap((e) => e.muscles.map((m) => m.name)))
    for (const k of Object.keys(FELT)) if (k !== 'none') expect(names.has(k), k).toBe(true)
    const row = all.get('Lat Pulldown')!
    expect(feel(row.english, row.muscles, 'Lats').kind).toBe('main')
    expect(feel(row.english, row.muscles, 'Biceps')).toMatchObject({ kind: 'helper' })
    expect(feel(row.english, row.muscles, 'Biceps').tips.length).toBeGreaterThan(0)
    expect(feel(row.english, row.muscles, 'Quads').kind).toBe('other')
  })
  it('leaves out what loads a sore place, and still fills the days', () => {
    for (const n of Object.values(GENTLE).flat()) expect(all.has(n), n).toBe(true)
    for (const site of Object.keys(SITES) as Site[]) for (const gear of ['gym', 'dumbbell', 'body'] as Gear[]) for (const goal of ['muscle', 'jump', 'ball'] as Goal[]) for (const days of [2, 3, 4]) {
      const p = make({ avoid: [site], gear, goal, days })
      for (const d of p.days) {
        expect(d.exercises.length, `${site} ${gear} ${goal} ${d.name}`).toBeGreaterThanOrEqual(3)
        for (const e of d.exercises) {
          expect(hardOn(find(e.id)!.english, [site]), `${site} ${find(e.id)!.english}`).toBe(false)
          if (gear === 'body') expect(isBodyweight(find(e.id)!.english), find(e.id)!.english).toBe(true)
        }
      }
    }
  })
  it('never brings back the exercise that hurts, even a gentle one', () => {
    for (const [site, name] of [['knee', 'Machine Leg Press'], ['shoulder', 'Machine Chest Press'], ['lowback', 'Machine Seated Cable Row']] as [Site, string][]) {
      const wish = { avoid: [site], hurt: [name] }
      for (const goal of ['muscle', 'badminton', 'cycle'] as Goal[]) for (const days of [2, 3, 4]) {
        const p = make({ ...wish, goal, days })
        for (const d of p.days) {
          expect(d.exercises.length, `${name} ${goal} ${d.name}`).toBeGreaterThanOrEqual(3)
          for (const e of d.exercises) expect(find(e.id)!.english).not.toBe(name)
        }
        for (const { entry } of allowed({ ...base, ...wish, goal }, all).values()) expect(entry.english).not.toBe(name)
      }
    }
    expect(loadLimits('[{"site":"knee","since":"a","asked":"a","score":5,"moves":[1],"changed":[]}]')).toEqual([])
  })
  it('reads only sound notes about pain', () => {
    expect(loadLimits('nonsense')).toEqual([])
    expect(loadLimits('[{"site":"moon"}]')).toEqual([])
    expect(loadLimits('[{"site":"knee","since":"2026-12-28","asked":"2026-12-28","score":4,"changed":[]}]')).toHaveLength(1)
  })
})

describe('sports', () => {
  it('trains what each sport needs twice, power first, and keeps the number of jumps low', () => {
    for (const goal of SPORTS) for (const gear of ['gym', 'dumbbell', 'body'] as Gear[]) for (const level of ['new', 'some', 'much'] as Level[]) for (const days of sportDays(goal)) for (const play of [1, 5] as const) {
      const p = make({ goal, gear, level, days, play })
      const at = `${goal} ${gear} ${level} ${days} ${play}`
      expect(p.days, at).toHaveLength(days)
      const jumps = p.days.map((d) => d.exercises.filter((e) => ['jump', 'hop', 'bound', 'land'].includes(e.slot)).reduce((n, e) => n + e.maxSets * e.repMax, 0))
      expect(Math.max(...jumps), at).toBeLessThanOrEqual(80)
      if (gear !== 'body') for (const c of coverage(p, find)) if (SPORT[goal].focus.includes(c.group)) expect(c.days, `${at} ${c.group}`).toBeGreaterThanOrEqual(2)
      for (const d of p.days) {
        if (d.exercises.some((e) => POWER.has(e.slot))) expect(POWER.has(d.exercises[0].slot), `${at} ${d.name}`).toBe(true)
        if (level === 'new') expect(d.exercises.some((e) => e.slot === 'clean')).toBe(false)
        expect(d.exercises.length, `${at} ${d.name}`).toBeGreaterThanOrEqual(4)
        expect(minutes(d.exercises, (e) => e.maxSets), `${at} ${d.name}`).toBeLessThanOrEqual(65)
        for (const g of Object.keys(GROUPS) as Group[]) expect(weekly([d], g, 'maxSets', find), `${at} ${g}`).toBeLessThanOrEqual(ENOUGH)
        if (gear === 'body') for (const e of d.exercises) expect(isBodyweight(find(e.id)!.english), find(e.id)!.english).toBe(true)
        if (gear === 'dumbbell') for (const e of d.exercises) expect(/barbell|machine|cable|smith/i.test(find(e.id)!.english), find(e.id)!.english).toBe(false)
      }
      expect(clashes(p.days, p.weekdays!, find, 3, 'normal').filter((c) => ['quad', 'ham', 'glute', ...(days < 4 ? ['back'] : [])].includes(c.group)), at).toEqual([])
    }
    expect(isSport('muscle')).toBe(false)
  })
  it('says how sure it is, with sources', () => {
    for (const [id, s] of Object.entries(SPORT)) {
      const { moves, effects } = EVIDENCE[id as keyof typeof EVIDENCE]
      for (const list of [moves, effects]) expect(list.length, id).toBeGreaterThan(0)
      for (const [, , papers] of [...moves, ...effects]) {
        expect(papers.length, id).toBeGreaterThan(0)
        for (const p of papers) expect(PAPERS[p][1]).toMatch(/^https:/)
      }
      for (const slot of `${s.a[1]} ${s.b[1]}`.split(' ')) expect(SLOTS[slot], slot).toBeDefined()
    }
  })
})

describe('the assistant', () => {
  const list = allowed(base, all)
  const facts: Facts = { wish: base, pace: 'normal', limits: [], taken: { creatine: '2026-12-01' }, body: null, sessions: [], now: null, note: '周末打球', answers: [], notes: [] }
  const day = (exercises: unknown[]) => ({ name: '一天', exercises })
  const good = ['machine-leg-press', 'barbell-bench-press', 'machine-seated-cable-row', 'seated-leg-curl'].map((id) => ({ id, sets: 3, setsLast: 4, repMin: 6, repMax: 10, rest: 120 }))
  it('is told the limits, and only offered fitting exercises', () => {
    const text = prompt(facts, list)
    expect(text).toContain('周末打球')
    expect(text).toContain('正好 3 个训练日')
    expect(text.length).toBeLessThan(9000)
    for (const [id] of list) expect(byId.has(id)).toBe(true)
    const hurt = allowed({ ...base, avoid: ['knee'] }, all)
    for (const { entry } of hurt.values()) expect(hardOn(entry.english, ['knee'])).toBe(false)
  })
  it('sends nothing about the body when the person says no', () => {
    const text = prompt({ ...facts, note: '', taken: {}, private: true }, list)
    expect(text).not.toMatch(/睡眠|补剂：|岁|公斤|身体情况/)
  })
  it('keeps a stranger inside the rules', () => {
    for (const g of good) expect(list.has(g.id), g.id).toBe(true)
    const wild = [{ id: 'barbell-bench-press', sets: 50, setsLast: 90, repMin: -3, repMax: 999, rest: 1 }, { id: '<img src=x onerror=alert(1)>', sets: 3 }, { id: 'dumbbell-bench-press', sets: 9 }, { id: 'cable-pec-fly', sets: 9 }, { id: 'push-up', sets: 9 }, ...good]
    const d = readPlan('好的```json\n' + JSON.stringify({ days: [day(wild), day(good), day(good)], why: ['a', 5, 'b'], ask: ['q1', 'q2', 'q3', 'q4'] }) + '```', base, list, 'normal', 1)
    expect(d.ask).toHaveLength(3)
    expect(d.why).toEqual(['a', 'b'])
    expect(d.fixed.length).toBe(2)
    for (const x of d.program.days) {
      expect(minutes(x.exercises, (e) => e.maxSets)).toBeLessThanOrEqual(65)
      for (const g of Object.keys(GROUPS) as Group[]) expect(weekly([x], g, 'maxSets', find)).toBeLessThanOrEqual(ENOUGH)
      for (const e of x.exercises) expect(e.startSets >= 1 && e.startSets <= e.maxSets && e.maxSets <= 6 && e.repMin >= 1 && e.repMin < e.repMax && e.repMax <= 30 && e.rest >= 45 && list.has(e.id)).toBe(true)
    }
    for (const bad of ['', '{}', '{"days":[]}', '{"days":[1,2,3]}', JSON.stringify({ days: [day(good)] })]) expect(() => readPlan(bad, base, list, 'normal')).toThrow()
  })
  it('reads advice about the body as plain text', () => {
    expect(readBody('{"maybe":["a"],"try":["b"],"ask":[],"doctor":"c"}')).toMatchObject({ maybe: ['a'], doctor: 'c' })
    expect(() => readBody('{"maybe":[]}')).toThrow()
  })
})

describe('who trains', () => {
  const man: Me = { sex: 'male', age: 25, height: 175, weight: 70, active: 'some', sleep: 'good', conditions: [], old: [], cleared: false }
  const wishOf = (m: Me, w: Partial<Wish> = {}) => {
    const r = rulesFor(m)
    return make({ ...w, level: r.level ?? w.level ?? 'some', soft: r.soft, calm: r.calm, light: r.light, careful: r.careful, minRep: r.minRep })
  }
  it('lets a doctor decide first', () => {
    expect(rulesFor(man)).toMatchObject({ stop: null, notes: [], calm: false })
    for (const c of ['heart', 'highpressure', 'eyes', 'kidney', 'bones', 'surgery'] as Condition[]) {
      expect(rulesFor({ ...man, conditions: [c] }).stop, c).toMatchObject({ can: true })
      const ok = rulesFor({ ...man, conditions: [c], cleared: true })
      expect(ok).toMatchObject({ stop: null, calm: true, careful: true, light: true })
    }
    for (const c of ['symptoms', 'pregnant'] as Condition[]) expect(rulesFor({ ...man, sex: 'female', conditions: [c], cleared: true }).stop, c).toMatchObject({ can: false })
    expect(rulesFor({ ...man, age: 11, cleared: true }).stop).toMatchObject({ can: false })
    expect(rulesFor({ ...man, conditions: ['diabetes'], active: 'none' }).stop).toMatchObject({ can: true })
    expect(rulesFor({ ...man, conditions: ['pressure'] }).stop).toBeNull()
  })
  it('never offers fat loss to people it could harm', () => {
    for (const m of [{ ...man, age: 16 }, { ...man, weight: 50 }, { ...man, conditions: ['eating'] as Condition[] }, { ...man, sex: 'female' as const, conditions: ['noperiod'] as Condition[] }]) expect(rulesFor(m).noFat).toBe(true)
  })
  it('keeps young and careful people away from jumps, few repetitions and many sets', () => {
    for (const m of [{ ...man, age: 15 }, { ...man, conditions: ['pressure'] as Condition[] }, { ...man, age: 70 }]) for (const goal of ['strength', 'jump', 'football', 'muscle'] as Goal[]) for (const gear of ['gym', 'dumbbell', 'body'] as Gear[]) {
      const p = wishOf(m, { goal, gear, days: 3 })
      expect(spare(p, 6)).toBe(3)
      for (const d of p.days) {
        expect(d.exercises.length, `${m.age} ${goal} ${gear} ${d.name}`).toBeGreaterThanOrEqual(3)
        for (const e of d.exercises) {
          expect(POWER.has(e.slot)).toBe(false)
          expect(e.repMin, `${e.name}`).toBeGreaterThanOrEqual(8)
          if (m.age < 18) expect(e.maxSets).toBeLessThanOrEqual(3)
        }
      }
    }
  })
  it('starts with gentle exercises after an old injury', () => {
    const p = wishOf({ ...man, old: ['knee'] })
    expect(hardOn(find(p.days[0].exercises[0].id)!.english, ['knee'])).toBe(false)
  })
  it('reads only sound answers', () => {
    expect(loadMe('no')).toBeNull()
    expect(loadMe('{"sex":"male","age":200}')).toBeNull()
    expect(loadMe('{"sex":"male","age":20,"height":9,"conditions":["moon","heart"],"cleared":"yes"}')).toMatchObject({ height: null, conditions: ['heart'], cleared: false, active: 'some' })
  })
})

describe('supplements', () => {
  it('never promises a faster recovery', () => {
    for (const s of Object.values(SUPPLEMENTS)) expect(s.recovery.length).toBeGreaterThan(5)
    expect(SUPPLEMENTS.drugs.dose).toBeUndefined()
    expect(loadTaken('{"creatine":"2026-12-01","moon":"2026-12-01","caffeine":5}')).toEqual({ creatine: '2026-12-01' })
    expect(loadTaken('no')).toEqual({})
  })
  it('leaves out the weights while creatine fills with water', () => {
    const w = ['2026-11-28', '2026-12-05', '2026-12-12', '2026-12-20'].map((date) => ({ date }))
    expect(steady(w, { creatine: '2026-12-01' }, '2026-12-28')).toHaveLength(2)
    expect(steady(w, { creatine: '2026-06-01' }, '2026-12-28')).toHaveLength(4)
    expect(steady(w, {}, '2026-12-28')).toHaveLength(4)
  })
})
