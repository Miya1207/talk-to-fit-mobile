import needs from './gear.json'
import words from './gear-words.json'

/** Things to train with. The pictures are the site's own 3D models, in public/gear. */
export type Thing = keyof typeof words
const GROUPS: [string, Partial<Record<Thing, string>>][] = [
  ['家里常见的', { dumbbell: '哑铃', band: '弹力带', chair: '结实的椅子', pullup: '单杠', kettlebell: '壶铃', suspension: '悬挂带（TRX）', ball: '健身球', slider: '滑盘或毛巾', backpack: '背包', jumprope: '跳绳', roller: '泡沫轴' }],
  ['杠铃、架子和凳子', { barbell: '杠铃', rack: '深蹲架、卧推架', bench: '卧推凳', ezbar: '曲杆', trapbar: '六角杠', plate: '杠铃片', smith: '史密斯机', dipbars: '双杠', preacher: '牧师凳', box: '跳箱', medball: '药球', battlerope: '战绳', sled: '雪橇' }],
  ['练上身的器械', { cable: '龙门架（绳索）', latmachine: '高位下拉机', seatedrow: '坐姿划船（绳索）', rowmachine: '划船器械', chestmachine: '推胸机', pecfly: '蝴蝶机', shouldermachine: '推肩机', lateralmachine: '侧平举机', assistmachine: '辅助引体机', armmachine: '手臂弯举、屈伸机', abmachine: '卷腹机' }],
  ['练腿和臀的器械', { legpress: '腿举机（倒蹬机）', hacksquat: '哈克深蹲机', legextension: '腿屈伸机', legcurl: '腿弯举机', calfmachine: '提踵机', glutemachine: '臀推、后踢机', hipmachine: '髋内收、外展机', backextension: '背伸展架（罗马椅）', beltsquat: '腰带深蹲机' }],
  ['有氧器械', { treadmill: '跑步机', bike: '单车', elliptical: '椭圆机', stairs: '爬楼机', rower: '划船机', skierg: '滑雪机' }],
]
export const THINGS = Object.fromEntries(GROUPS.flatMap(([, list]) => Object.entries(list))) as Record<Thing, string>
export const isThing = (x: unknown): x is Thing => typeof x === 'string' && x in words

const table = needs as Record<string, string>
/** What an exercise needs: one thing of every list. */
const list = (id: string) => (table[id]?.split(' ') ?? []).map((one) => one.split('|') as Thing[])
export const thingsOf = (id: string) => list(id).flat()
export const canDo = (id: string, have: readonly Thing[]) => list(id).every((any) => any.some((t) => have.includes(t)))
/** "杠铃、卧推凳". Only the usual one of several that would do. */
export const needText = (id: string) => list(id).map((any) => THINGS[any[0]]).join('、')
/** For the search: other names, in Chinese and English. */
export const wordsOf = (id: string) => thingsOf(id).map((t) => words[t]).join(' ')

/** Tiles with a picture, in groups. `open` keeps which groups are open. */
export function tiles(shown: (t: Thing) => boolean, on: (t: Thing) => boolean, tap: (t: Thing) => void, open: Set<string>) {
  return GROUPS.flatMap(([title, all]) => {
    const some = (Object.keys(all) as Thing[]).filter(shown)
    if (!some.length) return []
    const box = document.createElement('details')
    box.className = 'things'
    box.open = open.has(title)
    box.ontoggle = () => (box.open ? open.add(title) : open.delete(title))
    const head = document.createElement('summary')
    const count = some.filter(on).length
    head.textContent = count ? `${title} · 选了 ${count} 种` : title
    const grid = document.createElement('div')
    grid.append(
      ...some.map((t) => {
        const b = document.createElement('button')
        b.type = 'button'
        b.dataset.thing = t
        b.setAttribute('aria-pressed', String(on(t)))
        const picture = document.createElement('img')
        Object.assign(picture, { src: `./gear/${t}.webp`, alt: '', width: 240, height: 195, loading: 'lazy' })
        const name = document.createElement('span')
        name.textContent = THINGS[t]
        b.append(picture, name)
        b.onclick = () => tap(t)
        return b
      }),
    )
    box.append(head, grid)
    return [box]
  })
}
export const FIRST = GROUPS[0][0]
