import type { Group } from './volume'

export type Sport = 'jump' | 'speed' | 'run' | 'badminton' | 'volleyball' | 'basketball' | 'football' | 'tennis' | 'tabletennis' | 'ball' | 'ski' | 'archery' | 'swim' | 'climb' | 'cycle' | 'golf'
type Range = [number, number]
export interface SportPlan {
  label: string
  kind: 'ability' | 'ball' | 'other'
  /** The two main days: a name, and slots in order. */
  a: [string, string]
  b: [string, string]
  /** What a third and a fourth day add. */
  more: 'upper' | 'legs'
  most: 2 | 3 | 4
  big: Range
  small: Range
  /** Muscles that should come twice a week. */
  focus: Group[]
  about: string
  /** What the gym cannot give. */
  outside: string
  /** How much research there is on this sport itself. */
  sure: 'good' | 'some' | 'little'
  /** Words to look for videos. */
  video: string
}
const LEGS: Group[] = ['quad', 'ham', 'glute']

export const SPORT: Record<Sport, SportPlan> = {
  jump: {
    label: '跳得更高', kind: 'ability', a: ['起跳 A', 'jump squat hop ham row core'], b: ['起跳 B', 'bound hinge jump lunge chest calf core'], more: 'upper', most: 4, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '每周 2 天先跳、再练大重量的腿。每次跳都用全力，次数不多，中间休息够。更多天数加的是上半身，不是更多跳跃。',
    outside: '每 3–4 周测一次摸高或立定跳远，看有没有进步。',
    sure: 'good', video: '弹跳训练 力量',
  },
  speed: {
    label: '跑得更快', kind: 'ability', a: ['速度 A', 'bound squat nordic hop row core'], b: ['速度 B', 'clean hinge jump lunge chest calf core'], more: 'upper', most: 4, big: [4, 6], small: [6, 10], focus: LEGS,
    about: '每周 2 天练向前跳、快速提拉和大重量的腿，加上大腿后侧。',
    outside: '冲刺要在操场上练：每周 1–2 次，跑 4–6 趟 20–30 米，每趟走回来休息够。',
    sure: 'good', video: '短跑 力量训练',
  },
  run: {
    label: '长跑', kind: 'ability', a: ['跑步力量 A', 'hop squat ham calf row core'], b: ['跑步力量 B', 'jump hinge lunge calf chest core'], more: 'upper', most: 3, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '每周 2–3 次大重量、少次数的力量，加少量弹跳，帮你跑得更省力。',
    outside: '跑步照你自己的计划来。力量课尽量别放在长跑或间歇的前一天。',
    sure: 'good', video: '跑者 力量训练',
  },
  badminton: {
    label: '羽毛球', kind: 'ball', a: ['羽毛球 A', 'bound squat ham calf row cuff core'], b: ['羽毛球 B', 'jump lunge hinge shoulder pulldown twist grip'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬跨、起跳和急停的腿，加上挥拍要用的肩背、躯干和小臂。',
    outside: '步法和多球在场上练。大重量尽量在淡季练，比赛前 1–2 周减量。',
    sure: 'some', video: '羽毛球 力量训练',
  },
  volleyball: {
    label: '排球', kind: 'ball', a: ['排球 A', 'jump squat nordic shoulder row cuff core'], b: ['排球 B', 'land hinge lunge pulldown calf scap core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是起跳、单脚落地、大腿后侧，还有扣球要用的肩膀。打球时已经跳得很多，所以健身房里跳得少。',
    outside: '打球多的那周，把跳跃去掉。落地时想着“轻轻落下”，膝盖别往里扣。膝盖前面疼就先停跳。',
    sure: 'some', video: '排球 弹跳 力量训练',
  },
  basketball: {
    label: '篮球', kind: 'ball', a: ['篮球 A', 'jump squat nordic chest row core'], b: ['篮球 B', 'land hinge lunge pulldown calf groin core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是起跳、急停变向和落地，加上对抗要用的上半身。',
    outside: '打球前做 10 分钟热身，包括单脚站稳和小幅度落地。崴过脚的话，平衡练习要坚持做。',
    sure: 'good', video: '篮球 体能 力量训练',
  },
  football: {
    label: '足球', kind: 'ball', a: ['足球 A', 'bound squat nordic groin row core'], b: ['足球 B', 'jump hinge lunge groin calf chest core'], more: 'upper', most: 4, big: [4, 6], small: [6, 10], focus: LEGS,
    about: '重点是冲刺变向的腿，还有最容易拉伤的大腿后侧和内侧。',
    outside: '踢球前做国际足联的“11+”热身。大腿后侧的北欧腿弯举一开始会很酸，先从每组 3 次做起，比赛前两天不做。',
    sure: 'good', video: '足球 体能 北欧腿弯举',
  },
  tennis: {
    label: '网球', kind: 'ball', a: ['网球 A', 'throw squat ham row chest cuff twist'], b: ['网球 B', 'bound hinge lunge pulldown shoulder scap twist'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬地、转体到挥臂这一整条发力，加上保护肩膀的外旋和肩胛练习。',
    outside: '每周 2–3 次就够。发球练得多的那天，肩膀少练一点。',
    sure: 'good', video: '网球 体能 力量训练',
  },
  tabletennis: {
    label: '乒乓球', kind: 'ball', a: ['乒乓球 A', 'hop squat ham row cuff twist'], b: ['乒乓球 B', 'bound lunge hinge pulldown twist grip'], more: 'upper', most: 3, big: [5, 8], small: [10, 15], focus: LEGS,
    about: '重点是快速小步移动、转腰发力，还有肩膀和小臂的耐力。',
    outside: '步法和多球在台上练。',
    sure: 'little', video: '乒乓球 体能 力量训练',
  },
  ball: {
    label: '其他球类', kind: 'ball', a: ['球类 A', 'jump squat chest row ham core'], b: ['球类 B', 'bound hinge lunge pulldown groin shoulder core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '手球、橄榄球、棒垒球这类都适合：跳、变向、大腿内外侧、上肢推拉都练到。',
    outside: '比赛前一两天不要练腿。',
    sure: 'some', video: '球类 体能训练',
  },
  ski: {
    label: '滑雪、单板', kind: 'other', a: ['滑雪 A', 'jump squat nordic lunge row twist'], b: ['滑雪 B', 'bound hinge lunge quad groin core'], more: 'upper', most: 4, big: [5, 8], small: [10, 15], focus: LEGS,
    about: '重点是能一直半蹲、控制下坡的大腿前后侧，加上左右移动和躯干稳定。每次下放都用 3 秒左右，这最像滑雪时的发力。',
    outside: '最好雪季前 6–8 周开始练。滑雪当天越滑越累时，摔倒受伤的机会可能更大，觉得腿软就收工。请戴头盔，固定器找专业的人调。',
    sure: 'little', video: '滑雪 体能 力量训练',
  },
  archery: {
    label: '射箭', kind: 'other', a: ['射箭 A', 'row scap cuff squat side core'], b: ['射箭 B', 'pulldown rear cuff hinge triceps scap twist'], more: 'legs', most: 3, big: [8, 12], small: [10, 15], focus: ['back', 'core'],
    about: '重点是拉弓的背、稳住肩胛和肩外旋的小肌肉，还有站得稳的躯干。左右两边都要练，不要只练拉弓的那只手。',
    outside: '练箭多的那天，肩膀的小重量练习放在练箭之后。肩膀疼就先减少拉弓次数，不要靠加重量解决。',
    sure: 'little', video: '射箭 体能 肩部训练',
  },
  swim: {
    label: '游泳', kind: 'other', a: ['游泳 A', 'pulldown squat chest cuff triceps core'], b: ['游泳 B', 'jump pulldown hinge row scap core'], more: 'legs', most: 3, big: [4, 6], small: [8, 12], focus: ['back'],
    about: '重点是划水的背、出发和转身蹬壁的腿，加上保护肩膀的外旋和肩胛练习。',
    outside: '力量放在游泳后面，或分开几个小时。肩膀练习少而精，每次不超过 5 个。',
    sure: 'some', video: '游泳 陆上 力量训练',
  },
  climb: {
    label: '攀岩', kind: 'other', a: ['攀岩 A', 'pulldown chest scap squat cuff core'], b: ['攀岩 B', 'pulldown row shoulder hinge biceps core'], more: 'legs', most: 3, big: [4, 6], small: [8, 12], focus: ['back', 'core'],
    about: '重点是拉的力量、肩膀稳定和核心，也补上攀岩练不到的推。组数少、强度高，把体力留给爬。',
    outside: '指力板和校园板先不要急着练，新手和中级爬友的手指容易受伤，正常爬就在练手指。',
    sure: 'some', video: '攀岩 力量训练',
  },
  cycle: {
    label: '公路车', kind: 'other', a: ['公路车 A', 'squat hinge lunge calf row core'], b: ['公路车 B', 'squat lunge glute ham chest pulldown twist'], more: 'upper', most: 3, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '每周 2 次大重量、少次数的腿，双腿和单腿都练，不是在健身房里再练一次耐力。背、核心和上半身帮你长时间趴在车把上。',
    outside: '骑车大部分时间轻松骑，能完整说话的强度；每周安排 1–2 次间歇，中间隔开。力量课别放在长骑或间歇的前一天。要比赛的话，赛前一周减量。',
    sure: 'some', video: '公路车 力量训练',
  },
  golf: {
    label: '高尔夫', kind: 'other', a: ['高尔夫 A', 'throw squat ham row chest twist'], b: ['高尔夫 B', 'jump hinge lunge pulldown shoulder twist'], more: 'upper', most: 3, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬地和转体的爆发力，不用在挥杆时加重物。',
    outside: '挥杆练习照常。打球当天早上不要练大重量。',
    sure: 'some', video: '高尔夫 体能 力量训练',
  },
}
export const SPORTS = Object.keys(SPORT) as Sport[]
export const isSport = (goal: string): goal is Sport => goal in SPORT
export const SURE = { good: '研究较多', some: '有一些研究', little: '研究很少' }
