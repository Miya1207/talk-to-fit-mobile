import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { kindOf, KINDS, look, second } from '../src/check/moves'
import type { Frame, Point } from '../src/check/rules'

const KEEP = [0, 11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]
type Film = { id: string; form: string; az: number; points: (number[][] | null)[] }
/** Points found in pictures of the 3D exercises of this site, filmed from the side (first) and from the front. */
const films: Film[] = JSON.parse(readFileSync(new URL('./moves.json', import.meta.url), 'utf8'))
const catalog: { id: string }[] = JSON.parse(readFileSync(new URL('../../docs/d/catalog.json', import.meta.url), 'utf8'))

const seen = (id: string, form: string, front = false, as = id) => {
  const film = films.find((f) => f.id === id && f.form === form && Math.abs(f.az) < 45 === front)!
  const one = film.points.map((q) => (q ? Object.assign(Array.from({ length: 33 }, (): Point => [0, 0, 0]), Object.fromEntries(KEEP.map((at, i) => [at, q[i]]))) : null)) as Frame['p'][]
  const frames = [0, 1, 2, 3].flatMap((n) => one.map((p, i) => ({ t: (n * one.length + i) * 0.2, p })))
  return look(frames, KINDS[kindOf(as)!], as)
}
const wrong = (r: ReturnType<typeof look>) => r.findings.filter((f) => f.state === 'bad').map((f) => f.id)

describe('exercises looked at with fixed rules', () => {
  it('knows only exercises of the library, each once', () => {
    const ids = Object.values(KINDS).flatMap((k) => k.ids)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.filter((id) => !catalog.some((e) => e.id === id))).toEqual([])
  })
  it('never calls a right form wrong', () => {
    for (const f of films.filter((x) => x.form === 'good')) expect([f.id, f.az, wrong(seen(f.id, 'good', Math.abs(f.az) < 45))]).toEqual([f.id, f.az, []])
  })
  it.each([
    ['bodyweight-squat', 'knees', true, 'knees'],
    ['push-up', 'sag', false, 'sag'],
    ['push-up', 'half', false, 'half'],
    ['front-plank-on-elbows', 'pike', false, 'pike'],
    ['band-glute-bridge', 'half', false, 'half'],
    ['sit-up', 'half', false, 'half'],
    ['barbell-romanian-deadlift', 'squat', false, 'squat'],
    ['standing-dumbbell-overhead-press', 'arch', false, 'arch'],
    ['chin-ups', 'half', true, 'half'],
    ['dumbbell-lateral-raise', 'high', true, 'high'],
    ['dumbbell-hammer-curl', 'swing', false, 'swing'],
    ['dumbbell-reverse-lunge', 'lean', false, 'lean'],
    ['jumping-jack', 'half', true, 'half'],
  ])('finds the mistake: %s, %s', (id, form, front, found) => expect(wrong(seen(id, form, front))).toContain(found))
  it('counts repetitions and seconds', () => {
    expect(seen('push-up', 'good').reps).toHaveLength(4)
    expect(seen('front-plank-on-elbows', 'good').held).toBeGreaterThan(9)
  })
  it('gives no verdict from the wrong side or on another exercise', () => {
    expect(seen('dumbbell-lateral-raise', 'good').trouble).toBe('angle')
    expect(seen('dumbbell-hammer-curl', 'good', true).trouble).toBe('angle')
    expect(seen('band-glute-bridge', 'good', true).trouble).not.toBeNull()
    expect(seen('push-up', 'good', false, 'bodyweight-squat').trouble).toBe('angle')
    expect(seen('bodyweight-squat', 'good', false, 'push-up').trouble).toBe('angle')
    expect(look([], KINDS.squat).trouble).toBe('nobody')
  })
  it('does not judge what looks the same when it is right', () => {
    expect(second('standing-dumbbell-overhead-press')).toBe(true)
    expect(second('dumbbell-seated-overhead-press')).toBe(false)
    expect(seen('dumbbell-seated-overhead-press', 'good').trouble).toBe('angle')
  })
})
