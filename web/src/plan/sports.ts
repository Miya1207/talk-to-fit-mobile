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
  basis: string
  sources: [string, string][]
  /** Words to look for videos. */
  video: string
}
const LEGS: Group[] = ['quad', 'ham', 'glute']
const COMPLEX: [string, string] = ['力量加跳跃的综合研究 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12903741/']
const FOOTBALL: [string, string] = ['足球肌肉损伤的预防与治疗 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7212929']

export const SPORT: Record<Sport, SportPlan> = {
  jump: {
    label: '跳得更高', kind: 'ability', a: ['起跳 A', 'jump squat hop ham row core'], b: ['起跳 B', 'bound hinge jump lunge chest calf core'], more: 'upper', most: 4, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '每周 2 天先跳、再练大重量的腿。每次跳都用全力，次数不多，中间休息够。更多天数加的是上半身，不是更多跳跃。',
    outside: '每 3–4 周测一次摸高或立定跳远，看有没有进步。',
    sure: 'good', basis: '大重量深蹲和跳跃在同一次训练里交替做，比只练力量，纵跳平均多进步 2.5 厘米。',
    sources: [COMPLEX, ['三种力量训练的比较 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12705363/']], video: '弹跳训练 力量',
  },
  speed: {
    label: '跑得更快', kind: 'ability', a: ['速度 A', 'bound squat nordic hop row core'], b: ['速度 B', 'clean hinge jump lunge chest calf core'], more: 'upper', most: 4, big: [4, 6], small: [6, 10], focus: LEGS,
    about: '每周 2 天练向前跳、快速提拉和大重量的腿，加上大腿后侧。',
    outside: '冲刺要在操场上练：每周 1–2 次，跑 4–6 趟 20–30 米，每趟走回来休息够。',
    sure: 'good', basis: '力量和跳跃交替做，比只练力量，20 米冲刺平均快 0.1 秒。',
    sources: [COMPLEX, ['三种力量训练的比较 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12705363/']], video: '短跑 力量训练',
  },
  run: {
    label: '长跑', kind: 'ability', a: ['跑步力量 A', 'hop squat ham calf row core'], b: ['跑步力量 B', 'jump hinge lunge calf chest core'], more: 'upper', most: 3, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '每周 2–3 次大重量、少次数的力量，加少量弹跳，帮你跑得更省力。',
    outside: '跑步照你自己的计划来。力量课尽量别放在长跑或间歇的前一天。',
    sure: 'good', basis: '综合 38 项研究、894 名跑者，用最大重量的八成以上来练，跑步成绩更好；大重量加跳跃可能更好，只练跳跃则不明显。',
    sources: [['Llanos-Lagos 等 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194/']], video: '跑者 力量训练',
  },
  badminton: {
    label: '羽毛球', kind: 'ball', a: ['羽毛球 A', 'bound squat ham calf row cuff core'], b: ['羽毛球 B', 'jump lunge hinge shoulder pulldown twist grip'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬跨、起跳和急停的腿，加上挥拍要用的肩背、躯干和小臂。',
    outside: '步法和多球在场上练。大重量尽量在淡季练，比赛前 1–2 周减量。',
    sure: 'some', basis: '14 项研究里，腿部力量和跳跃对起跳、移动最有帮助。练大重量后杀球速度提高 15% 的结果只来自一项 24 人的研究。跳跃训练也能改善灵活性，但证据可靠程度较低。',
    sources: [['羽毛球力量训练综述 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12176550/'], ['羽毛球跳跃训练荟萃分析 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10963376/']], video: '羽毛球 力量训练',
  },
  volleyball: {
    label: '排球', kind: 'ball', a: ['排球 A', 'jump squat nordic shoulder row cuff core'], b: ['排球 B', 'land hinge lunge pulldown calf scap core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是起跳、单脚落地、大腿后侧，还有扣球要用的肩膀。打球时已经跳得很多，所以健身房里跳得少。',
    outside: '打球多的那周，把跳跃去掉。落地时想着“轻轻落下”，膝盖别往里扣。膝盖前面疼就先停跳。',
    sure: 'some', basis: '跳跃训练能明显提高排球运动员的纵跳。多种练习结合（平衡、跳跃、大腿后侧、髋部）在青少年球类里约减少四成受伤，但针对排球本身的研究还很少。',
    sources: [['排球跳跃训练荟萃分析 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7429440'], ['排球防伤和表现综述 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13341738/']], video: '排球 弹跳 力量训练',
  },
  basketball: {
    label: '篮球', kind: 'ball', a: ['篮球 A', 'jump squat nordic chest row core'], b: ['篮球 B', 'land hinge lunge pulldown calf groin core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是起跳、急停变向和落地，加上对抗要用的上半身。',
    outside: '打球前做 10 分钟热身，包括单脚站稳和小幅度落地。崴过脚的话，平衡练习要坚持做。',
    sure: 'good', basis: '跳跃训练能提高篮球运动员的弹跳、冲刺、变向、平衡和力量。力量和跳跃结合，对弹跳和变向也有帮助，不过只有 7 项试验。',
    sources: [['篮球跳跃训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9729929/'], ['篮球复合训练荟萃分析 2025', 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2025.1669334/full']], video: '篮球 体能 力量训练',
  },
  football: {
    label: '足球', kind: 'ball', a: ['足球 A', 'bound squat nordic groin row core'], b: ['足球 B', 'jump hinge lunge groin calf chest core'], more: 'upper', most: 4, big: [4, 6], small: [6, 10], focus: LEGS,
    about: '重点是冲刺变向的腿，还有最容易拉伤的大腿后侧和内侧。',
    outside: '踢球前做国际足联的“11+”热身。大腿后侧的北欧腿弯举一开始会很酸，先从每组 3 次做起，比赛前两天不做。',
    sure: 'good', basis: '做北欧腿弯举的球员，大腿后侧拉伤的风险约降低 65%；练大腿内侧，腹股沟问题的可能性约降低 41%。研究对象大多是男球员。',
    sources: [FOOTBALL, ['足球跳跃训练综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9230747']], video: '足球 体能 北欧腿弯举',
  },
  tennis: {
    label: '网球', kind: 'ball', a: ['网球 A', 'throw squat ham row chest cuff twist'], b: ['网球 B', 'bound hinge lunge pulldown shoulder scap twist'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬地、转体到挥臂这一整条发力，加上保护肩膀的外旋和肩胛练习。',
    outside: '每周 2–3 次就够。发球练得多的那天，肩膀少练一点。',
    sure: 'good', basis: '16 项试验里，力量训练能小幅提高发球速度；力量、药球、平衡和跳跃结合的效果可能更大；只练核心则看不出作用。',
    sources: [['网球发球速度荟萃分析 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11747802/'], ['网球跳跃训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9729950']], video: '网球 体能 力量训练',
  },
  tabletennis: {
    label: '乒乓球', kind: 'ball', a: ['乒乓球 A', 'hop squat ham row cuff twist'], b: ['乒乓球 B', 'bound lunge hinge pulldown twist grip'], more: 'upper', most: 3, big: [5, 8], small: [10, 15], focus: LEGS,
    about: '重点是快速小步移动、转腰发力，还有肩膀和小臂的耐力。',
    outside: '步法和多球在台上练。',
    sure: 'little', basis: '没有找到专门针对乒乓球健身的可靠综述，这份安排参考的是网球、羽毛球和跳跃训练的研究。',
    sources: [['网球发球速度荟萃分析 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11747802/'], ['羽毛球力量训练综述 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12176550/']], video: '乒乓球 体能 力量训练',
  },
  ball: {
    label: '其他球类', kind: 'ball', a: ['球类 A', 'jump squat chest row ham core'], b: ['球类 B', 'bound hinge lunge pulldown groin shoulder core'], more: 'upper', most: 4, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '手球、橄榄球、棒垒球这类都适合：跳、变向、大腿内外侧、上肢推拉都练到。',
    outside: '比赛前一两天不要练腿。',
    sure: 'some', basis: '参考的是多种球类的综合研究：跳跃训练对女子足球、篮球、手球和排球运动员的弹跳和变向都有帮助。',
    sources: [COMPLEX, ['女子球类跳跃训练 2025', 'https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2025.1639477/pdf']], video: '球类 体能训练',
  },
  ski: {
    label: '滑雪、单板', kind: 'other', a: ['滑雪 A', 'jump squat nordic lunge row twist'], b: ['滑雪 B', 'bound hinge lunge quad groin core'], more: 'upper', most: 4, big: [5, 8], small: [10, 15], focus: LEGS,
    about: '重点是能一直半蹲、控制下坡的大腿前后侧，加上左右移动和躯干稳定。每次下放都用 3 秒左右，这最像滑雪时的发力。',
    outside: '最好雪季前 6–8 周开始练。滑雪当天越滑越累时，摔倒受伤的机会可能更大，觉得腿软就收工。请戴头盔，固定器找专业的人调。',
    sure: 'little', basis: '24 名业余滑雪者滑 4 小时后，大腿后侧下放时的力量两腿都下降，左腿前侧也下降，第二天还没完全恢复，所以作者建议加练慢慢下放的动作。还没有证据说明这样练能减少受伤。',
    sources: [['业余滑雪者的腿部疲劳 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5117052'], ['业余滑雪防伤综述 2013', 'https://link.springer.com/article/10.1007/s40279-013-0032-2']], video: '滑雪 体能 力量训练',
  },
  archery: {
    label: '射箭', kind: 'other', a: ['射箭 A', 'row scap cuff squat side core'], b: ['射箭 B', 'pulldown rear cuff hinge triceps scap twist'], more: 'legs', most: 3, big: [8, 12], small: [10, 15], focus: ['back', 'core'],
    about: '重点是拉弓的背、稳住肩胛和肩外旋的小肌肉，还有站得稳的躯干。左右两边都要练，不要只练拉弓的那只手。',
    outside: '练箭多的那天，肩膀的小重量练习放在练箭之后。肩膀疼就先减少拉弓次数，不要靠加重量解决。',
    sure: 'little', basis: '肩膀是射箭最常受伤的地方。一项 26 人的试验里，做 6 周肩胛稳定练习，肩膀活动范围变大，但力量没有明显增加，也没有测射箭成绩。',
    sources: [['射箭运动员肩胛练习 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13833017']], video: '射箭 体能 肩部训练',
  },
  swim: {
    label: '游泳', kind: 'other', a: ['游泳 A', 'pulldown squat chest cuff triceps core'], b: ['游泳 B', 'jump pulldown hinge row scap core'], more: 'legs', most: 3, big: [4, 6], small: [8, 12], focus: ['back'],
    about: '重点是划水的背、出发和转身蹬壁的腿，加上保护肩膀的外旋和肩胛练习。',
    outside: '力量放在游泳后面，或分开几个小时。肩膀练习少而精，每次不超过 5 个。',
    sure: 'some', basis: '综合 27 项研究，游泳加力量训练，似乎比只游泳进步更多，但哪种练法最好没有共识。',
    sources: [['游泳力量训练综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8804114'], ['游泳肩的运动预防 2022', 'https://pubmed.ncbi.nlm.nih.gov/35735465/']], video: '游泳 陆上 力量训练',
  },
  climb: {
    label: '攀岩', kind: 'other', a: ['攀岩 A', 'pulldown chest scap squat cuff core'], b: ['攀岩 B', 'pulldown row shoulder hinge biceps core'], more: 'legs', most: 3, big: [4, 6], small: [8, 12], focus: ['back', 'core'],
    about: '重点是拉的力量、肩膀稳定和核心，也补上攀岩练不到的推。组数少、强度高，把体力留给爬。',
    outside: '指力板和校园板先不要急着练，新手和中级爬友的手指容易受伤，正常爬就在练手指。',
    sure: 'some', basis: '综合研究里，专门的手指和上肢力量练习能提高测试成绩。综述建议每周 2 次、每个动作一两组高强度，手指和肩膀是最常受伤的地方。',
    sources: [['攀岩训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9806751'], ['攀岩力量与防伤综述 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/']], video: '攀岩 力量训练',
  },
  cycle: {
    label: '骑行', kind: 'other', a: ['骑行 A', 'squat hinge ham calf row core'], b: ['骑行 B', 'squat lunge glute chest pulldown core'], more: 'upper', most: 3, big: [4, 6], small: [8, 12], focus: LEGS,
    about: '重点是大重量、少次数的腿，不是在健身房里再练一次耐力。上半身和核心帮你长时间保持姿势。',
    outside: '力量课别放在长骑或间歇的前一天。',
    sure: 'some', basis: '有专门分析大重量训练对骑行表现的综合研究，但我们只看到了摘要，具体数字没有核对。安排参考的是长跑的研究。',
    sources: [['骑行大重量训练荟萃分析 2025', 'https://link.springer.com/article/10.1007/s00421-025-05883-2'], ['Llanos-Lagos 等 2024（长跑）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194/']], video: '骑行 力量训练',
  },
  golf: {
    label: '高尔夫', kind: 'other', a: ['高尔夫 A', 'throw squat ham row chest twist'], b: ['高尔夫 B', 'jump hinge lunge pulldown shoulder twist'], more: 'upper', most: 3, big: [5, 8], small: [8, 12], focus: LEGS,
    about: '重点是蹬地和转体的爆发力，不用在挥杆时加重物。',
    outside: '挥杆练习照常。打球当天早上不要练大重量。',
    sure: 'some', basis: '女子球员的研究里，力量和上下肢爆发力越好，杆头速度往往越快。这是关联，不等于练了就一定变快；直接试验大多用普通力量训练。',
    sources: [['高尔夫杆头速度荟萃分析 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11239735'], ['高尔夫力量训练综述 2021', 'https://pubmed.ncbi.nlm.nih.gov/34224506/']], video: '高尔夫 体能 力量训练',
  },
}
export const SPORTS = Object.keys(SPORT) as Sport[]
export const isSport = (goal: string): goal is Sport => goal in SPORT
export const SURE = { good: '研究较多', some: '有一些研究', little: '研究很少' }
