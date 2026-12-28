import { SITES, type Site } from '../body/pain'

/** What a person tells about themselves before anything is planned. It stays on the phone. */
export interface Me {
  sex: 'male' | 'female'
  age: number
  /** Height in cm and weight in kg may stay empty. */
  height: number | null
  weight: number | null
  /** Exercise over the last three months. */
  active: 'none' | 'some' | 'much'
  sleep: 'good' | 'poor'
  conditions: Condition[]
  /** Places that were hurt before and are fine now. */
  old: Site[]
  /** A doctor said that exercise is fine. */
  cleared: boolean
}
export type Condition = 'symptoms' | 'heart' | 'pressure' | 'highpressure' | 'diabetes' | 'eyes' | 'kidney' | 'bones' | 'surgery' | 'pregnant' | 'noperiod' | 'eating'
export const CONDITIONS: Record<Condition, { text: string; only?: 'female' }> = {
  symptoms: { text: '活动时胸口疼或闷、头晕、快晕倒，或喘得不正常' },
  heart: { text: '心脏病、中风，或装了起搏器' },
  pressure: { text: '高血压，吃药或复查后控制得不错' },
  highpressure: { text: '高血压，没控制好，或很久没量' },
  diabetes: { text: '糖尿病' },
  eyes: { text: '糖尿病或高度近视引起的眼底病变' },
  kidney: { text: '肾病' },
  bones: { text: '骨质疏松' },
  surgery: { text: '最近 3 个月做过手术、骨折，或有其他严重疾病' },
  pregnant: { text: '怀孕，或生完不到半年', only: 'female' },
  noperiod: { text: '月经停了 3 个月以上（不是怀孕或绝经）', only: 'female' },
  eating: { text: '有或曾经有进食障碍，比如过度节食、暴食、催吐' },
}

/** How the plan changes for this person. */
export interface Rules {
  /** No plan until a doctor agrees, or no plan at all. */
  stop: { text: string; can: boolean } | null
  /** No jumps and no fast lifts. */
  calm: boolean
  /** Fewer sets, for people who start or should be careful. */
  light: boolean
  /** More repetitions in reserve, and never near failure. */
  careful: boolean
  minRep: number
  most: number
  level: 'new' | null
  /** Losing fat is not offered. */
  noFat: boolean
  soft: Site[]
  /** What changed and why, for the person to read. */
  notes: string[]
}

export function rulesFor(me: Me): Rules {
  const has = (c: Condition) => me.conditions.includes(c)
  const r: Rules = { stop: null, calm: false, light: false, careful: false, minRep: 0, most: 6, level: null, noFat: false, soft: me.old, notes: [] }
  const bmi = me.height && me.weight ? me.weight / (me.height / 100) ** 2 : null

  if (has('symptoms')) r.stop = { text: '活动时有这些感觉，请先停下运动，去看医生。查清楚、医生同意之后再开始练。', can: false }
  else if (me.age < 13) r.stop = { text: '13 岁以下请在教练或体育老师当面指导下练，先学动作和玩各种运动，这里不出计划。', can: false }
  else if (has('pregnant')) r.stop = { text: '怀孕和产后可以做力量训练，但要先让产科医生排除不适合运动的情况，再找懂孕产的教练当面安排。这里不出计划。', can: false }
  else if (has('heart') || has('highpressure') || has('eyes') || has('surgery') || has('kidney') || has('bones')) r.stop = { text: '你的情况需要先问医生：能不能做力量训练，有没有要避开的动作和重量。', can: true }
  else if (has('diabetes') && me.active === 'none') r.stop = { text: '有糖尿病、最近又没怎么运动，开始之前先问一下医生。', can: true }
  if (r.stop?.can && me.cleared) r.stop = null

  if (has('heart') || has('highpressure') || has('pressure') || has('eyes') || has('kidney') || has('bones') || has('surgery')) {
    r.calm = r.careful = r.light = true
    r.minRep = 10
    r.notes.push('重量用中低强度，每组至少 10 次，留 3 次以上余力，不安排跳跃。用力时呼气，千万不要憋气。练完慢慢走 5–10 分钟再停。')
  }
  if (has('diabetes')) {
    r.careful = true
    r.minRep = Math.max(r.minRep, 8)
    r.notes.push('练前练后都测一下血糖，身边备着糖或果汁。用胰岛素或促泌剂的话，怎么调整药和加餐，请问医生。')
  }
  if (has('bones')) r.notes.push('先不做卷腹、弯腰拉起和跳跃，减少脊柱受压的风险。')
  if (me.age < 18) {
    r.calm = r.light = r.careful = true
    r.minRep = Math.max(r.minRep, 8)
    r.most = 3
    r.level = 'new'
    r.noFat = true
    r.notes.push('还没成年：每周最多 3 天，每组 8 次以上，不试最大重量，也不做快速抓举高翻。练力量不会让人长不高，受伤多半是因为动作不对、太重或没人看着，所以请让教练或家长在旁边。')
  } else if (me.age >= 60) {
    r.careful = true
    r.minRep = Math.max(r.minRep, 8)
    r.calm ||= me.active !== 'much'
    r.notes.push(`先从能轻松做 10–12 次的重量开始，再慢慢加。每个动作 2–3 组${r.calm ? '，先不安排跳跃' : ''}。每天扶着墙练单脚站，左右各 30 秒，帮助防摔倒。`)
  }
  if (me.active === 'none') {
    r.level = 'new'
    r.light ||= me.age >= 40
    r.calm ||= me.age >= 40
    r.notes.push('最近没怎么运动，所以先按新手安排，第一周宁可觉得太轻。几周后练顺了，再回来改。')
  }
  if (bmi !== null && bmi >= 30) {
    r.calm = true
    r.notes.push('先不安排跳跃，减少膝盖和脚踝的冲击。想加有氧，可以先选快走、骑车、椭圆机或游泳。')
  }
  if (bmi !== null && bmi < 18.5) {
    r.noFat = true
    r.notes.push('体重偏轻，不建议减脂。先增肌、吃够；如果是不知不觉瘦下来的，去看一下医生。')
  }
  if (has('noperiod')) {
    r.noFat = true
    r.light = true
    r.notes.push('月经停了，可能是吃得太少或练得太多。先减量、多吃一些，并去看妇科或运动医学科。')
  }
  if (has('eating')) {
    r.noFat = true
    r.most = Math.min(r.most, 3)
    r.notes.push('练之前先和医生聊聊。这里每周最多排 3 天，也不显示热量和减脂目标。如果不练就焦虑，请告诉信任的人。')
  }
  if (me.old.length) r.notes.push(`${me.old.map((s) => SITES[s]).join('、')}以前伤过：会优先选压力小的动作，重量加得慢一点。`)
  if (me.sleep === 'poor') r.notes.push('经常睡不够：组数加得慢，同一块肌肉多休息一天。')
  if (me.sex === 'female' && !r.stop) r.notes.push('男女用同样的练法：按比例算，肌肉增长差不多。也不用按月经周期改计划，来月经时不舒服就减量或休息。')
  return r
}

export function loadMe(text: string): Me | null {
  try {
    const m = JSON.parse(text || 'null') as Me | null
    if (!m || (m.sex !== 'male' && m.sex !== 'female') || !(m.age >= 5 && m.age <= 100)) return null
    const size = (n: unknown, low: number, high: number) => (typeof n === 'number' && n >= low && n <= high ? n : null)
    return {
      sex: m.sex,
      age: Math.floor(m.age),
      height: size(m.height, 100, 230),
      weight: size(m.weight, 25, 250),
      active: ['none', 'some', 'much'].includes(m.active) ? m.active : 'some',
      sleep: m.sleep === 'poor' ? 'poor' : 'good',
      conditions: Array.isArray(m.conditions) ? m.conditions.filter((c) => c in CONDITIONS) : [],
      old: Array.isArray(m.old) ? m.old.filter((s) => s in SITES) : [],
      cleared: m.cleared === true,
    }
  } catch {
    return null
  }
}
