import type { ExerciseLog, Session, SetLog } from './db'
import { breakAfter, goalOf, partner, upNext } from './methods'
import { bestSet, estimated1RM } from './progression'
import { between, local } from './recovery'
import { lang, locale } from '../i18n'

/** Company while training: what to say comes from the log, by fixed rules. */

const count = (e: Pick<ExerciseLog, 'sets'>) => e.sets.filter((s) => s.done).length
export const doneSets = (s: Session) => s.exercises.reduce((n, e) => n + count(e), 0)
export const allSets = (s: Session) => s.exercises.reduce((n, e) => n + e.sets.length, 0)

/** The first words of a workout. */
export function welcome(s: Session, before: Session[], now: Date) {
  const hour = now.getHours()
  const hello = hour < 5 ? '这么晚还来练' : hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好'
  const last = before.filter((x) => x.finished && x.id !== s.id).map((x) => local(x.date)).sort().at(-1)
  if (!last) return `${hello}！第一次训练，重量宁可轻一点，先把动作做对。`
  const days = between(last, local(now.toISOString()))
  if (days >= 10) return `${hello}！隔了 ${days} 天，欢迎回来。今天先用轻一点的重量找感觉。`
  if (s.check && (s.check.sleep > 0 || s.check.energy > 0)) return `${hello}！今天状态一般也来了，慢慢做，少做一点也算数。`
  return `${hello}！上次练是${days === 0 ? '今天' : days === 1 ? '昨天' : ` ${days} 天前`}，准备好就开始第一组。`
}

const better = (now: SetLog, then: SetLog | undefined, unit?: 'sec') => {
  if (!then?.done || now.reps === null || then.reps === null) return ''
  const [a, b] = [now.weight ?? 0, then.weight ?? 0]
  if (a > b && now.reps >= then.reps) return `比上次重 ${Math.round((a - b) * 10) / 10} 公斤`
  if (a === b && now.reps > then.reps) return unit ? `比上次多 ${now.reps - then.reps} 秒` : `比上次多 ${now.reps - then.reps} 次`
  return ''
}

/** What to say after a set. */
export function cheer(s: Session, index: number, n: number) {
  const e = s.exercises[index]
  const [done, all] = [doneSets(s), allSets(s)]
  if (done === all) return '全部做完了，今天很棒！点下面的“完成训练”。'
  const more = e.sets[n].drop ? '' : better(e.sets[n], e.previous[n], e.unit)
  const following = upNext(s)!
  if (breakAfter(s, e) === 0) {
    const drop = following === e && e.sets.find((x) => !x.done)
    if (drop) return `先别休息，马上减到${drop.weight ? ` ${drop.weight} 公斤` : '更轻的重量'}，接着做到还剩 1 次左右。`
    if (following === partner(s.exercises, e)) return `${more ? `${more}！` : ''}先别休息，接着做「${following.name}」。`
  }
  if (count(e) === e.sets.length) {
    return `${more ? `${more}！` : ''}「${e.name}」完成，下一个是「${following.name}」。`
  }
  if (more) return `${more}，做得好！`
  if (done === Math.ceil(all / 2)) return '已经过半了，保持这个节奏。'
  const left = e.sets.length - count(e)
  if (left === 1) return '这个动作还剩最后 1 组。'
  return [`第 ${n + 1} 组完成，喘口气。`, '稳，下一组还是这个感觉。', '不错，休息时喝口水。'][done % 3]
}

/** The next set, for the break. */
export function nextUp(s: Session) {
  const e = upNext(s)
  if (!e) return ''
  const n = e.sets.findIndex((x) => !x.done)
  const { weight } = e.sets[n]
  const goal = e.unit ? `${e.targetReps} 秒` : `${goalOf(e, e.sets[n])} 次`
  if (e.sets[n].drop) return `${e.name} 递减组，${weight ? `${weight} 公斤，` : ''}约 ${goal}`
  return `${e.name} 第 ${n + 1} 组，${weight ? `${weight} 公斤，` : ''}${goal}`
}

/** The end of a workout: only what is in the log. */
export function summary(s: Session, before: Session[], now: Date) {
  const minutes = Math.round((now.getTime() - Date.parse(s.date)) / 60_000)
  const kilos = Math.round(s.exercises.reduce((sum, e) => sum + e.sets.reduce((x, set) => x + (set.done ? (set.weight ?? 0) * (set.reps ?? 0) : 0), 0), 0))
  const others = before.filter((x) => x.finished && x.id !== s.id)
  const today = local(now.toISOString())
  const week = others.filter((x) => between(local(x.date), today) < 7).length + 1
  const gains = s.exercises.flatMap((e) => {
    const [a, b] = [bestSet(e.sets), bestSet(e.previous)]
    if (!a || !b) return []
    if ((a.weight ?? 0) > 0 && (b.weight ?? 0) > 0) return estimated1RM(a) > estimated1RM(b) + 0.01 ? [`${e.name}：${b.weight} 公斤 × ${b.reps} → ${a.weight} 公斤 × ${a.reps}`] : []
    const [x, y] = [e.sets, e.previous].map((l) => Math.max(...l.filter((q) => q.done).map((q) => q.reps ?? 0)))
    return x > y ? [e.unit ? `${e.name}：${y} 秒 → ${x} 秒` : `${e.name}：${y} 次 → ${x} 次`] : []
  })
  return {
    total: others.length + 1,
    lines: [`做了 ${doneSets(s)} 组${kilos ? `，一共举起 ${kilos.toLocaleString(locale)} 公斤` : ''}${minutes >= 5 && minutes <= 180 ? `，用了 ${minutes} 分钟` : ''}。`, `这是你的第 ${others.length + 1} 次训练，最近 7 天练了 ${week} 次。`],
    gains: gains.slice(0, 4),
  }
}

/** The phone's own voice. Works without a network on most phones. */
export function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const words = new SpeechSynthesisUtterance(text.replace(/[「」“”]/g, ' '))
  words.lang = lang === 'en' ? 'en-US' : 'zh-CN'
  speechSynthesis.speak(words)
}
