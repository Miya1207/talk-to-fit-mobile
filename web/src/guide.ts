import { languageButton } from './i18n'
import { APPLE, h, remembered } from './plan/ui'
import { list, more, rule, steps } from './page'
import { importBox } from './plan/import'


const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
const phone = () => APPLE || /Android/i.test(navigator.userAgent)
/** Browsers inside chat apps can neither install the page nor keep its data safe. */
const inChat = () => /MicroMessenger|QQ\/|Weibo|DingTalk|aweme/i.test(navigator.userAgent)

const IPHONE = ['用 Safari 打开这个网页', '点“分享”按钮（方框加向上的箭头）', '选“添加到主屏幕”，再点“添加”', '以后都从主屏幕的图标打开']
const ANDROID = ['用 Chrome 打开这个网页', '点右上角的 ⋮ 菜单', '选“添加到主屏幕”或“安装应用”', '以后都从主屏幕的图标打开']

const MAIL = 'shiye428@gmail.com'
/** The last thing on the page: ways to thank the author, and to write to her. */
const support = () => {
  const code = (name: string, file: string) => {
    const src = `./pay/${file}.jpg`
    return h('figure', {}, h('img', { src, alt: `${name}收款码`, width: 720, loading: 'lazy' }), h('a', { href: src, download: `${name}收款码.jpg` }, `保存${name}码`))
  }
  return h(
    'section',
    { className: 'card', id: 'support' },
    h('h2', {}, '☕ 请作者喝杯咖啡'),
    h('p', {}, '这个网页由我一个人维护，所有功能都免费。如果它帮到了你，欢迎随意打赏，支持一下作者，多少都是鼓励！'),
    h('p', {}, '如果支持的人多，我会租一台云服务器，部署本地大模型，让大家不用自己填密钥，也能免费用上 AI 功能。'),
    h('div', { className: 'codes' }, code('微信', 'wechat'), code('支付宝', 'alipay')),
    h('p', { className: 'quiet' }, '用手机看的话：先保存图片，再打开微信或支付宝的“扫一扫”，从相册里选这张图。打赏完全自愿，不打赏也能用全部功能。'),
    h('h3', {}, '有改进意见？'),
    h('p', {}, '遇到问题，或想要新功能，都欢迎写邮件告诉我：', h('a', { href: `mailto:${MAIL}?subject=${encodeURIComponent('3D 健身计划：改进意见')}` }, MAIL)),
  )
}

export function drawGuide(root: HTMLElement, open: (view: 'plan' | 'library' | 'why') => void) {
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
  const begin = h('button', { id: 'begin', className: 'main', onclick: () => open('plan') })
  const label = () => (begin.textContent = remembered('me') ? '去训练' : '开始：先说说我的情况')
  label()
  addEventListener('me', label)
  addEventListener('restored', label)
  root.replaceChildren(
    h(
      'div',
      { className: 'page guide' },
      languageButton(),
      h('h1', {}, '使用说明'),
      h('p', {}, '这里有 680 个 3D 健身动作，还能帮你排计划、记训练、记饮食。几个功能可以分开用。'),
      inChat() && h('p', { className: 'hint' }, '你现在是在聊天软件里打开的。请点右上角的 ⋯，选“在浏览器中打开”，否则可能装不了，记录也容易丢。'),
      install,
      begin,
      h('button', { onclick: () => open('library') }, '先逛 3D 动作库'),
      h('button', { id: 'to-why', onclick: () => open('why') }, '为什么这样练：肌肉、效果和论文'),
      more(
        '怎么看 3D 动作',
        list(
          '点“动作库”打开列表，可以搜动作或器械的名字，中英文都行，也可以按肌肉、按器械筛选。器械都有图。',
          '拖动模型下面的旋转条，从正面、侧面、背面看。在模型上双指捏合可以放大缩小。',
          '点“动作步骤”，3D 模型会跟着文字一步一步演示，每一步只重复那一小段。点“停在这步”可以反复看。训练时每个动作下面也有这个按钮。',
          '点肌肉名称，只看这块肌肉。',
          '点“错误动作”，看常见的错误，再切回“正确动作”对比。',
          '底部可以暂停、放慢，或一帧一帧地拖着看。',
        ),
      ),
      more(
        '怎么用训练计划',
        steps(
          '选目标（练身材力量，或练跳高、速度，或为羽毛球、排球、滑雪、射箭等运动健身）、天数、怎么分部位、器械（可以看图勾选手边有的）、经验和每次多久，点“生成计划”。不知道怎么分，就用“按研究推荐”。', '看“这一周”，知道哪天练、哪天休息。改天练了也没关系，后面几天和当天的饮食会跟着变。',
          '练的时候点“开始训练”，先回答睡眠、酸痛和精神三个问题。状态差会自动少排几组。做完一组，填重量和次数，再点 ✓，休息计时会自动开始。',
          '不会做就点“看 3D 动作”，看完点红色的“返回训练”。没有器械就点“换动作”。',
          '全部练完，点最下面的“完成训练”。',
        ),
        h('p', {}, '只有点了 ✓ 的组才会记进训练历史。下次会根据这次的成绩，建议加重量还是加次数。'),
        h('p', {}, '在“每块肌肉每周练几组”里，可以看到哪块肌肉练得偏少。'),
        h('p', { className: 'quiet' }, '锁屏后，休息结束的提示音可能不响。'),
      ),
      more(
        '哪里疼、哪里发力不对',
        steps('训练时点动作下面的“不对劲”，或在“训练”页点“哪里疼、哪里发力不对”。', '回答位置、感觉、时间和疼的程度，会给出常见原因、改法，还能直接看对应的 3D 错误示范。', '需要的话，一键把计划里会加重它的动作换掉。之后每天问一次，不疼了再换回来。'),
        h('p', {}, '胸口闷疼、大小便异常、突然没力气、尿变成茶色这类情况，会直接让你去急诊，不会让你继续练。'),
        rule('多疼要停', '7 项试验里，慢性疼痛的人在 5 分以内的疼痛下锻炼，效果不比完全不疼差，条件是练完或第二天能恢复原样。那些人有专业人员指导，所以这里更保守：3 分以内减重量，4 分以上换动作，7 分以上去看医生。', ['Smith 等 2017（英国运动医学杂志）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5739826/']),
        rule('改动作的建议从哪来', '肩、肘、腰、膝的部分建议参考了两篇综述，比如不做颈后下拉、卧推别握太宽、弯举换曲杆。三大项受伤的综述提醒：大多是个案报告，证据较弱，也没有证据说膝盖超过脚尖会造成膝盖疼。', ['力量训练与疼痛的综述 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9565175'], ['上肢受伤的综述 2017', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5895929'], ['三大项受伤的综述 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6059276']),
        h('p', { className: 'quiet' }, '“发力感觉不对”的提示是教练常用的说法，没有直接的研究依据。具体分数线和每个动作避开哪些部位，也是我们定的。'),
      ),
      more(
        '补剂和恢复',
        h('p', {}, '在“饮食 → 补剂”里点选你在吃的东西，会说明有没有用、怎么用、要注意什么。'),
        rule('有充分证据的不多', '国际奥委会认为，直接提高成绩方面证据较好的只有咖啡因、肌酸、硝酸盐和小苏打一类的缓冲剂。鱼油、酸樱桃、姜黄素还需要更多研究；大剂量维生素 C 和 E 可能削弱训练效果。', ['国际奥委会 2018 年共识', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5867441']),
        rule('肌酸不会让你少休息', '肌酸对力量有帮助，但综合 13 项研究，没有发现它稳定地加快力量恢复或减轻酸痛。所以吃了它，休息天数也不会减少。', ['肌酸的综述 2026', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13806941/']),
        rule('那怎么考虑它对恢复的影响', '用你自己的记录：比较开始吃之前和之后，有多少次没恢复好。恢复速度本来就按你的成绩来估计，所以真有变化的话，会自动反映到休息安排里。', ['个体化力量训练的综述', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7706636']),
        h('p', { className: 'quiet' }, '咖啡因每天 400 毫克以内、睡前 8 小时不吃，是常见的保守建议，不是这几篇论文里的结论。'),
      ),
      more(
        '接上自己的 AI',
        steps('在“训练”页最下面点“AI 设置”，填地址（Base URL）、API 密钥和模型。', '制定计划时点“让 AI 按你的情况定制”，写上你的特殊情况。它会给出计划、理由和想追问的问题。', '看完检查结果，满意再点“用这个计划”。'),
        h('p', {}, '不填密钥也能用：复制提问的话，发给常用的 AI App，再把回复贴回来。'),
      ),
      more(
        '怎么用饮食页',
        steps('填身体数据，算出每天的建议。训练日和休息日的碳水会不一样。', '看“还差多少”，下面列的都是食堂、超市常见的食物，点一下就能记。', '吃了什么就记什么：“搜食物”适合单种食材，“按包装输入”适合包装食品，做好的菜用“拍照估算”。', '每周称 3 次体重。满两周后，会算出你自己的实际消耗，自动调整。'),
        h('h3', {}, '拍照的两种用法'),
        list('自动识别：在“AI 设置”里填一次 AI 服务的密钥，之后拍完就出结果。费用由服务商收取。', '不设置也能用：把照片和一段提问发给你常用的 AI App，再把回复贴回来。'),
        h('p', {}, '蔬菜和水果的建议量来自《中国居民膳食指南（2022）》。'),
        h('p', {}, '食物数据来自美国农业部（USDA），中文名是我们加的。中餐的做法差别很大，菜品按食材加油来记更准。'),
      ),
      more(
        '数据存在哪里，怎么备份',
        h('p', {}, '计划、训练和饮食记录只存在你自己的手机里，别人看不到。只有一种情况会发出数据：你用 AI 功能时，照片或你同意附上的文字，会发给你设置的 AI 服务商。'),
        h('h3', {}, '下面这些情况会丢数据'),
        list('删掉主屏幕图标，或清除浏览器数据', '换手机，或换一个浏览器打开', '苹果手机：只用 Safari 打开，又很久没来'),
        h('h3', {}, '备份'),
        list(
          '安卓：默认每周一次，练完自动下载到“下载”文件夹。',
          '苹果：默认每周一次，练完弹出提示，点“保存备份”，再选“存储到文件”。',
          '可以在“训练”页最下面改成每次都备份，或者关闭。',
        ),
        h('h3', {}, '恢复'),
        h('p', {}, '在新手机上打开这个网页，到“训练”页最下面点“用备份恢复”，选最新的备份文件。'),
      ),
      more(
        '没有网络能用吗，下载慢怎么办',
        h('p', {}, '有网络时不用下载，点到哪个动作就加载哪个。'),
        h('p', {}, '健身房信号不好的话，提前在“训练”页的“离线下载”里，下载计划里的动作。占地方了，可以在同一个位置删除，不影响训练记录。'),
        importBox(),
      ),
      more(
        '安全提醒',
        h('p', {}, '计划按固定规则生成，不能代替教练或医生。有伤病、心血管问题或怀孕，请先问医生。'),
        h('p', {}, '训练中胸痛、头晕或关节刺痛，请立刻停下。症状不缓解，请马上就医。'),
      ),
      h('p', { className: 'quiet' }, '非官方作品。3D 动作来自开源项目 TalktoFit 3D Exercises。', h('a', { href: './licenses.txt' }, '查看许可证')),
      support(),
    ),
  )
}
