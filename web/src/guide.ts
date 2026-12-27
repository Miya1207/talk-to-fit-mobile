import { APPLE, h } from './plan/ui'

const steps = (...items: string[]) => h('ol', {}, ...items.map((text) => h('li', {}, text)))
const list = (...items: string[]) => h('ul', {}, ...items.map((text) => h('li', {}, text)))
const more = (title: string, ...children: Node[]) => h('details', { className: 'card' }, h('summary', {}, h('b', {}, title)), ...children)

const installed = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
const phone = () => APPLE || /Android/i.test(navigator.userAgent)
/** Browsers inside chat apps can neither install the page nor keep its data safe. */
const inChat = () => /MicroMessenger|QQ\/|Weibo|DingTalk|aweme/i.test(navigator.userAgent)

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
          '选目标、每周天数、怎么分部位、器械和经验，点“生成计划”。',
          '练的时候点“开始训练”。做完一组，填重量和次数，再点 ✓，休息计时会自动开始。',
          '不会做就点“看 3D 动作”，看完点红色的“返回训练”。没有器械就点“换动作”。',
          '全部练完，点最下面的“完成训练”。',
        ),
        h('p', {}, '只有点了 ✓ 的组才会记进训练历史。下次会根据这次的成绩，建议加重量还是加次数。'),
        h('p', { className: 'quiet' }, '锁屏后，休息结束的提示音可能不响。'),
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
