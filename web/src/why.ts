import { list, more, rule } from './page'
import { h } from './plan/ui'
import { SLOTS } from './plan/generate'
import { EVIDENCE, PAPERS, type Paper, type Point } from './plan/evidence'
import { SPORT, SPORTS, SURE, type Sport } from './plan/sports'

const ACSM: [string, string] = ['美国运动医学会 2026 年指南', 'https://pubmed.ncbi.nlm.nih.gov/41843416/']
const DOSE: [string, string] = ['Pelland 等 2025', 'https://pubmed.ncbi.nlm.nih.gov/41343037/']

const SPLIT: [string, string] = ['Ramos-Campo 等 2024', 'https://pubmed.ncbi.nlm.nih.gov/38595233/']
const ONCE: [string, string] = ['Remmert 等 2026（Sports Medicine）', 'https://doi.org/10.1007/s40279-026-02590-6']
const FAILURE: [string, string] = ['力竭与恢复时间的研究 2017', 'https://doi.org/10.1007/s00421-017-3725-7']
const GAP: [string, string] = ['连续练与隔天练的试验 2018', 'https://pubmed.ncbi.nlm.nih.gov/29967584/']


/** One sport: its movements and muscles, what training does, and the papers, numbered in the order of the text. */
function sportCard(sport: Sport) {
  const { a, b, label, sure } = SPORT[sport]
  const { moves, effects, limit } = EVIDENCE[sport]
  const papers = [...new Set([...moves, ...effects].flatMap((p) => p[2]))]
  const link = (p: Paper, text: string, name?: string) => h('a', { href: PAPERS[p][1], target: '_blank', rel: 'noopener', ...(name ? { ariaLabel: name } : {}) }, text)
  const points = (all: Point[]) =>
    h('dl', {}, ...all.flatMap(([title, text, refs]) => [h('dt', {}, title), h('dd', {}, text, ' ', ...refs.map((p) => link(p, `[${papers.indexOf(p) + 1}]`, PAPERS[p][0])))]))
  const slots = [...new Set(`${a[1]} ${b[1]}`.split(' '))].map((s) => SLOTS[s].label)
  const card = more(
    label,
    h('p', { className: 'quiet' }, SURE[sure]),
    h('h3', {}, '什么动作用到什么肌肉'),
    points(moves),
    h('h3', {}, '怎么练，有什么效果'),
    points(effects),
    ...(limit ? [h('p', { className: 'hint' }, limit)] : []),
    h('p', {}, '所以计划里排了：', slots.join('、'), '。'),
    h('h3', {}, '论文'),
    h('ol', { className: 'papers' }, ...papers.map((p) => h('li', {}, link(p, PAPERS[p][0])))),
  )
  card.id = `why-${sport}`
  return card
}

const KINDS = { ability: '跑和跳', ball: '球类', other: '骑车、滑雪、游泳等' }

/** Why the plans look as they do. Returns how to open the part of one sport. */
export function drawWhy(root: HTMLElement) {
  root.replaceChildren(
    h(
      'div',
      { className: 'page guide' },
      h('h1', {}, '规划依据'),
      h('p', {}, '每项运动都按同样的顺序写：先讲什么动作用到什么肌肉，再讲怎么练有什么效果，最后是论文链接。'),
      h('p', { className: 'quiet' }, '肌肉部分的论文，大多只看了摘要或节选。具体选哪个动作、每组几次，是我们按这些研究拼出来的，没有哪项试验直接测过这几份计划，也没有请教练审核。'),
      ...(['other', 'ball', 'ability'] as const).flatMap((kind) => [h('h2', {}, KINDS[kind]), ...SPORTS.filter((s) => SPORT[s].kind === kind).sort((a, b) => Number(b === 'cycle') - Number(a === 'cycle')).map(sportCard)]),
      h('h2', {}, '所有计划都用的规则'),
      more(
        '每周练几次、几组，怎么休息',
        h('p', {}, '计划的规则对照了 2026 年的训练指南和近几年的综合研究。研究说的是多数人的平均结果，不保证对每个人都最好。'),
        h('p', {}, '不管选哪种分法，都会用同样的五条标准检查：每周练几次、每周几组、一次几组、两次之间休息多久、核心够不够。'),
        h('h3', {}, '每种分法的依据'),
        rule('每次全身（每周 2–3 天最合适）', '每块肌肉一周能练 2–3 次，隔天练又正好休息够，所以天数少时优先用它。每周练 4 天以上还选全身，有的肌肉就要连着两天练，检查里会提醒。', ACSM, DOSE),
        rule('上下肢分开（每周 4 天最合适）', '每块肌肉每周 2 次，中间隔 2–3 天。综合 14 项研究，总组数一样时，分开练和全身练的增肌、力量效果没有明显差别，所以哪种方便用哪种。', SPLIT, ACSM),
        rule('推 / 拉 / 腿（每周 6 天最合适）', '没有找到专门比较推拉腿的高质量试验。它的依据来自上面几条通用规律：6 天时每块肌肉练 2 次，中间隔 3 天。只练 3–5 天时，有的肌肉一周只轮到 1 次，所以会在另一天补 1 个动作。', DOSE, SPLIT),
        rule('分部位练、自己选部位', '一次集中练一个部位，容易把很多组堆在一天。研究里，一块肌肉一次超过约 11 组后，再加就看不出明显好处了。所以每次最多排 11 组，再到另一天补 1 个动作，凑成每周 2 次。', ONCE, SPLIT),
        h('h3', {}, '休息和恢复'),
        rule('同一块肌肉，一般隔 48 小时再练', '卧推和深蹲的研究发现，留有余力时恢复较快；每组都做到力竭，要多花 24–48 小时。所以这里 3 组以内隔 1 天，普通训练隔 2 天，超过 11 组隔 3 天。', FAILURE, ['恢复时间的研究 2015', 'https://digitalcommons.wku.edu/cgi/viewcontent.cgi?article=1653&context=ijes']),
        rule('连着练两天也不是大问题', '一项 12 周的试验让 30 名年轻男性每周练 3 次全身，连续三天练和隔天练的进步差不多。所以休息日是为了练得更好、更舒服，错过一天不用紧张。', GAP),
        rule('按每个人的情况调整', '每次训练前会问睡眠、酸痛和精神。综合 56 项运动员研究，自己的感受比常用的仪器指标更能反映训练的疲劳。', ['Saw 等 2016（英国运动医学杂志）', 'https://doi.org/10.1136/bjsports-2015-094758'], ['个体化力量训练的综述', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636']),
        rule('睡不够，就少练一点', '连续几晚睡得少，会让深蹲、卧推这类多关节动作的力量下降。所以经常睡不到 6 小时的人，组数增加得更慢，每块肌肉也多休息一天。', ['睡眠与力量训练的综述 2018', 'https://pubmed.ncbi.nlm.nih.gov/29422383/']),
        rule('怎么估计你的恢复速度', '同一个动作一周内再练时，如果同样的重量少做 2 次以上，或者肌肉很酸，就算这次没恢复好。最近 8 次里有一半以上这样，算“偏慢”；6 次以上都没有，算“偏快”。这个算法是我们自己定的，没有经过研究验证。', ['个体化力量训练的综述', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636']),
        h('h3', {}, '组数、重量和动作'),
        rule('每个大肌群每周至少练 2 次', '这是指南的建议。每种分法默认都做到；如果选“不补”，检查里会告诉你哪块肌肉只练到 1 次。', ACSM, SPLIT),
        rule('增肌：每块大肌肉每周约 10 组', '组数多一些，长得多一些，但越往上加，好处越小。所以新手从约 6 组加到 10 组，有基础的加到 14 组，老手加到 18 组。帮忙发力的肌肉按半组算。', ACSM, DOSE),
        rule('核心每周练 2 次以上', '深蹲、硬拉这类动作也会用到核心，但有研究比较过，单独练核心时肌肉的发力比做弓步时更强。所以每种分法默认都有两天以上专门练核心。', ['Saeterbakken 等 2019', 'https://doi.org/10.1371/journal.pone.0212216']),
        rule('大动作放前面，动作做完整', '先做深蹲、卧推这类多关节动作，它们的力量进步更大；对肌肉增长来说，先后影响不大。做完整幅度，力量进步通常比只做半程好。', ['Nunes 等 2021', 'https://pubmed.ncbi.nlm.nih.gov/32077380/'], ['Pallarés 等 2021', 'https://pubmed.ncbi.nlm.nih.gov/34170576/']),
        rule('力量：重量要大，组数不用太多', '主要动作用较大的重量，每组 4–6 次。新手先用 5–8 次把动作练熟。同一个部位一周多练几次，对力量更有帮助。', ACSM, DOSE, ['Currier 等 2023（英国运动医学杂志）', 'https://doi.org/10.1136/bjsports-2023-106807']),
        rule('不用做到完全没力气', '增肌时，离做不动越近，效果可能稍好；长力量则看不出差别。普通人不必每组都做到力竭，所以计划让你留 1–3 次余力。', ACSM, ['Robinson 等 2024', 'https://doi.org/10.1007/s40279-024-02069-2']),
        rule('组间休息 75 秒到 3 分钟', '增肌时，休息超过 60 秒可能略有好处。长力量时要不要休息更久，研究结论不一致；大重量动作这里给 3 分钟，方便你恢复。', ['Singer 等 2024', 'https://doi.org/10.3389/fspor.2024.1429789'], ['Grgic 等 2018', 'https://pubmed.ncbi.nlm.nih.gov/28933024/']),
        rule('先加次数，再加重量', '一项 8 周的试验里，加重量和加次数的进步差不多，所以计划两种都用。', ['Plotkin 等 2022', 'https://doi.org/10.7717/peerj.14142']),
        rule('下次的重量怎么定', '第一次自己填。之后，每组都做到次数上限就加一级；在范围里就保持重量、多做 1 次；连续两次没到下限，或隔了 3 周以上没练，就减约一成。当天某一组比计划多 3 次以上或少 2 次以上，后面几组马上调整。先加次数再加重量有研究支持，具体加减多少是我们自己定的。', ['Plotkin 等 2022', 'https://doi.org/10.7717/peerj.14142']),
        rule('超级组：主要是省时间', '综合 19 项研究，两个动作轮流做，长期的力量和增肌效果和普通做法差不多，时间更短，但会觉得更累。练相近肌肉的两个动作放在一起，总量会下降，所以只配互不影响的小动作。', ['Zhang 等 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12011898/']),
        rule('递减组：也是省时间，不会长得更多', '综合 12 项研究，递减组的长期效果和普通做法差不多，但做的时候明显更累。所以每次最多排一个，只用在小动作上。“连续 3 次没进步才排”是我们自己定的，没有研究测过。', ['递减组的荟萃分析 2026', 'https://link.springer.com/article/10.1186/s40798-026-01012-1'], ['Sødal 等 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10390395/']),
        rule('塑形：想突出的部位多练，其他少练一点', '训练只能让肌肉变厚，改不了骨架。一项研究里，有经验的人每周做 10 组侧平举，8 周后肩膀中束厚了 3.3–4.6%，哑铃和绳索一样有效。计划给重点部位加三到七成的组数，其他大肌群减两成；加减多少是我们自己定的，没有试验直接测过这种搭配。', ['Larsen 等 2025', 'https://doi.org/10.3389/fphys.2025.1611468'], DOSE),
        rule('马甲线：练腹肌基本不能专门减肚子', '一篇综述把多项试验合起来，练某个部位没有让那里的脂肪减得更多。也有一项 16 名超重男性的试验看到腹部多减了一些，所以还有争议。能确定的是，练腹能让腹肌更强；能不能看出来，还要看体脂和天生的形状。', ['局部减脂的荟萃分析 2022', 'https://doi.org/10.5114/HM.2022.110373'], ['Brobakken 等 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10680576']),
        rule('减脂：练法和增肌一样', '控制饮食时加上力量训练，能多减一些脂肪、少掉一些肌肉，但体重不一定降得更多。另外每周做 150–300 分钟中等强度有氧，对健康有好处。', ['饮食减重加力量训练的荟萃分析', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12406911/'], ['世界卫生组织', 'https://www.who.int/europe/news-room/fact-sheets/item/physical-activity']),
        rule('练之前先热身', '热身一般能提高运动表现。但具体到力量训练，先做有氧、还是只用轻重量热身更好，研究结果不一致；热身能不能防受伤，也没有找到直接证据。所以这里只排约 8 分钟：先让身体发热，再活动当天要练的部位，最后用轻重量做 1–2 组。', ['热身与运动表现 2010', 'https://pubmed.ncbi.nlm.nih.gov/19996770/'], ['力量训练前热身的综述 2021', 'https://revistas.rcaap.pt/motricidade/article/view/21143'], ['热身研究的不足', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10798919/']),
        rule('有氧每周做多少', '世界卫生组织建议成年人每周做 150–300 分钟中等强度，或 75–150 分钟高强度的有氧。计划从每次 15–30 分钟开始，6 周里慢慢加；选 3 次或 5 次，最后能到 150 分钟。怎么加、放在哪天，是我们自己定的。', ['世卫组织 2020 年指南', 'https://www.ncbi.nlm.nih.gov/books/NBK566048/']),
        rule('有氧可以和力量一起练', '同时练有氧，不会明显拖累肌肉和最大力量。想练爆发力，两者最好隔开几个小时。', ['Schumann 等 2022', 'https://doi.org/10.1007/s40279-021-01587-7']),
        rule('练力量也对健康有好处', '综合 16 项长期跟踪研究，做力量训练的人，全因死亡风险低 10–17%，每周 30–60 分钟左右时最明显。这是观察到的关联，不能证明是因果。', ['Momma 等 2022（英国运动医学杂志）', 'https://doi.org/10.1136/bjsports-2021-105061']),
        rule('不强制安排减量周', '一项 9 周的试验中，中途停练一周没有让肌肉长得更多，腿部力量的进步反而少一点。觉得很累、睡不好或关节不舒服时，自己休息几天就好。', ['Coleman 等 2024', 'https://doi.org/10.7717/peerj.16777']),
        rule('跳跃：每周 1–2 次，数量不用多', '一篇足球方面的综述建议每次约 80 跳以内，隔 24–48 小时，在不累的时候做，落地姿势最重要；同时说明最佳安排还没有定论。另一项研究里，每周超过 500 跳反而没有好处。', ['跳跃训练的综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9230747'], ['跳跃与腿部弹性 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10105022']),
        h('h3', {}, 'AI 定制'),
        rule('AI 的计划只当参考', '10 名教练给早期 AI 写的增肌和力量计划打分，总体只是中等，认为需要有人把关。所以 AI 只能从动作库里选动作，组数、次数和时间都要过规则；你也可以看到它会收到什么内容。', ['教练评价 AI 计划 2025', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12492345/']),
        h('h3', {}, '下面这些没有直接的研究依据'),
        list('练之前那三个问题，选到哪一档就减几组', '补练的动作放在哪一天', '同类动作里具体选哪一个', '一个计划为什么是 6 周，组数为什么逐周增加', '每次加 1 公斤或 2.5 公斤', '新手、有基础、老手各练多少组的具体分界'),
        h('p', {}, '这些是按常见做法定的，也没有请教练审核过。你可以随时换动作、加减组数，或改重量。'),
      ),
      more(
        '动作提醒的依据',
        h('p', {}, '怎么做对，主要来自教练和物理治疗师的公开教学；为什么危险、谁不能做，来自下面的指南和论文。多数论文只看了摘要或节选。'),
        rule('腹式呼吸：先吐光，再吸气', '先吐光，肋骨会往下收，再吸气时更容易吸到肚子和腰两侧。有 14 名学生参加的测试里，躺着把气用力吐光时，腹横肌一带用力最明显；平板支撑时，绷着肚子吸气也会让它用力。不过没有找到试验，直接比较“先吐”和“先吸”哪个练得更好。', ['呼吸方式与腹肌 2023', 'https://link.springer.com/article/10.1038/s41598-023-37629-5']),
        rule('深蹲：能蹲到底就蹲到底', '综合 15 项研究的综述认为，动作做对时，蹲到底对膝盖是安全的。另一项 10 周的试验里，蹲到底的人，臀部和大腿内侧长得比只蹲一半的多，大腿前侧差不多。腰卷起来、脚跟抬起来或疼，就停在那之前。', ['全蹲与膝盖的综述 2024', 'https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2024.1477796/full'], ['Kubo 等 2019', 'https://link.springer.com/article/10.1007/s00421-019-04181-y']),
        rule('蹲不到底：先看脚踝和髋，再看胫骨前肌', '研究里最常见的原因是脚踝往前弯得不够，其次是髋弯得不够；体重和腰围大也会影响。胫骨前肌有关系，但不是唯一原因：101 人的研究里，勾脚的力量只在女性身上和蹲得深有较弱的关联；另一项 18 人的研究里，蹲不下去的人，这块肌肉反而用力更多，作者猜是在帮别处补偿。自己试一下：垫高脚跟后明显蹲得更深，多半是脚踝卡住了。', ['蹲的深度与力量、活动度 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4415844'], ['能不能全蹲的比较', 'https://www.sciencedirect.com/science/article/abs/pii/S1360859224002894'], ['垫高脚跟与深度', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8439674']),
        rule('用力时呼气，不要憋着', '举重物时憋气，血压会一下子冲得很高，也可能头晕或晕倒。健康的人做大重量时，常用短暂憋气来稳住腰；有高血压或心脏病的人不要这样做。', ['美国运动医学会：高血压与运动', 'https://acsm.org/exercise-for-the-prevention-and-treatment-of-hypertension/'], ['美国心脏协会 2023 年声明', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11209834']),
        rule('一个人卧推必须有保护', '法医报告里有几起死亡，都是独自卧推时杠压住脖子或胸口，其中一人只用了约 33 公斤，还有一人是教练，保险杠放得太低。美国急诊统计里，约三分之二的力量训练受伤是被重物砸到。', ['两起卧推死亡的报告', 'https://ojp.gov/ncjrs/virtual-library/abstracts/traumatic-asphyxia-weightlifters'], ['卧推死亡个案 2021', 'https://www.mdpi.com/2673-6756/2/1/1/htm'], ['美国急诊数据 1990–2007', 'https://www.nationwidechildrens.org/newsroom/news-releases/2010/03/new-national-study-examines-weight-training-related-injuries']),
        rule('硬拉时不要让背越来越圆', '综述认为，大重量硬拉时腰椎受的剪切力，超过了给工人定的安全线。不过“弯腰一定会伤腰”在活人身上还没有定论，所以这里的说法是：重量大时保持背直，背变圆就停。', ['硬拉与腰部受力的综述 2022', 'https://pubmed.ncbi.nlm.nih.gov/34875981/'], ['反方意见的整理', 'https://www.strongerbyscience.com/lumbar-flexion/']),
        rule('硬拉尽量双手正握', '一项研究看了硬拉时二头肌肌腱断裂的视频，断的都是手心朝前的那只手。', ['硬拉与二头肌断裂的视频研究', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8237209']),
        rule('侧平举、直立划船不抬过肩膀', '这两个动作抬得比肩膀高，和肩膀里夹着疼的迹象有关联。这是观察到的关联，不能证明一定是它造成的。', ['力量训练与肩峰撞击', 'https://pubmed.ncbi.nlm.nih.gov/24077379/']),
        rule('推过头顶时，肩膀不用硬往下压', '手举过头时，肩胛骨本来就要跟着往上转。物理治疗师和教练不建议这时还把它夹紧压住。这是专业意见，没有找到直接的试验。', ['Mike Reinold：训练时怎么提示肩胛骨', 'https://mikereinold.com/?p=16838'], ['写给物理治疗师的推举文章', 'https://www.physio-network.com/blog/best-damn-overhead-press-article-physios/']),
        rule('骨质疏松：不做负重弯腰和扭腰', '专家共识建议避开快速、反复、负重或到极限的弯腰和扭转，改用折胯，也要少做容易摔倒的动作。', ['Too Fit To Fracture', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5101068'], ['英国骨质疏松运动共识 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9304091']),
        rule('青光眼：头不要低过心脏，也不要憋气', '头低脚高的姿势会让眼压明显升高，憋气举重也会。', ['约翰斯·霍普金斯 Wilmer 眼科', 'https://learn.wilmer.jhu.edu/glaucomabook/chapter_how_should_you_change_your_life.html'], ['美国眼科学会', 'https://aao.org/eyenet/article/glaucoma-and-exercise']),
        rule('怀孕和产后', '怀孕中后期平躺着练，流回身体和胎儿的血会变少。产后如果用力时肚子中间鼓起来，英国医院的物理治疗建议先不做仰卧起坐和卷腹。', ['怀孕期间可以运动吗（NCBI）', 'https://www.ncbi.nlm.nih.gov/books/NBK582697/'], ['伦敦大学学院医院：腹直肌分离', 'https://uclh.nhs.uk/patients-and-visitors/patient-information-pages/advice-and-management-diastasis-rectus-abdominis']),
        rule('水里不要比憋气', '健康的游泳者也会在水下昏过去。下水前连续大口喘气更危险，因为它会推迟想换气的感觉。', ['美国疾控中心报告 2015', 'https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6419a3.htm']),
        rule('尿像浓茶，马上去医院', '一下子练得太多，尤其是慢慢放下的动作，肌肉可能严重受损，伤到肾。深色的尿是需要马上就医的信号。', ['运动性横纹肌溶解综述 2017', 'https://link.springer.com/article/10.1007/s40279-017-0689-z']),
        h('h3', {}, '下面这些没有直接的研究依据'),
        list('每个动作具体停几秒、放几秒', '“留 2 次余力”里的次数', '哪些动作归成一类、用同一段提醒'),
      ),
      more(
        '身体情况怎么影响计划',
        h('p', {}, '第一次用时，先填年龄、体型、运动量、疾病和旧伤。以后在“我的”里随时可以改。'),
        rule('什么时候先看医生', '美国运动医学会现在看三点：最近有没有在运动，有没有心血管、代谢或肾脏疾病或相关症状，想练多大强度。活动时胸痛、头晕、异常气喘的人，应该先停下并看医生。', ['运动前健康筛查的研究 2017', 'https://pubmed.ncbi.nlm.nih.gov/28557860/'], ['新版筛查建议的说明', 'https://www.researchgate.net/publication/301627598_New_Preparticipation_Health_Screening_Recommendations_What_Exercise_Professionals_Need_To_Know']),
        rule('高血压、心脏病、糖尿病', '美国心脏协会认为，血压控制好的人可以做中低强度力量训练，注意呼吸，吃降压药的人练完要多放松一会儿；慢性病人用较轻重量、较多次数更稳妥；糖尿病人练前练后要测血糖，有严重眼底病变不能做高强度力量。', ['美国心脏协会 2023 年声明', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11209834']),
        rule('未成年人', '建议每个动作 1–2 组、每组 6–15 次，每周 2–3 天，有人指导，成熟之前不试最大重量，也不比举重。设计合理的力量训练不会过度压迫生长板。', ['青少年力量训练综述 2009', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3445252']),
        rule('60 岁以上', '每个动作 2–3 组、最大重量的 55–80%，比只做 1 组更轻的效果好；练平衡有助于防摔倒。这里先从轻的开始，再慢慢加。', ['美国心脏协会 2023 年声明', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11209834'], ['美国体能协会老年人声明 2019', 'https://pubmed.ncbi.nlm.nih.gov/31343601/']),
        rule('男女用同样的练法', '综合 29 项研究，男性增加的肌肉绝对量稍多，但按原来的比例算，男女几乎一样。', ['Refalo 等 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11869894/']),
        rule('不用按月经周期改计划', '目前的证据没有显示，月经周期的不同阶段会影响力量表现或训练效果。不舒服的时候，当然可以减量。', ['月经周期与力量训练综述 2023', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10076834/']),
        h('h3', {}, '下面这些是保守的做法，没有直接的研究依据'),
        list('BMI 30 以上先不安排跳跃', '具体减几组、每组最少几次', '最近没运动就按新手安排', '旧伤部位优先选压力小的动作', '13 岁以下和孕产期不出计划'),
      ),
      more(
        '饮食建议的依据',
        rule('每天消耗多少', '先按 Mifflin 公式算躺着不动的消耗，再乘以活动量。有研究在 43 名中国年轻人身上验证，这个公式比较合适；但在中国老年人身上会偏高；另一项 315 人的研究里，更准的是另一个公式。对个人来说可能差一两百千卡，所以要看体重变化来调。', ['Rao 等 2012', 'https://doi.org/10.1186/2047-783X-17-26'], ['315 名中国成年人的研究 2019', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6695646'], ['中国老年人的研究 2026', 'https://doi.org/10.3390/nu18020344']),
        rule('体脂率只占一半', '有研究测了 90 名经常运动的年轻人，按去脂体重算的公式，约八成的人误差在一成以内，比常用的几个公式都准。但家用体脂秤本身不准：对比过的 15 种设备里，总误差大多不超过 8 个百分点，最差的有 12.6 个。所以体脂率可以不填；填了也只让它决定一半，另一半仍按身高体重算。各占一半是我们定的，不是论文里的做法。', ['ten Haaf 和 Weijs 2014', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4183531'], ['15 种体脂设备的对比 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10404482']),
        rule('算出你自己的代谢', '记录满 10 天饮食、6 次体重，前后隔两周以上，就用“吃的热量减去体重变化折合的热量”倒推实际消耗。美国国立卫生研究院的团队用类似的思路，在 140 人身上验证过。他们也发现，每天称重、满 28 天以上才比较准，所以前几周仍然以公式为主。我们的算法是简化版。', ['Sanghvi 等 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4515869'], ['用体重估算摄入的研究 2011', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3127505']),
        rule('训练日多吃碳水，休息日少一点', '力量训练会消耗肌肉里储存的碳水，综述认为应该按训练量来安排。不过单块肌肉不超过 10 组、又吃过饭的话，多吃碳水不一定能让你练得更好。所以这里只做小调整，一周的总量不变；它更多是为了吃得顺，不保证多长肌肉。', ['Henselmans 等 2022', 'https://doi.org/10.3390/nu14040856'], ['碳水安排的综述 2019', 'https://pubmed.ncbi.nlm.nih.gov/31100798/']),
        rule('休息日蛋白质不减，练完也不用赶着喝蛋白粉', '决定肌肉增长的主要是一天的蛋白质总量，不是练完多快吃到。分到三四餐，每餐大约每公斤体重 0.4 克就可以。', ['蛋白质时间的荟萃分析 2013', 'https://link.springer.com/article/10.1186/1550-2783-10-53'], ['Schoenfeld 和 Aragon 2018', 'https://doi.org/10.1186/s12970-018-0215-1']),
        rule('减脂：每天最多少吃 500 千卡', '少吃到 500 千卡左右时，力量训练就很难再长肌肉了。每周减体重的 0.7%，比减 1.4% 更能保住肌肉和力量。', ['Murphy 和 Koehler 2022', 'https://pubmed.ncbi.nlm.nih.gov/34623696/'], ['Garthe 等 2011', 'https://pubmed.ncbi.nlm.nih.gov/21558571/']),
        rule('增肌：只多吃一点', '多吃 5% 和多吃 15% 比，体重涨得更快主要是多长了脂肪。不过这项试验只有 17 人完成。', ['Helms 等 2023', 'https://doi.org/10.1186/s40798-023-00651-y']),
        rule('蛋白质：每公斤体重约 1.6 克', '综合 49 项试验，超过每公斤 1.6 克后，多数人不会再多长肌肉。减脂时这里按 2 克算，是为了保险，证据没有那么充分。', ['Morton 等 2018（英国运动医学杂志）', 'https://doi.org/10.1136/bjsports-2017-097608'], ['Nunes 等 2022', 'https://doi.org/10.1002/jcsm.12922']),
        rule('碳水和脂肪：比例不是关键', '两项大型试验里，低脂和低碳水减掉的体重差不多，关键是总热量和能不能坚持。这里脂肪按 25% 算，在中国建议的 20–30% 之内。因为蛋白质提高了，碳水有时会略低于中国建议的 50–65%。', ['Sacks 等 2009（新英格兰医学杂志）', 'https://doi.org/10.1056/NEJMoa0804748'], ['Gardner 等 2018（美国医学会杂志）', 'https://doi.org/10.1001/jama.2018.0245'], ['中国膳食营养素参考摄入量', 'https://www.nhc.gov.cn/wjw/yingyang/201710/fdade20feb8144ba921b412944ffb779/files/1739783563332_90405.pdf']),
        rule('训练前可以吃点碳水', '练得久（45 分钟以上）或者空腹了一夜时，练前吃碳水能多做一些。平时吃饱了练，差别不大。', ['King 等 2022', 'https://doi.org/10.1007/s40279-022-01716-w'], ['Henselmans 等 2022', 'https://doi.org/10.3390/nu14040856']),
        rule('不要吃得太少', '长期吃得比练得少太多，会影响激素、月经、骨骼、免疫和情绪，男女都会。所以建议不会低于你躺着不动的消耗。如果月经停了，或一直很累、总受伤，请多吃一些并去看医生。', ['国际奥委会 2023 年共识', 'https://doi.org/10.1136/bjsports-2023-106994']),
        rule('拍照估算有多准', '有研究让 AI 看照片估热量，平均误差约 36%；另一项里，AI 认食物的正确率有 93%，但估大份食物的重量很不准。所以一定要自己改克数。', ['三种 AI 的比较 2025', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12513282/'], ['用 ChatGPT 估算的研究 2025', 'https://pubmed.ncbi.nlm.nih.gov/40004936/']),
        h('h3', {}, '下面这些没有直接的研究依据'),
        list('练 1 组多配多少碳水：每公斤体重 0.05 克，最多 1 克', '“久坐但每周练 2–4 次”按 1.55 倍算，是在两档标准之间取的中间值', '热量下限：不低于躺着不动的消耗，女性一般不低于 1200、男性不低于 1500 千卡，这是常用的保守线', '按体重变化每次加减 100 或 150 千卡', '常见份量，比如一小碗米饭 150 克，只是大概'),
      ),
    ),
  )
  return (sport: string) => {
    const card = root.querySelector<HTMLDetailsElement>(`#why-${sport}`)
    if (!card) return
    card.open = true
    card.scrollIntoView({ block: 'start' })
  }
}
