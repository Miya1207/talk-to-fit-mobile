import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { join, matcher, readPlan, slotOf, type Known } from '../src/plan/own'
import { CARDIO, cardioDays, cardioFor, cardioMinutes, freeDay, kindsFor } from '../src/plan/cardio'
import { SLOTS } from '../src/plan/generate'
import zh from '../src/zh.json'

const names = zh as Record<string, string>
const catalog = JSON.parse(readFileSync(new URL('../../docs/d/catalog.json', import.meta.url), 'utf8')) as { id: string; name: string; muscles: { name: string; share: number }[] }[]
const entries: Known[] = catalog.map((e) => ({ id: e.id, english: e.name, name: names[e.name], muscles: e.muscles.map((m) => ({ english: m.name, share: m.share })) }))
const match = matcher(entries)
const read = (text: string) => readPlan(text, match)
const short = (text: string) => read(text).days.map((d) => d.moves.map((m) => `${entries.find((e) => e.id === m.id)?.english ?? `? ${m.text}`} ${m.sets}x${m.min}${m.max > m.min ? `-${m.max}` : ''}${m.unit ?? ''}${m.side ? ' each' : ''} r${m.rest}`))

/** What the reader makes of the first screenshot that somebody sent, wrong letters and all. */
const SCREENSHOT = `13:38 六HH7 用
《 DS 版 臂 肌 训 练 乌
2 组
运 动
弹 力 带 臂 桥
0:45
弹 力 带 臂 桥 12 次
恢 复
0:15
休 息 15 秒
运 动
弹 力 带 蚌 谢 式
0:30
蚌 式 左 12 次
运 动
弹 力 带 蚌 训 式
0:30
蚌 式 右 12 次
恢 复
0:15
休 息 15 秘
运 动
弹 力 带 侧 卧 举 腿
0:30
侧 卧 抬 腿 左 12 次
运 动
弹 力 带 侧 卧 举 腿
0:30
们 |EE 人 AR- 六 1D、\\ 症`

describe('own plans', () => {
  it('reads the screenshot of a watch app', () => {
    const r = read(SCREENSHOT)
    expect(short(SCREENSHOT)).toEqual([['Band Glute Bridge 2x12 r15', 'Banded Clamshell 2x12 each r15', 'Bodyweight Hip Abduction 2x12 each r60']])
    expect(r.days[0].name).toBe('DS版臀肌训练')
    expect(r.days[0].moves.map((m) => m.sure)).toEqual([true, true, false])
  })
  it('reads the usual ways of writing', () => {
    expect(short('卧推 4x10')).toEqual([['Barbell Bench Press 4x10 r60']])
    expect(short('1. 杠铃卧推 60kg 4组×8-12次 休息90秒\n2、上斜哑铃卧推 3组12次\n3) 绳索夹胸：15次x3组')).toEqual([['Barbell Bench Press 4x8-12 r90', 'Dumbbell Incline Bench Press 3x12 r60', 'Cable Pec Fly 3x15 r60']])
    expect(short('平板支撑 3组 45秒\n侧平板支撑 每侧30秒 2组')).toEqual([['Front Plank on Elbows 3x45sec r60', 'Elbow Side Plank 2x30sec each r60']])
    expect(short('卧推\n4组\n12次\n深蹲\n5组\n5次')).toEqual([['Barbell Bench Press 4x12 r60', 'Barbell Squat 5x5 r60']])
    expect(short('俯卧撑 3组力竭\n哑铃侧平举 3x15 递减组')).toEqual([['Push Up 3x8-12 r60', 'Dumbbell Lateral Raise 3x15 r60']])
    expect(short('高位下拉 4 12\n坐姿划船 3 10-12')).toEqual([['Lat Pulldown 4x12 r60', 'Machine Seated Cable Row 3x10-12 r60']])
    expect(short('Squat 5x5\nBench press 3 sets of 8-10 reps\nPlank 3 x 60s rest 45s')).toEqual([['Barbell Squat 5x5 r60', 'Barbell Bench Press 3x8-10 r60', 'Front Plank on Elbows 3x60sec r45']])
  })
  it('reads several days', () => {
    const r = read('周一 胸\n卧推 4x10、哑铃飞鸟3x12\n周三：休息\n周四 背：引体向上 4组8次，高位下拉 3组12次\n第3天 腿\n深蹲 5x5')
    expect(r.days.map((d) => [d.name, d.weekday, d.moves.length])).toEqual([['胸', 1, 2], ['背', 4, 2], ['腿', null, 1]])
  })
  it('asks instead of guessing', () => {
    const r = read('太空漫步 3x12\n今天天气不错')
    expect(r.days[0].moves).toHaveLength(1)
    expect(r.days[0].moves[0].sure).toBe(false)
    expect(r.left).toEqual(['今天天气不错'])
    expect(read('').days).toEqual([])
    expect(read('随便写点什么\n没有动作').days).toEqual([])
  })
  it('knows every name of the library', () => {
    for (const e of entries) for (const text of [e.name, e.english]) {
      const m = match(text)
      expect(entries.find((x) => x.id === m.options[0])![text === e.name ? 'name' : 'english'], text).toBe(text)
      expect(m.sure, text).toBe(true)
    }
    for (const e of entries) expect(slotOf(e) in SLOTS, e.english).toBe(true)
  })
  it('puts pictures of a long page together', () => {
    const a = '13:38\n臀肌训练\n臀桥 3x12\n深蹲 3x10\n卧推 3x8'
    const b = '13:39\n臀肌训练\n深蹲 3x10\n卧推 3x8\n硬拉 3x5'
    expect(short(join([a, b]))).toEqual([['Glute Bridge 3x12 r60', 'Barbell Squat 3x10 r60', 'Barbell Bench Press 3x8 r60', 'Barbell Deadlift 3x5 r60']])
  })
})

describe('endurance', () => {
  it('goes on rest days first and leaves one day free', () => {
    for (const [lifting, times] of [[[1, 3, 5], 2], [[1, 3, 5], 3], [[1, 3, 5], 5], [[1, 2, 4, 5], 3], [[1, 2, 3, 4, 5, 6], 2], [[1], 5]] as [number[], number][]) {
      const days = cardioDays(lifting, times)
      expect(new Set(days).size, `${lifting}/${times}`).toBe(times)
      expect(new Set([...lifting, ...days]).size, `${lifting}/${times}`).toBeLessThanOrEqual(6)
    }
    expect(cardioDays([1, 3, 5], 3).filter((d) => ![1, 3, 5].includes(d))).toHaveLength(3)
  })
  it('finds a free day', () => {
    expect([freeDay([]), freeDay([4]), freeDay([1, 4])]).toEqual([1, 1, 6])
    const all: number[] = []
    while (all.length < 7) all.push(freeDay(all))
    expect(new Set(all).size).toBe(7)
  })
  it('grows to what health guidelines ask', () => {
    const c = cardioFor({ times: 3, kind: 'walk' }, [1, 3, 5], 'some')!
    expect([1, 2, 3, 4, 5, 6].map((w) => cardioMinutes(c, w, 6))).toEqual([20, 25, 30, 40, 45, 50])
    expect(cardioFor({ times: 0, kind: 'walk' }, [1], 'some')).toBeUndefined()
    expect(kindsFor(false, ['knee'])).not.toContain('run')
    for (const k of Object.values(CARDIO)) expect(entries.some((e) => e.id === k.id), k.id).toBe(true)
  })
  it('reads endurance in a written plan', () => {
    expect(short('卧推 4x10\n快走 30分钟')).toEqual([['Barbell Bench Press 4x10 r60', 'Incline Treadmill Walk 1x1800sec r0']])
  })
})
