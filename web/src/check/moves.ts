import { middle, part, repsOf, smooth, type Frame, type Point, type Rep } from './rules'

/**
 * Common exercises looked at with fixed rules. As with the bench press, the limits come from the 3D model of this site:
 * right and wrong forms were filmed from five sides, and only what stood clearly apart is judged.
 */

/** What is measured in one picture. Angles in degrees, lengths as a share of the trunk in the picture. */
interface Measure {
  knee: number
  hip: number
  elbow: number
  /** Between the trunk and the upper arm. */
  arm: number
  /** The trunk away from upright. */
  lean: number
  /** The hips above the line from the shoulders to the ankles, or to the knees, as a share of it. */
  line: number
  lineKnee: number
  /** From the shoulders to the ankles, or to the knees. Short when a lying body is filmed from the head or the feet. */
  far: number
  farKnee: number
  /** The hips above the knees: about 0 when the thighs are level. */
  depth: number
  /** The hands above the shoulders. */
  hands: number
  elbows: number
  /** The nose above the hands. */
  chin: number
  /** The knees compared with the feet, from side to side. */
  knees: number
  /** The width of the shoulders, which tells the front from the side. */
  wide: number
}
type Side = Record<'sh' | 'el' | 'wr' | 'hi' | 'kn' | 'an', number>
const SIDES: Record<'left' | 'right', Side> = { left: { sh: 11, el: 13, wr: 15, hi: 23, kn: 25, an: 27 }, right: { sh: 12, el: 14, wr: 16, hi: 24, kn: 26, an: 28 } }
const DEG = 180 / Math.PI

export function measure(p: Point[], s: Side): Measure {
  const to = (a: number, b: number) => [p[b][0] - p[a][0], p[b][1] - p[a][1]]
  const long = (v: number[]) => Math.hypot(v[0], v[1])
  const angle = (a: number, b: number, c: number) => {
    const [u, v] = [to(b, a), to(b, c)]
    return DEG * Math.acos(Math.min(1, Math.max(-1, (u[0] * v[0] + u[1] * v[1]) / (long(u) * long(v) + 1e-9))))
  }
  const trunk = to(s.hi, s.sh)
  const body = long(trunk) + 1e-9
  /** How far the hips are above the line from the shoulders to `end`. */
  const above = (end: number) => {
    const d = to(s.sh, end)
    const size = long(d) + 1e-9
    const n = d[0] > 0 ? [d[1], -d[0]] : [-d[1], d[0]]
    const h = to(s.sh, s.hi)
    return (h[0] * n[0] + h[1] * n[1]) / size ** 2
  }
  const up = (a: number, b: number) => (p[a][1] - p[b][1]) / body
  return {
    knee: angle(s.hi, s.kn, s.an),
    hip: angle(s.sh, s.hi, s.kn),
    elbow: angle(s.sh, s.el, s.wr),
    arm: angle(s.hi, s.sh, s.el),
    lean: DEG * Math.atan2(Math.abs(trunk[0]), -trunk[1]),
    line: above(s.an),
    lineKnee: above(s.kn),
    far: long(to(s.sh, s.an)) / body,
    farKnee: long(to(s.sh, s.kn)) / body,
    depth: up(s.kn, s.hi),
    hands: up(s.sh, s.wr),
    elbows: up(s.sh, s.el),
    chin: up(s.wr, 0),
    knees: Math.abs(p[25][0] - p[26][0]) / (Math.abs(p[27][0] - p[28][0]) + 1e-6),
    wide: long(to(11, 12)) / body,
  }
}

export type View = 'side' | 'front'
/** One thing to look at. `low` is the middle of the work, `rest` the start of a repetition, `all` the whole film. */
interface Check {
  id: string
  view?: View
  when: 'low' | 'rest' | 'all'
  of: keyof Measure
  /** Wrong beyond this number: above it, or below it. */
  over?: number
  under?: number
  /** Around the limit there is no verdict. */
  soft: number
  /** For the numbers of both legs or arms, the smaller one counts. */
  least?: boolean
  /** Exercises of the kind for which this cannot be told: the right form looks like the mistake. */
  not?: string[]
  mistake?: string
  good: [string, string]
  bad: [string, string]
}
export interface Kind {
  label: string
  /** Exercises of the library. The first one stands for the kind. */
  ids: string[]
  /** From where to film, and what else can be seen from the other side. */
  view: View
  other?: View
  how: string
  /** What the other side shows. */
  otherHow?: string
  joints: 'legs' | 'arms' | 'both' | 'trunk'
  /** Any side will do. */
  any?: boolean
  /** How wide the shoulders may look from the side. People who turn on the floor look wider. */
  slim?: number
  /** What goes up and down. `turn` is -1 when the work is at the high end. Without it, the position is held. */
  move?: { of: keyof Measure; turn: 1 | -1; least: number }
  /** What the body looks like in this exercise most of the time. Otherwise it is another exercise, or filmed from the wrong end. */
  fits?: { of: keyof Measure; from?: number; to?: number }[]
  checks: Check[]
}

const PUSH: Check[] = [
  { id: 'half', when: 'low', of: 'elbow', over: 80, soft: 6, not: ['diamond-push-ups'], mistake: 'half', good: ['放得够低', '手肘弯得够多，胸口接近地面。'], bad: ['放得不够低', '只弯了一半左右。先改成跪姿或手撑高处，做完整的幅度，再慢慢变难。'] },
  { id: 'sag', when: 'all', of: 'line', under: -0.045, soft: 0.015, mistake: 'sag', good: ['腰没有塌', '肩、髋、脚基本在一条线上。'], bad: ['腰往下塌', '髋部低于肩和脚的连线。收紧肚子和屁股；撑不住就停，或改成跪姿。'] },
  { id: 'pike', when: 'all', of: 'line', over: 0.055, soft: 0.015, mistake: 'pike', good: ['屁股没有翘高', ''], bad: ['屁股翘得太高', '把髋部放低一点，让肩、髋、脚成一条直线。'] },
]

export const KINDS: Record<string, Kind> = {
  squat: {
    label: '深蹲', fits: [{ of: 'lean', to: 60 }], view: 'side', other: 'front', joints: 'legs',
    ids: ['bodyweight-squat', 'barbell-squat', 'pause-squat', 'front-squat', 'barbell-box-squats', 'bodyweight-box-squat', 'dumbbell-squat', 'dumbbell-sumo-squat', 'dumbbell-front-squat', 'heel-elevated-dumbbell-front-squat', 'dumbbell-goblet-squat', 'kettlebell-goblet-squat', 'band-squat', 'zercher-squat'],
    how: '从正侧面拍，全身都要在画面里。能看蹲得够不够深、上身有没有太趴。',
    otherHow: '从正面再拍一段，能看膝盖有没有往里扣。',
    move: { of: 'depth', turn: 1, least: 0.12 },
    checks: [
      { id: 'depth', view: 'side', when: 'low', of: 'depth', over: 0.54, soft: 0.05, mistake: 'half', good: ['蹲得够深', '大腿接近水平。'], bad: ['蹲得偏浅', '大腿离水平还差不少。脚跟踩稳，在腰背不弯、膝盖不疼的范围里再蹲低一点。'] },
      { id: 'lean', view: 'side', when: 'low', of: 'lean', over: 47, soft: 4, mistake: 'lean', good: ['上身角度合适', ''], bad: ['上身趴得太低', '胸口抬起来，肚子收紧。杠铃深蹲就减一点重量；腿长的人前倾多一点是正常的。'] },
      { id: 'knees', view: 'front', when: 'low', of: 'knees', under: 1.0, soft: 0.1, mistake: 'knees', good: ['膝盖没有往里扣', '膝盖和脚尖方向一致。'], bad: ['膝盖往里扣', '蹲下和站起时，膝盖往脚尖的方向打开。做不到就先减重量，或在膝盖上套一根弹力带练。'] },
    ],
  },
  lunge: {
    label: '弓步、分腿蹲', fits: [{ of: 'lean', to: 60 }], view: 'side', joints: 'legs',
    ids: ['forward-lunge', 'bodyweight-reverse-lunge', 'bodyweight-alternating-reverse-lunges', 'dumbbell-alternating-forward-lunge', 'dumbbell-goblet-forward-lunge', 'plate-forward-lunge', 'alternating-barbell-forward-lunges', 'barbell-reverse-lunge', 'dumbbell-reverse-lunge', 'dumbbell-goblet-reverse-lunge', 'bulgarian-split-squat', 'dumbbell-bulgarian-split-squat', 'barbell-split-squat', 'dumbbell-goblet-split-squat'],
    how: '从正侧面拍，两条腿都要在画面里。',
    move: { of: 'depth', turn: 1, least: 0.1 },
    checks: [
      { id: 'depth', when: 'low', of: 'depth', least: true, over: 0.44, soft: 0.04, mistake: 'half', good: ['蹲得够深', '前腿的大腿接近水平。'], bad: ['蹲得偏浅', '后腿膝盖再往下一点，接近地面就行。站不稳可以扶墙。'] },
      { id: 'lean', when: 'low', of: 'lean', over: 19, soft: 3, mistake: 'lean', good: ['上身基本挺直', ''], bad: ['上身太往前趴', '眼睛看前方，胸口抬起来。想多练臀部时，略微前倾没关系，但背要直。'] },
    ],
  },
  pushup: { label: '俯卧撑', fits: [{ of: 'lean', from: 50 }, { of: 'far', from: 2.1 }], view: 'side', joints: 'both', ids: ['push-up', 'wide-push-up', 'diamond-push-ups'], how: '从正侧面拍，手机放低，和身体差不多高，从头到脚都要在画面里。', move: { of: 'elbow', turn: 1, least: 25 }, checks: PUSH },
  kneepushup: {
    label: '跪姿俯卧撑', fits: [{ of: 'lean', from: 50 }, { of: 'farKnee', from: 1.5 }], view: 'side', joints: 'both', ids: ['bodyweight-knee-push-ups'], how: '从正侧面拍，手机放低，和身体差不多高，从头到膝盖都要在画面里。', move: { of: 'elbow', turn: 1, least: 25 },
    checks: [{ ...PUSH[0], over: 105, bad: ['放得不够低', '只弯了一半左右。可以先把手撑在沙发或桌边，做完整的幅度。'] }, { ...PUSH[1], of: 'lineKnee', good: ['腰没有塌', '肩、髋、膝盖基本在一条线上。'], bad: ['腰往下塌', '髋部低于肩和膝盖的连线。收紧肚子和屁股。'] }, { ...PUSH[2], of: 'lineKnee', bad: ['屁股翘得太高', '把髋部往前送，让肩、髋、膝盖成一条直线。'] }],
  },
  plank: {
    label: '平板支撑', fits: [{ of: 'lean', from: 50 }, { of: 'far', from: 2.1 }], view: 'side', joints: 'legs', ids: ['front-plank-on-elbows', 'hand-plank', 'rkc-plank'], how: '从正侧面拍，手机放低，和身体差不多高，从头到脚都要在画面里。拍 10–40 秒。',
    checks: [{ ...PUSH[1], bad: ['腰往下塌', '髋部低于肩和脚的连线。收紧肚子和屁股；撑不住就结束，时间短一点也没关系。'] }, PUSH[2]],
  },
  bridge: {
    label: '臀桥', fits: [{ of: 'hip', from: 110 }], view: 'side', joints: 'legs', ids: ['glute-bridge', 'band-glute-bridge'], how: '从正侧面拍，手机放低，头和脚都要在画面里。', move: { of: 'hip', turn: -1, least: 7 },
    checks: [{ id: 'half', when: 'low', of: 'hip', under: 167, soft: 4, mistake: 'half', good: ['顶得够高', '肩、髋、膝盖接近一条直线。'], bad: ['没有顶到位', '夹紧屁股往上顶，到肩、髋、膝盖成一条直线，停一下再放。不要靠挺腰来凑高度。'] }],
  },
  situp: {
    label: '仰卧起坐', view: 'side', slim: 0.62, joints: 'legs', ids: ['sit-up', 'dumbbell-situp'], how: '从正侧面拍，手机放低，头和脚都要在画面里。', move: { of: 'lean', turn: 1, least: 18 },
    checks: [{ id: 'half', when: 'low', of: 'lean', over: 38, soft: 7, mistake: 'half', good: ['坐起来了', ''], bad: ['没有完全坐起来', '只起来一半左右。起不来可以改做卷腹，不要用手拽脖子。'] }],
  },
  hinge: {
    label: '罗马尼亚硬拉、直腿硬拉', view: 'side', joints: 'trunk', ids: ['barbell-romanian-deadlift', 'barbell-stiff-leg-deadlifts', 'dumbbell-stiff-leg-deadlift', 'kettlebell-romanian-deadlift', 'band-romanian-deadlift', 'deficit-barbell-romanian-deadlift', 'deficit-dumbbell-romanian-deadlift', 'smith-machine-sumo-romanian-deadlift'], how: '从正侧面拍，全身都要在画面里。', move: { of: 'lean', turn: -1, least: 15 },
    checks: [{ id: 'squat', when: 'low', of: 'lean', under: 42, soft: 4, mistake: 'squat', good: ['髋部折叠得够', '是往后推屁股，不是蹲下去。'], bad: ['像在蹲，不像在折叠', '膝盖只微微弯，屁股往后推，上身跟着往前倒，直到大腿后侧有拉伸感。'] }],
  },
  press: {
    label: '站姿、坐姿推肩', fits: [{ of: 'lean', to: 60 }], view: 'front', other: 'side', joints: 'arms', ids: ['standing-dumbbell-overhead-press', 'barbell-overhead-press', 'dumbbell-seated-overhead-press', 'standing-neutral-grip-dumbbell-overhead-press', 'kettlebell-seated-overhead-press'], how: '从正面拍，举起来时手也要在画面里。能看有没有推到顶。', otherHow: '从正侧面再拍一段，能看腰有没有往后仰。', move: { of: 'hands', turn: -1, least: 0.25 },
    checks: [
      { id: 'half', view: 'front', when: 'low', of: 'hands', under: 0.68, soft: 0.06, mistake: 'half', good: ['推到顶了', '手臂接近伸直。'], bad: ['没有推到顶', '手臂再伸直一点，但手肘不要猛地锁死。推不上去就减重量。'] },
      { id: 'arch', view: 'side', when: 'all', of: 'hip', under: 160, soft: 3, not: ['dumbbell-seated-overhead-press', 'kettlebell-seated-overhead-press'], mistake: 'arch', good: ['腰没有往后仰', ''], bad: ['腰往后仰', '收紧肚子和屁股，肋骨往下收。还是会仰就减重量，或坐着靠背推。'] },
    ],
  },
  pullup: {
    label: '引体向上', fits: [{ of: 'lean', to: 60 }], view: 'front', any: true, joints: 'arms', ids: ['pull-ups', 'chin-ups', 'wide-grip-pull-up', 'neutral-grip-pull-up'], how: '从正面或背面拍，手和单杠都要在画面里。', move: { of: 'chin', turn: -1, least: 0.35 },
    checks: [
      { id: 'half', when: 'low', of: 'chin', under: 0.12, soft: 0.1, mistake: 'half', good: ['拉得够高', '下巴接近或过了手的高度。'], bad: ['拉得不够高', '下巴还没到手的高度。可以用弹力带辅助，或只练慢慢放下来。'] },
      { id: 'hang', when: 'rest', of: 'elbow', under: 145, soft: 8, good: ['放到底了', '手臂接近伸直。'], bad: ['没有放到底', '每次放到手臂接近伸直再拉。肩膀不舒服就不用完全放松。'] },
    ],
  },
  raise: {
    label: '侧平举', fits: [{ of: 'lean', to: 60 }], view: 'front', joints: 'arms', ids: ['dumbbell-lateral-raise', 'dumbbell-seated-lateral-raises', 'band-lateral-raise'], how: '从正面拍，两只手举起来时都要在画面里。', move: { of: 'hands', turn: -1, least: 0.4 },
    checks: [{ id: 'high', when: 'low', of: 'hands', over: 0.28, soft: 0.08, mistake: 'high', good: ['高度合适', '没有举过肩膀太多。'], bad: ['举得太高', '举到和肩膀差不多高就停，换轻一点、放慢一点。'] }, { id: 'lower', when: 'low', of: 'hands', under: -0.42, soft: 0.1, good: ['举得够高', ''], bad: ['举得不够高', '手举到接近肩膀的高度。举不上去就换轻一点。'] }],
  },
  curl: {
    label: '弯举', fits: [{ of: 'lean', to: 60 }], view: 'side', joints: 'arms', ids: ['dumbbell-curl', 'barbell-curl', 'dumbbell-hammer-curl', 'seated-dumbbell-curl', 'kettlebell-curl', 'band-curl', 'cable-bar-curl', 'close-grip-barbell-curl', 'wide-grip-barbell-curl', 'reverse-grip-barbell-curl'], how: '从正侧面拍，从头到大腿都要在画面里。', move: { of: 'elbow', turn: 1, least: 35 },
    checks: [
      { id: 'swing', when: 'all', of: 'lean', over: 15, soft: 2, mistake: 'swing', good: ['身体没有晃', ''], bad: ['身体前后晃', '靠身体甩起来，手臂就练少了。背靠墙做，或换轻一点。'] },
      { id: 'drift', when: 'low', of: 'arm', over: 36, soft: 5, mistake: 'drift', good: ['手肘位置稳定', ''], bad: ['手肘往前跑', '手肘贴在身体两侧，只动小臂。'] },
    ],
  },
  row: {
    label: '俯身划船', view: 'side', joints: 'both', ids: ['barbell-bent-over-row', 'barbell-bent-over-row-overhand', 'underhand-barbell-row', 'pendlay-row', 'dumbbell-row-bilateral', 'kettlebell-row'], how: '从正侧面拍，全身都要在画面里。', move: { of: 'elbows', turn: -1, least: 0.18 },
    checks: [
      { id: 'half', when: 'low', of: 'elbows', under: -0.4, soft: 0.06, mistake: 'half', good: ['拉得够高', '手肘拉到了身体两侧。'], bad: ['拉得不够高', '手肘往后上方拉，到身体两侧。拉不到位就减重量。'] },
      { id: 'swing', when: 'all', of: 'lean', under: 20, soft: 3, mistake: 'swing', good: ['上身稳住了', ''], bad: ['拉的时候身体站起来了', '上身保持前倾不动，只动手臂。晃得厉害就减重量。'] },
    ],
  },
  dip: { label: '凳上臂屈伸', fits: [{ of: 'lean', to: 60 }], view: 'side', joints: 'both', ids: ['bench-dips'], how: '从正侧面拍，全身都要在画面里。', move: { of: 'elbow', turn: 1, least: 12 }, checks: [{ id: 'half', when: 'low', of: 'elbow', over: 92, soft: 5, mistake: 'half', good: ['放得够低', '手肘弯到了 90 度左右。'], bad: ['放得不够低', '手肘弯到约 90 度就够，不用更低。肩膀前面疼就换别的动作。'] }] },
  jack: { label: '开合跳', fits: [{ of: 'lean', to: 60 }], view: 'front', joints: 'both', ids: ['jumping-jack'], how: '从正面拍，手举过头时也要在画面里。', move: { of: 'hands', turn: -1, least: 0.4 }, checks: [{ id: 'half', when: 'low', of: 'hands', under: 0.62, soft: 0.1, mistake: 'half', good: ['手臂举过头了', ''], bad: ['手臂没有举过头', '手举到头顶上方。肩膀不舒服就举到舒服的高度，不用勉强。'] }] },
}
/** Whether the second direction shows anything more for this exercise. */
export const second = (id: string) => {
  const k = KINDS[kindOf(id)!]
  return !!k.other && k.checks.some((c) => c.view === k.other && !c.not?.includes(id))
}
export const kindOf = (id: string) => Object.keys(KINDS).find((k) => KINDS[k].ids.includes(id)) ?? null

export type MoveTrouble = 'nobody' | 'unsure' | 'angle' | 'still'
export interface Seen {
  id: string
  /** 'maybe' is right at the limit. */
  state: 'good' | 'bad' | 'maybe'
  reps: number[]
  title: string
  text: string
  mistake?: string
}
export interface MoveReport {
  trouble: MoveTrouble | null
  seen: number
  view: View | null
  reps: Rep[]
  /** Seconds, for a position that is held. */
  held: number
  findings: Seen[]
  /** When the picture says the most: the worst repetition. */
  key: number
}

const SURE = 0.6

export function look(frames: Frame[], kind: Kind, id = kind.ids[0]): MoveReport {
  const report: MoveReport = { trouble: null, seen: 0, view: null, reps: [], held: 0, findings: [], key: 0 }
  const need = (s: Side) => (kind.joints === 'trunk' ? [s.sh, s.hi] : kind.joints === 'legs' ? [s.sh, s.hi, s.kn, s.an] : kind.joints === 'arms' ? [s.sh, s.el, s.wr, s.hi] : [s.sh, s.el, s.wr, s.hi, s.kn])
  const people = frames.filter((f): f is { t: number; p: Point[] } => f.p !== null)
  if (!people.length || people.length < 0.4 * frames.length) return { ...report, trouble: 'nobody' }
  const sure = (p: Point[], s: Side) => Math.min(...need(s).map((i) => p[i][2]))
  const mean = (s: Side) => people.reduce((n, f) => n + sure(f.p, s), 0)
  const [near, far] = mean(SIDES.left) >= mean(SIDES.right) ? [SIDES.left, SIDES.right] : [SIDES.right, SIDES.left]
  const clear = people.filter((f) => sure(f.p, near) >= SURE).map((f) => ({ t: f.t, m: measure(f.p, near), o: sure(f.p, far) >= SURE ? measure(f.p, far) : null }))
  report.seen = clear.length / frames.length
  if (clear.length < 8 || report.seen < 0.55) return { ...report, trouble: 'unsure' }

  report.view = middle(clear.map((f) => f.m.wide)) < (kind.slim ?? 0.47) ? 'side' : 'front'
  const checks = kind.checks.filter((c) => (!c.view || c.view === report.view) && !c.not?.includes(id))
  if (!checks.length || (!kind.any && report.view !== kind.view && report.view !== kind.other && kind.checks.every((c) => !c.view))) return { ...report, trouble: 'angle' }

  const fits = (kind.fits ?? []).every((x) => {
    const usual = middle(clear.map((f) => f.m[x.of]))
    return usual >= (x.from ?? -Infinity) && usual <= (x.to ?? Infinity)
  })
  if (!fits) return { ...report, trouble: 'angle' }

  const value = (f: (typeof clear)[number], c: Pick<Check, 'of' | 'least'>) => (c.least && f.o ? Math.min(f.m[c.of], f.o[c.of]) : f.m[c.of])
  let spans: { low: typeof clear; rest: typeof clear }[] = []
  if (kind.move) {
    const { of, turn, least } = kind.move
    const line = smooth(clear.map((f) => ({ t: f.t, v: turn * value(f, { of, least: kind === KINDS.lunge }) })))
    const [low, high] = [part(line.map((x) => x.v), 0.06), part(line.map((x) => x.v), 0.94)]
    // From the front the hips seem to move less, and so does noise.
    if (high - low < (report.view === 'front' && kind.view === 'side' ? least * 1.8 : least)) return { ...report, trouble: 'still' }
    const flat = line.map((x) => ({ t: x.t, v: (x.v - low) / (high - low) }))
    const reps = repsOf(flat)
    if (!reps.length) return { ...report, trouble: 'still' }
    report.reps = reps
    spans = reps.map((r) => {
      const inside = clear.map((f, i) => ({ f, v: flat[i].v })).filter(({ f }) => f.t >= r.from && f.t <= r.to)
      const sorted = [...inside].sort((a, b) => a.v - b.v)
      const few = Math.max(2, Math.round(inside.length * 0.2))
      return { low: sorted.slice(0, few).map((x) => x.f), rest: sorted.slice(-few).map((x) => x.f) }
    })
    report.key = reps[0].low
  } else {
    report.held = clear.at(-1)!.t - clear[0].t
    if (report.held < 3) return { ...report, trouble: 'still' }
    report.key = clear[clear.length >> 1].t
  }

  for (const c of checks) {
    // Positive is wrong.
    const off = (n: number) => (c.over !== undefined ? n - c.over : c.under! - n)
    const each = c.when === 'all' || !spans.length ? [] : spans.map((s) => off(middle(s[c.when === 'rest' ? 'rest' : 'low'].map((f) => value(f, c)))))
    let most: number
    let which: number[] = []
    if (each.length) {
      most = middle(each)
      which = each.flatMap((n, i) => (n > c.soft ? [i + 1] : []))
      if (which.length && report.reps.length) report.key = report.reps[each.indexOf(Math.max(...each))].low
    } else {
      const all = clear.map((f) => value(f, c))
      // What lasts counts, not one bad picture.
      most = off(kind.move && c.of !== 'line' && c.of !== 'lineKnee' ? part(all, c.over !== undefined ? 0.88 : 0.12) : middle(all))
    }
    const some = which.length > 0 && which.length * 2 <= each.length
    const state = most > c.soft || some ? 'bad' : most > -c.soft ? 'maybe' : 'good'
    const [title, text] = state === 'good' ? c.good : c.bad
    report.findings.push({ id: c.id, state, reps: state === 'bad' ? which : [], title, text, ...(state !== 'good' && c.mistake && { mistake: c.mistake }) })
  }
  return report
}
