import type { Sport } from './sports'

/** A name and a link for every paper about a sport. */
export const PAPERS = {
  pedal: ['踩踏肌电综述 2009', 'https://pubmed.ncbi.nlm.nih.gov/18093842/'],
  thigh: ['骑行时的大腿肌肉 2016', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4983295'],
  pro: ['职业车手的肌肉使用', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7988189/'],
  stand: ['坐着和站着爬坡 2020', 'https://pubmed.ncbi.nlm.nih.gov/32922629/'],
  cycle: ['骑行大重量训练荟萃分析 2025', 'https://link.springer.com/article/10.1007/s00421-025-05883-2'],
  polar: ['训练强度分配荟萃分析', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11329428'],
  cycleHurt: ['职业公路车手的劳损 2010', 'https://pubmed.ncbi.nlm.nih.gov/20847225/'],
  cycleBack: ['骑行与腰痛综述', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5315261'],
  bone: ['公路车手的骨密度综述', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3554602'],
  jumpEmg: ['起跳时每块肌肉的贡献', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1215494'],
  depth: ['下蹲深度与起跳肌电', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11208864'],
  complex: ['力量加跳跃的综合研究 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12903741/'],
  three: ['三种力量训练的比较 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12705363/'],
  fast: ['跑得越快，哪些肌肉越出力 2012', 'https://pubmed.ncbi.nlm.nih.gov/22573774/'],
  sprint: ['冲刺肌电荟萃分析 2025', 'https://www.mdpi.com/2076-3417/15/9/4959'],
  hamForce: ['冲刺加速与大腿后侧', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4689850'],
  run: ['长跑力量训练荟萃分析 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11258194/'],
  badLunge: ['羽毛球跨步肌电', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11944875/'],
  badLeg: ['羽毛球腿部肌肉研究 2026', 'https://www.mdpi.com/2076-3417/16/2/1120'],
  smash: ['羽毛球杀球的肩部肌肉 2025', 'https://www.frontiersin.org/articles/10.3389/fspor.2025.1596670/full'],
  bad: ['羽毛球力量训练综述 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12176550/'],
  badJump: ['羽毛球跳跃训练荟萃分析 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10963376/'],
  spike: ['排球扣球的肩部肌肉', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7727420'],
  spikeSpot: ['击球点与肩部负担', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7256809'],
  volJump: ['排球跳跃训练荟萃分析 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7429440'],
  vol: ['排球防伤和表现综述 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13341738/'],
  shoot: ['投篮的肌肉配合 2024', 'https://www.jssm.org/jssm-23-571.xml-Fulltext'],
  basCalf: ['篮球动作与小腿 2021', 'https://www.mdpi.com/2076-3417/11/3/984'],
  basJump: ['篮球跳跃训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9729929/'],
  bas: ['篮球复合训练荟萃分析 2025', 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2025.1669334/full'],
  kick: ['踢球时的大腿内侧', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8012386'],
  cut: ['变向时的腿部肌肉', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7739774'],
  foot: ['足球肌肉损伤的预防与治疗 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7212929'],
  footJump: ['足球跳跃训练综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9230747'],
  serve: ['网球发球的肩部肌肉顺序', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2465270'],
  serveTrunk: ['网球发球的躯干肌肉', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2770553'],
  stroke: ['网球击球的发力顺序', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12101678/'],
  tenServe: ['网球发球速度荟萃分析 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11747802/'],
  tenJump: ['网球跳跃训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9729950'],
  ttLeg: ['乒乓球腿部综述', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9330838/'],
  women: ['女子球类跳跃训练 2025', 'https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2025.1639477/pdf'],
  skiKnee: ['高山滑雪转弯时的腿部负担 2022', 'https://www.frontiersin.org/articles/10.3389/fspor.2022.829195'],
  skiEmg: ['业余滑雪的大腿前侧肌电 2011', 'https://www.jssm.org/jssm-10-81.xml-Fulltext'],
  skiTired: ['业余滑雪者的腿部疲劳 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5117052'],
  skiHurt: ['业余滑雪防伤综述 2013', 'https://link.springer.com/article/10.1007/s40279-013-0032-2'],
  arcElite: ['高水平射箭者的肌肉使用 2018', 'https://doi.org/10.23736/s0022-4707.17.07826-4'],
  arcArms: ['拉弓手和持弓手的肌肉', 'https://www.cambridge.org/core/product/973E62D2D3C41C1C5A14528B64FC2BE6'],
  arc: ['射箭运动员肩胛练习 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13833017'],
  swimEmg: ['自由泳肌电综述 2023', 'https://www.jssm.org/jssm-22-1.xml-Fulltext'],
  swim: ['游泳力量训练综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8804114'],
  swimHurt: ['游泳肩的运动预防 2022', 'https://pubmed.ncbi.nlm.nih.gov/35735465/'],
  pull: ['指尖引体向上肌电 1995', 'https://pubmed.ncbi.nlm.nih.gov/7553008/'],
  lock: ['攀岩锁定姿势的肌肉 2023', 'https://www.frontiersin.org/articles/10.3389/fspor.2023.1251089'],
  climb: ['攀岩训练荟萃分析 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9806751'],
  climbHurt: ['攀岩力量与防伤综述 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/'],
  golfEmg: ['高尔夫挥杆肌电综述 2012', 'https://pubmed.ncbi.nlm.nih.gov/22542769/'],
  golfSpeed: ['高尔夫杆头速度荟萃分析 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11239735'],
  golf: ['高尔夫力量训练综述 2021', 'https://pubmed.ncbi.nlm.nih.gov/34224506/'],
} satisfies Record<string, [string, string]>
export type Paper = keyof typeof PAPERS
/** What someone does, what follows from it, and the papers that say so. */
export type Point = [string, string, Paper[]]

/** For each sport: which movement uses which muscles, then which training has which effect. */
export const EVIDENCE: Record<Sport, { moves: Point[]; effects: Point[]; limit?: string }> = {
  jump: {
    moves: [
      ['蹬地起跳', '臀大肌、大腿前侧、大腿后侧和小腿一起伸直髋、膝、踝。其他肌肉也贡献了不少。', ['jumpEmg']],
      ['起跳前往下蹲', '蹲得深浅不同，臀、大腿前侧外侧和小腿的用力也会变。', ['depth']],
    ],
    effects: [
      ['大重量深蹲和跳跃，在同一次训练里交替做', '比只练力量，纵跳平均多进步 2.5 厘米。', ['complex', 'three']],
    ],
  },
  speed: {
    moves: [
      ['起步加速', '大腿后侧对向前的推力很关键。', ['hamForce']],
      ['全速冲刺', '速度越快，大腿后侧和臀大肌越用力。每秒 7 米以上，要靠髋部的肌肉加快步频。', ['sprint', 'fast']],
    ],
    effects: [
      ['力量和跳跃交替练', '比只练力量，20 米冲刺平均快 0.1 秒。', ['complex', 'three']],
    ],
  },
  run: {
    moves: [
      ['中低速跑', '每秒 7 米以内，小腿对加大步幅的贡献最大。', ['fast']],
      ['提速和冲刺', '髂腰肌、臀大肌和大腿后侧越来越用力，帮你加快步频。', ['fast']],
    ],
    effects: [
      ['用最大重量八成以上练腿', '跑步成绩更好。综合了 38 项研究、894 名跑者。', ['run']],
      ['大重量加跳跃', '可能比只练大重量更好；只练跳跃则效果不明显。', ['run']],
    ],
  },
  badminton: {
    moves: [
      ['跨步救球、上网', '大腿前侧出力最多，防守跨步时臀部更重要，核心也要稳住身体。', ['badLunge', 'badLeg']],
      ['起跳', '臀、大腿前后侧和小腿。这一条借用了一般起跳的研究。', ['jumpEmg']],
      ['杀球、高远球', '肩膀和肩胛周围的许多肌肉一起工作。这项研究测了 20 名高水平球员的 15 块肩部肌肉。', ['smash']],
    ],
    effects: [
      ['练腿部力量和跳跃', '对起跳和移动最有帮助，来自 14 项研究。', ['bad']],
      ['练大重量', '杀球速度提高了 15%，但只有一项 24 人的研究。', ['bad']],
      ['跳跃训练', '灵活性也会改善，但证据可靠程度较低。', ['badJump']],
    ],
  },
  volleyball: {
    moves: [
      ['起跳', '臀、大腿前后侧和小腿。这一条借用了一般起跳的研究。', ['jumpEmg']],
      ['扣球引臂', '肩前束、冈上肌和冈下肌用力最大。', ['spike']],
      ['扣球击球', '肩袖稳住关节，球速和手臂内旋的力量有关。击球点太靠后或太靠外，肩膀更吃力。', ['spike', 'spikeSpot']],
    ],
    effects: [
      ['跳跃训练', '明显提高纵跳。', ['volJump']],
      ['平衡、跳跃、大腿后侧和髋部一起练', '在青少年球类里约减少四成受伤，针对排球本身的研究还很少。', ['vol']],
    ],
  },
  basketball: {
    moves: [
      ['投篮', '腿、核心和手臂配合发力。投得越远，大腿前侧和小腿的参与方式会变。', ['shoot']],
      ['起跳和落地', '臀、大腿前后侧和小腿。', ['jumpEmg', 'basCalf']],
      ['急停变向', '大腿内侧和大腿后侧负担大。这一条借用了足球等项目的研究。', ['cut']],
    ],
    effects: [
      ['跳跃训练', '弹跳、冲刺、变向、平衡和力量都有提高。', ['basJump']],
      ['力量和跳跃结合', '对弹跳和变向也有帮助，不过只有 7 项试验。', ['bas']],
    ],
  },
  football: {
    moves: [
      ['踢球', '踢球腿往后摆时，大腿内侧的长收肌最用力。', ['kick']],
      ['变向', '大腿内侧和大腿后侧负担大。', ['cut']],
      ['冲刺', '速度越快，大腿后侧和臀大肌越用力。', ['sprint']],
    ],
    effects: [
      ['北欧腿弯举', '大腿后侧拉伤的风险约降低 65%。', ['foot']],
      ['练大腿内侧', '腹股沟问题的可能性约降低 41%。', ['foot']],
      ['少量全力的跳跃', '有助于爆发力。一次约 80 跳以内，隔 24–48 小时，在不累时做。', ['footJump']],
    ],
    limit: '防伤研究的对象大多是男球员。',
  },
  tennis: {
    moves: [
      ['发球', '先是斜方肌、前锯肌稳住肩胛，接着三角肌抬臂，再由肩袖稳住关节。腹部和腰背也参与转体。', ['serve', 'serveTrunk']],
      ['正手、反手', '发力从躯干传到手臂。', ['stroke']],
    ],
    effects: [
      ['力量训练', '发球速度小幅提高，来自 16 项试验。', ['tenServe']],
      ['力量、药球、平衡和跳跃结合', '效果可能更大；只练核心则看不出作用。', ['tenServe']],
      ['跳跃训练', '有专门的综合研究，计划里用它练蹬地。', ['tenJump']],
    ],
  },
  tabletennis: {
    moves: [
      ['正手拉弧圈', '腿部是发力的来源，也负责控制和稳定。来自 19 项研究的综述。', ['ttLeg']],
    ],
    effects: [
      ['练腿、转体和肩部', '没有找到专门针对乒乓球健身效果的可靠综述。这份安排参考的是网球和羽毛球的研究。', ['tenServe', 'bad']],
    ],
  },
  ball: {
    moves: [
      ['起跳', '臀、大腿前后侧和小腿。', ['jumpEmg']],
      ['变向', '大腿内侧和大腿后侧负担大。', ['cut']],
      ['投掷、扣杀', '肩膀前侧用力，肩袖稳住关节。这一条借用了排球扣球的研究。', ['spike']],
    ],
    effects: [
      ['跳跃训练', '女子足球、篮球、手球和排球运动员的弹跳和变向都有提高。', ['women']],
      ['力量和跳跃交替练', '比只练力量，弹跳和冲刺进步更多。', ['complex']],
    ],
  },
  ski: {
    moves: [
      ['转弯、压弯', '大腿前侧长时间在半蹲里用力，一边撑住，一边慢慢放低。', ['skiKnee', 'skiEmg']],
      ['连续滑几个小时', '滑 4 小时后，大腿后侧慢放时的力量两腿都下降，第二天还没完全恢复。研究对象是 24 名业余滑雪者。', ['skiTired']],
    ],
    effects: [
      ['练慢慢下放的动作', '论文作者根据上面的疲劳结果这样建议。还没有证据说明这样练能减少受伤。', ['skiTired', 'skiHurt']],
    ],
    limit: '这里测的是双板。单板没有查到合适的论文，安排是按双板推的。',
  },
  archery: {
    moves: [
      ['拉弓的手', '用到肱二头肌。高水平的人更多用斜方肌下部，手臂用得更少。', ['arcArms', 'arcElite']],
      ['持弓的手', '肩中束和肱三头肌撑住弓。', ['arcArms']],
    ],
    effects: [
      ['6 周肩胛稳定练习', '肩膀活动范围变大，但力量没有明显增加，也没有测射箭成绩。只有 26 人。', ['arc']],
    ],
  },
  swim: {
    moves: [
      ['自由泳划水', '研究最多的是肱三头肌、胸大肌、背阔肌和肱二头肌。综述统计的是测了哪些肌肉，没有给用力大小排名。', ['swimEmg']],
      ['打腿、出发和转身', '测过的有大腿前后侧、小腿和腹背，但研究很少。', ['swimEmg']],
    ],
    effects: [
      ['游泳加力量训练', '似乎比只游泳进步更多，但哪种练法最好没有共识。综合了 27 项研究。', ['swim']],
      ['肩外旋和肩胛练习', '用来预防“游泳肩”，少而精就好，每次不超过 5 个。', ['swimHurt']],
    ],
  },
  climb: {
    moves: [
      ['手指抓小点、往上拉', '手指屈肌和小臂的肱桡肌最用力，肱二头肌大约只有它们的一半。只测了 7 名攀岩者。', ['pull']],
      ['单手锁定', '手臂弯曲的角度不同，肱二头肌、斜方肌和背阔肌的参与也不同。', ['lock']],
    ],
    effects: [
      ['专门的手指和上肢力量练习', '测试成绩会提高。', ['climb']],
      ['每周 2 次，每个动作一两组高强度', '这是综述的建议。手指和肩膀最常受伤，所以计划不排指力板。', ['climbHurt']],
    ],
  },
  cycle: {
    moves: [
      ['脚往下踩', '大腿前侧，尤其是内外两侧的股四头肌。从最高点到下踩的一半左右最用力，是主要的动力。', ['pedal', 'thigh']],
      ['踩到后半段', '大腿后侧参与伸髋。具体在哪个角度最用力，不同研究的结果不一样。', ['thigh']],
      ['加大功率', '职业车手从最大功率的七成左右开始，臀大肌、大腿后侧、大腿前侧中间和小腿前侧，在一圈里出力的范围都变大。', ['pro']],
      ['站起来爬坡', '大腿前侧比坐着更用力，也更耗能。', ['stand']],
      ['长时间趴在车把上', '靠背和核心稳住身体。腰痛的车手里，常见核心左右发力不平衡、背部耐力差、腰弯得更多。', ['cycleBack']],
    ],
    effects: [
      ['每周 2 次大重量练腿，连续 8 周以上', '计时和坚持到力竭的成绩有中等提高，踩踏更省力一点，冲刺功率更高。综合了 17 项研究、262 名骑手。', ['cycle']],
      ['每次约 4 个腿部动作，双腿和单腿都有，每个 3–4 组，每组最多 7 次', '这是论文作者的建议。计划就按这个思路排，新手会先少做几组。', ['cycle']],
      ['大重量练腿不能代替骑车', '最大摄氧量和乳酸阈功率没有因此提高，这两样要靠骑。体重也没有影响到结果。', ['cycle']],
      ['骑车时大部分轻松骑，少量高强度', '这种“两头多、中间少”的练法，对最大摄氧量稍好，主要见于 12 周以内和高水平的人；计时成绩没有更好。', ['polar']],
      ['顾好腰、膝盖和骨头', '109 名职业车手的劳损里，腰占 45%、膝盖占 23%。公路车手的骨密度常常偏低，尤其是腰椎。计划因此安排了硬拉和核心，但能不能减少受伤，还没有查到直接证明。', ['cycleHurt', 'bone']],
    ],
    limit: '力量训练那项骑行研究的可靠程度总体偏低，女骑手只有 60 人。每周骑几次间歇、赛前减量一周，是常见做法，不是论文里的数字。',
  },
  golf: {
    moves: [
      ['下杆加速', '胸大肌、肩胛下肌和背阔肌最用力，手腕的屈肌也很强。后侧腿比前侧腿更用力。', ['golfEmg']],
    ],
    effects: [
      ['练力量和上下肢爆发力', '力量和爆发力越好的女球员，杆头速度往往越快。这是关联，不等于练了就一定变快。', ['golfSpeed']],
      ['普通的力量训练', '直接试验大多用的是它，不需要在挥杆时加重物。', ['golf']],
    ],
  },
}
