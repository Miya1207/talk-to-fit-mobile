import { between } from '../plan/recovery'

export type Supplement = 'creatine' | 'caffeine' | 'protein' | 'beta' | 'nitrate' | 'bicarb' | 'omega' | 'cherry' | 'vitd' | 'collagen' | 'hmb' | 'bcaa' | 'antiox' | 'drugs'
/** What the reviews say. `recovery` is only about getting ready for the next workout. */
export const SUPPLEMENTS: Record<Supplement, { label: string; sure: 'good' | 'some' | 'weak' | 'bad'; use: string; recovery: string; dose?: (kg: number) => string }> = {
  creatine: { label: '肌酸', sure: 'good', use: '对力量和短时间高强度运动有帮助，配合训练效果更明显。体重常会多 1–2 公斤，主要是水。', recovery: '能不能让人恢复得更快，综合研究没有一致结果，所以不会因为吃了它就给你少排休息。', dose: () => '每天 3–5 克，什么时间吃都行' },
  caffeine: { label: '咖啡因、咖啡、氮泵', sure: 'good', use: '练前吃，对耐力和冲刺有小幅帮助。吃多了会心慌、恶心、睡不着。', recovery: '不加快恢复。吃太晚影响睡眠，反而拖慢恢复，睡前 8 小时内最好不要吃。', dose: (kg) => `练前约 60 分钟，每公斤体重 3 毫克以内先试，也就是你 ${Math.min(200, Math.round((kg * 3) / 10) * 10)} 毫克以内。算上咖啡、茶和氮泵，一天不要超过 400 毫克` },
  protein: { label: '蛋白粉', sure: 'good', use: '方便补蛋白质，不比鸡蛋、牛奶、肉更神奇。记进饮食里，算在每天的总量内。', recovery: '综合研究里，它没有减轻肌肉酸痛。蛋白质总量吃够才是关键。' },
  beta: { label: 'β-丙氨酸', sure: 'some', use: '对 30 秒到 10 分钟的高强度运动可能有一点帮助，每个人差别很大。皮肤会发麻，通常会自己消失。', recovery: '没有看到加快恢复的可靠证据。', dose: () => '小份多次吃，要连续吃几周才有作用' },
  nitrate: { label: '甜菜根汁、硝酸盐', sure: 'some', use: '对几分钟到 40 分钟的耐力运动可能有帮助，练得很好的人效果更小。', recovery: '没有看到加快恢复的可靠证据。', dose: () => '运动前 2–3 小时' },
  bicarb: { label: '小苏打', sure: 'some', use: '对约 1 分钟的全力运动有一点帮助，但很容易肚子不舒服，高血压或要限盐的人不要用。', recovery: '不加快恢复。' },
  omega: { label: '鱼油', sure: 'weak', use: '运动方面的证据不一致，多吃鱼可能是更好的选择。', recovery: '减轻酸痛的结果不一致。' },
  cherry: { label: '酸樱桃汁、姜黄素', sure: 'weak', use: '可能减轻肌肉损伤的指标。', recovery: '国际奥委会认为还需要更多研究，暂不推荐，所以不计入恢复。' },
  vitd: { label: '维生素 D', sure: 'some', use: '缺的人补了有好处，不缺的人多吃没有用。可以先抽血查一查，按医生说的量吃。', recovery: '不直接加快恢复。' },
  collagen: { label: '胶原蛋白、明胶', sure: 'weak', use: '风险低，关节可能舒服一点，但研究很少，功能上的好处还不清楚。', recovery: '没有可靠证据。不能代替蛋白粉或肉蛋奶。' },
  hmb: { label: 'HMB', sure: 'weak', use: '好处很小，普通蛋白质可能就能做到。', recovery: '对肌肉损伤的作用不清楚。' },
  bcaa: { label: '支链氨基酸（BCAA）', sure: 'weak', use: '蛋白质吃够的话，一般不用另外买。', recovery: '没有可靠的长期证据。' },
  antiox: { label: '大剂量维生素 C、E', sure: 'bad', use: '单独大量吃，可能削弱训练效果。从水果蔬菜里吃就好。', recovery: '不建议为了恢复而吃。' },
  drugs: { label: '类固醇、SARMs 等', sure: 'bad', use: '有心脏、肝脏和激素方面的风险，这里不提供用法，也不会按它来加训练量。', recovery: '已经在用的话，请如实告诉医生并定期检查，不要自己突然停药。' },
}
export type Taken = Partial<Record<Supplement, string>>

export function loadTaken(text: string): Taken {
  try {
    const data = JSON.parse(text || '{}') as Record<string, unknown>
    return Object.fromEntries(Object.entries(data ?? {}).filter(([k, v]) => k in SUPPLEMENTS && typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v)))
  } catch {
    return {}
  }
}

/** Creatine binds water: the scale jumps for the first days, without any change of fat. Those weights are left out. */
export function steady<T extends { date: string }>(weights: T[], taken: Taken, today: string) {
  const start = taken.creatine
  if (!start || between(start, today) > 38) return weights
  return weights.filter((w) => between(start, w.date) >= 10)
}
