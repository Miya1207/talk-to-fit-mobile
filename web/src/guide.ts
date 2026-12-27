import { APPLE, h } from './plan/ui'

const steps = (...items: string[]) => h('ol', {}, ...items.map((text) => h('li', {}, text)))
const list = (...items: string[]) => h('ul', {}, ...items.map((text) => h('li', {}, text)))
const more = (title: string, ...children: Node[]) => h('details', { className: 'card' }, h('summary', {}, h('b', {}, title)), ...children)

const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
const phone = () => APPLE || /Android/i.test(navigator.userAgent)
/** Browsers inside chat apps can neither install the page nor keep its data safe. */
const inChat = () => /MicroMessenger|QQ\/|Weibo|DingTalk|aweme/i.test(navigator.userAgent)

/** A rule of the plan, how sure the research is, and where it comes from. */
const rule = (title: string, text: string, ...sources: [string, string][]) =>
  h(
    'section',
    { className: 'rule' },
    h('h3', {}, title),
    h('p', {}, text),
    h('p', { className: 'quiet' }, '出处：', ...sources.flatMap(([name, url], i) => [i ? '；' : '', h('a', { href: url, target: '_blank', rel: 'noopener' }, name)])),
  )
const ACSM: [string, string] = ['美国运动医学会 2026 年指南', 'https://pubmed.ncbi.nlm.nih.gov/41843416/']
const DOSE: [string, string] = ['Pelland 等 2025', 'https://pubmed.ncbi.nlm.nih.gov/41343037/']

const IPHONE = ['用 Safari 打开这个网页', '点“分享”按钮（方框加向上的箭头）', '选“添加到主屏幕”，再点“添加”', '以后都从主屏幕的图标打开']
const ANDROID = ['用 Chrome 打开这个网页', '点右上角的 ⋮ 菜单', '选“添加到主屏幕”或“安装应用”', '以后都从主屏幕的图标打开']

export function drawGuide(root: HTMLElement, open: (view: 'plan' | 'library') => void) {
  const install = installed()
    ? h('p', { className: 'hint good' }, '✓ 你已经是从主屏幕打开的，这一步不用做了。')
    : h(
        'section',
        { className: 'card' },
        h('h2', {}, '先添加到主屏幕'),
        h('p', {}, '这样像 App 一样打开，训练记录也更不容易丢。'),
        ...(phone() ? [steps(...(APPLE ? IPHONE : ANDROID))] : [h('h3', {}, '苹果手机'), steps(...IPHONE), h('h3', {}, '安卓手机'), steps(...ANDROID)]),
        h('p', { className: 'quiet' }, '请先添加到主屏幕，再做计划。浏览器和图标里的数据可能是分开的。'),
      )
  root.replaceChildren(
    h(
      'div',
      { className: 'page guide' },
      h('h1', {}, '使用说明'),
      h('p', {}, '这里有 680 个 3D 健身动作，还能帮你排计划、记训练。两个功能可以分开用。'),
      inChat() && h('p', { className: 'hint' }, '你现在是在聊天软件里打开的。请点右上角的 ⋯，选“在浏览器中打开”，否则可能装不了，记录也容易丢。'),
      install,
      h('button', { id: 'begin', className: 'main', onclick: () => open('plan') }, '制定训练计划'),
      h('button', { onclick: () => open('library') }, '先逛 3D 动作库'),
      more(
        '怎么看 3D 动作',
        list(
          '点“动作库”打开列表，可以搜中文或英文，也可以按肌肉筛选。',
          '拖动模型下面的旋转条，从正面、侧面、背面看。在模型上双指捏合可以放大缩小。',
          '点肌肉名称，只看这块肌肉。',
          '点“错误动作”，看常见的错误，再切回“正确动作”对比。',
          '底部可以暂停、放慢，或一帧一帧地拖着看。',
        ),
      ),
      more(
        '怎么用训练计划',
        steps(
          '选目标、每周天数、怎么分部位、器械和经验，点“生成计划”。不知道怎么分，就用“按研究推荐”。',
          '练的时候点“开始训练”。做完一组，填重量和次数，再点 ✓，休息计时会自动开始。',
          '不会做就点“看 3D 动作”，看完点红色的“返回训练”。没有器械就点“换动作”。',
          '全部练完，点最下面的“完成训练”。',
        ),
        h('p', {}, '只有点了 ✓ 的组才会记进训练历史。下次会根据这次的成绩，建议加重量还是加次数。'),
        h('p', {}, '在“每块肌肉每周练几组”里，可以看到哪块肌肉练得偏少。'),
        h('p', { className: 'quiet' }, '锁屏后，休息结束的提示音可能不响。'),
      ),
      more(
        '训练计划的依据',
        h('p', {}, '计划的规则对照了 2026 年的训练指南和近几年的综合研究。研究说的是多数人的平均结果，不保证对每个人都最好。'),
        rule('每个大肌群每周至少练 2 次', '“按研究推荐”都做到了这一点。分部位练也可以：总组数相同时，分部位和全身的增肌、力量效果没有明显差别。', ACSM, ['Ramos-Campo 等 2024', 'https://pubmed.ncbi.nlm.nih.gov/38595233/']),
        rule('增肌：每块大肌肉每周约 10 组', '组数多一些，长得多一些，但越往上加，好处越小。所以新手从约 6 组加到 10 组，有基础的加到 14 组，老手加到 18 组。帮忙发力的肌肉按半组算。', ACSM, DOSE),
        rule('力量：重量要大，组数不用太多', '主要动作用较大的重量，每组 4–6 次。新手先用 5–8 次把动作练熟。同一个部位一周多练几次，对力量更有帮助。', ACSM, DOSE),
        rule('不用做到完全没力气', '增肌时，离做不动越近，效果可能稍好；长力量则看不出差别。普通人不必每组都做到力竭，所以计划让你留 1–3 次余力。', ACSM, ['Robinson 等 2024', 'https://doi.org/10.1007/s40279-024-02069-2']),
        rule('组间休息 75 秒到 3 分钟', '增肌时，休息超过 60 秒可能略有好处。长力量时要不要休息更久，研究结论不一致；大重量动作这里给 3 分钟，方便你恢复。', ['Singer 等 2024', 'https://doi.org/10.3389/fspor.2024.1429789'], ['Grgic 等 2018', 'https://pubmed.ncbi.nlm.nih.gov/28933024/']),
        rule('先加次数，再加重量', '一项 8 周的试验里，加重量和加次数的进步差不多，所以计划两种都用。', ['Plotkin 等 2022', 'https://doi.org/10.7717/peerj.14142']),
        rule('减脂：练法和增肌一样', '控制饮食时加上力量训练，能多减一些脂肪、少掉一些肌肉，但体重不一定降得更多。另外每周做 150–300 分钟中等强度有氧，对健康有好处。', ['饮食减重加力量训练的荟萃分析', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12406911/'], ['世界卫生组织', 'https://www.who.int/europe/news-room/fact-sheets/item/physical-activity']),
        rule('不强制安排减量周', '一项 9 周的试验中，中途停练一周没有让肌肉长得更多，腿部力量的进步反而少一点。觉得很累、睡不好或关节不舒服时，自己休息几天就好。', ['Coleman 等 2024', 'https://doi.org/10.7717/peerj.16777']),
        h('h3', {}, '下面这些没有直接的研究依据'),
        list('具体选哪些动作、按什么顺序练', '一个计划为什么是 6 周，组数为什么逐周增加', '每次加 1 公斤或 2.5 公斤', '新手、有基础、老手各练多少组的具体分界'),
        h('p', {}, '这些是按常见做法定的，也没有请教练审核过。你可以随时换动作、加减组数，或改重量。'),
      ),
      more(
        '数据存在哪里，怎么备份',
        h('p', {}, '计划和记录只存在你自己的手机里，不会上传，别人看不到。'),
        h('h3', {}, '下面这些情况会丢数据'),
        list('删掉主屏幕图标，或清除浏览器数据', '换手机，或换一个浏览器打开', '苹果手机：只用 Safari 打开，又很久没来'),
        h('h3', {}, '备份'),
        list(
          '安卓：默认每周一次，练完自动下载到“下载”文件夹。',
          '苹果：默认每周一次，练完弹出提示，点“保存备份”，再选“存储到文件”。',
          '可以在“训练计划”页最下面改成每次都备份，或者关闭。',
        ),
        h('h3', {}, '恢复'),
        h('p', {}, '在新手机上打开这个网页，到“训练计划”页最下面点“用备份恢复”，选最新的备份文件。'),
      ),
      more(
        '没有网络能用吗',
        h('p', {}, '有网络时不用下载，点到哪个动作就加载哪个。'),
        h('p', {}, '健身房信号不好的话，提前在“训练计划”页的“离线下载”里，下载计划里的动作。占地方了，可以在同一个位置删除，不影响训练记录。'),
      ),
      more(
        '安全提醒',
        h('p', {}, '计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，请先问医生。'),
        h('p', {}, '训练中胸痛、头晕或关节刺痛，请立刻停下。症状不缓解，请马上就医。'),
      ),
      h('p', { className: 'quiet' }, '非官方作品。3D 动作来自开源项目 TalktoFit 3D Exercises。', h('a', { href: './licenses.txt' }, '查看许可证')),
    ),
  )
}
