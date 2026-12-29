import { describe, expect, it } from 'vitest'
import clips from './bench.json'
import { judge, repsOf, slopes, toolOf, type Frame, type Point } from '../src/check/rules'

/** What the model saw in films of the 3D body of this site: 8 points for every picture, five pictures a second. */
const ORDER = [11, 12, 13, 14, 15, 16, 23, 24]
const film = (form: string, id: string, times = 4): Frame[] => {
  const clip = clips.find((c) => c.form === form && c.id === id && c.view !== 90)!
  return play(clip.frames as (Point[] | null)[], times)
}
const play = (list: (Point[] | null)[], times: number) =>
  Array.from({ length: times }).flatMap((_, k) =>
    list.map((few, i): Frame => ({ t: (k * list.length + i) * 0.2, p: few && Array.from({ length: 33 }, (_, n): Point => few[ORDER.indexOf(n)] ?? [0, 0, 0]) })),
  )
const ids = (form: string, id: string) => judge(film(form, id), toolOf(id), slopes(id)).findings.map((f) => f.id)

describe('films of a bench press', () => {
  it('counts, and tells a whole press from half of one', () => {
    const r = judge(film('good', 'barbell-bench-press'), 'bar')
    expect(r.trouble).toBeNull()
    expect(r.reps).toHaveLength(4)
    expect(r.findings.map((f) => f.id)).toContain('deep')
    for (const id of ['barbell-bench-press', 'barbell-incline-bench-press']) expect(ids('half', id).some((f) => f === 'shallow' || f === 'maybe'), id).toBe(true)
    for (const id of ['dumbbell-incline-bench-press', 'decline-barbell-bench-press']) expect(ids('good', id), id).toContain('deep')
  })
  it('sees when one hand is late', () => {
    expect(ids('lag0', 'dumbbell-bench-press')).toContain('even')
    const f = judge(film('lag12', 'dumbbell-bench-press'), 'free').findings.find((x) => x.id === 'lag')
    expect(f?.side).toBe('left')
  })
  it('does not judge what it cannot see', () => {
    const side = clips.find((c) => c.view === 90)!
    expect(judge(play(side.frames as (Point[] | null)[], 3), 'bar').trouble).toBeTruthy()
    expect(judge(play([null, null, null, null], 5), 'bar')).toMatchObject({ trouble: 'nobody', findings: [] })
    expect(judge([], 'bar').trouble).toBe('nobody')
    const good = film('good', 'barbell-bench-press')
    expect(judge(good.map((f) => ({ ...f, p: f.p && f.p.map(([x, y]): Point => [x, y, 0.3]) })), 'bar').trouble).toBe('unsure')
    expect(judge(good.map((f) => ({ ...f, p: good[0].p })), 'bar').trouble).toBe('still')
  })
  it('finds the repetitions that get worse', () => {
    const wave = (low: number[], top = 1) => low.flatMap((l) => [top, top, 0.7, 0.35, l, l, 0.4, 0.75, top]).map((v, i) => ({ t: i / 5, v }))
    expect(repsOf(wave([0, 0, 0, 0]))).toHaveLength(4)
    expect(repsOf(wave([0, 0.05, 0.1])).map((r) => r.bottom.toFixed(2))).toEqual(['0.00', '0.05', '0.10'])
    expect(repsOf([1, 0.95, 0.9, 0.95, 1, 0.92, 1].map((v, i) => ({ t: i / 5, v })))).toHaveLength(0)
    expect(repsOf([])).toHaveLength(0)
  })
})
