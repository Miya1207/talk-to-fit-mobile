import type { Exercise } from '../plan/db'

/** Where it hurts. Rules only: this never names a disease, and serious signs always go to a doctor. */
export type Site = 'neck' | 'shoulder' | 'elbow' | 'wrist' | 'chest' | 'upback' | 'lowback' | 'hip' | 'knee' | 'ankle'
export const SITES: Record<Site, string> = { neck: '脖子', shoulder: '肩膀', elbow: '手肘', wrist: '手腕', chest: '胸口', upback: '上背', lowback: '腰', hip: '髋、大腿根', knee: '膝盖', ankle: '小腿、脚踝' }

/** Parts of the body that the marked mistakes of the catalog belong to. */
export const REGIONS: Record<Site, string[]> = {
  neck: ['neck', 'shoulders'],
  shoulder: ['shoulders', 'elbows', 'arms'],
  elbow: ['elbows', 'arms', 'wrists'],
  wrist: ['wrists', 'arms'],
  chest: ['chest', 'elbows', 'shoulders'],
  upback: ['back', 'shoulders', 'neck'],
  lowback: ['back', 'hips', 'torso'],
  hip: ['hips', 'knees'],
  knee: ['knees', 'feet', 'hips'],
  ankle: ['feet', 'knees'],
}

/** English names of exercises that load a place the most. Left out while it hurts. */
const HARD: Record<Site, RegExp> = {
  neck: /crunch|sit-?up|overhead|military|press seated|shoulder press|shrug|barbell squat|behind|twist|clean|snatch|upright/i,
  shoulder: /overhead|military|shoulder press|arnold|push press|jerk|snatch|clean|incline.*(press|fly)|barbell bench|smith machine bench|dips|fly|upright|behind|pike|pull ups?|chin ups|pull-up|skullcrusher|pullover|decline push|archer|wide push|throw|lateral raise|hanging|dumbbell bench press$/i,
  elbow: /skullcrusher|barbell curl|ez bar|cable bar curl|chin ups|pull ups|pull-up|overhead tricep|diamond|dips|preacher|close grip|archer|snatch|clean|throw|towel/i,
  wrist: /push[- ]?up|barbell curl|front squat|clean|snatch|cable bar curl|barbell bench|goblet|plank|hanging|dips|towel|throw|inverted/i,
  chest: /bench press|chest|fly|push[- ]?up|dips|throw|floor press/i,
  upback: /deadlift|bent over|shrug|clean|snatch|barbell squat|pull ups|row bilateral|throw|overhead/i,
  lowback: /deadlift|bent over|good morn|jefferson|barbell squat|barbell box|front squat|smith machine squat|barbell overhead|standing dumbbell overhead|push press|back extension|clean|snatch|jump|bound|hop|landing|twist|crunch|sit-?up|leg raise|toes|knee raises|throw|hack|row bilateral|supermans|pullover|goblet|dumbbell squat|barbell split|barbell hip/i,
  hip: /lunge|split squat|jump|bound|hops?$|landing|hip thrust|deadlift|copenhagen|adductor|adduction|knee raise|step-up|clean|snatch|barbell squat|front squat|goblet|pull through|hack/i,
  knee: /leg extension|jump|bound|hops?$|landing|sissy|lunge|split squat|hack|pistol|step-up|clean|snatch|barbell squat|front squat|smith machine squat|goblet|dumbbell squat|bodyweight squat|copenhagen|single-leg press/i,
  ankle: /calf|soleus|jump|bound|hops?$|landing|lunge|step-up|clean|snatch|split squat|tibialis/i,
}
/** Whether an exercise loads one of these places, or is itself one that hurt. */
export const hardOn = (english: string, sites: Site[], hurt: string[] = []) => hurt.includes(english) || sites.some((s) => HARD[s].test(english))

/** Gentler exercises of each slot, used when the usual ones are left out. */
export const GENTLE: Record<string, string[]> = {
  squat: ['Machine Leg Press', 'Barbell Box Squats', 'Belt Squat', 'Bodyweight Box Squat', 'Machine Hip Thrust', 'Glute Bridge'],
  hinge: ['Machine Hip Thrust', 'Cable Pull Through', 'Glute Bridge', 'Dumbbell Stiff Leg Deadlift', 'Seated Leg Curl', 'Cable Kickback', 'Bodyweight Hip Abduction'],
  glute: ['Machine Hip Thrust', 'Glute Bridge', 'Cable Kickback', 'Machine Hip Abduction', 'Frog Pump', 'Bodyweight Hip Abduction'],
  lunge: ['Machine Leg Press', 'Dumbbell Step-Up (Low)', 'Machine Hip Thrust', 'Glute Bridge', 'Bodyweight Hip Abduction'],
  quad: ['Machine Leg Extension', 'Machine Leg Press', 'Bodyweight Box Squat'],
  ham: ['Seated Leg Curl', 'Lying Leg Curl', 'Towel Slide Leg Curl', 'Single Leg Glute Bridge'],
  calf: ['Machine Seated Calf Raise', 'Bent Knee Soleus Raise', 'Tibialis Raise'],
  chest: ['Machine Chest Press', 'Neutral-Grip Dumbbell Bench Press', 'Floor Press', 'Incline Push Up', 'Bodyweight Knee Push Ups'],
  upperchest: ['Machine Chest Press', 'Neutral-Grip Dumbbell Bench Press', 'Floor Press', 'Incline Push Up'],
  shoulder: ['Selectorized Overhead Press Machine', 'Landmine Press', 'Cable Rope Face Pulls', 'Dumbbell Rear Delt Fly', 'Prone Y T Raises'],
  pulldown: ['Neutral-Grip Lat Pulldown', 'Lat Pulldown', 'Machine Seated Cable Row', 'Chest-Supported Dumbbell Row', 'Dumbbell Single Arm Row', 'Inverted Row'],
  row: ['Chest-Supported Dumbbell Row', 'Machine Seated Cable Row', 'Dumbbell Single Arm Row', 'Inverted Row'],
  fly: ['Machine Chest Press', 'Neutral-Grip Dumbbell Bench Press', 'Incline Push Up'],
  straight: ['Straight-Arm Lat Pulldown', 'Cable Rope Pullover', 'Dumbbell Single Arm Row', 'Scapular Pull-Up'],
  side: ['Machine Lateral Raise', 'Dumbbell Lateral Raise', 'Cable Rope Face Pulls'],
  rear: ['Cable Rope Face Pulls', 'Reverse Pec Deck', 'Dumbbell Rear Delt Fly', 'Prone Y T Raises'],
  biceps: ['Dumbbell Hammer Curl', 'Cable Rope Hammer Curl', 'Dumbbell Curl'],
  triceps: ['Cable Rope Pushdown', 'Cable Single Arm Rope Pushdown', 'Machine Tricep Extension', 'Dumbbell Tricep Kickback'],
  core: ['Dead Bug', 'Bird Dog', 'Cable Pallof Press', 'Reverse Crunch'],
}

export type Level = 'now' | 'doctor' | 'change' | 'watch'
export interface Report {
  site: Site
  type: 'dull' | 'sharp' | 'numb' | 'catch'
  when: 'move' | 'after' | 'always'
  /** 0 to 10. */
  score: number
  since: 'today' | 'days' | 'weeks'
  flags: string[]
}

/** Signs that should not wait for a training plan. `now` means emergency care. */
export const FLAGS: { id: string; text: string; level: 'now' | 'doctor'; sites?: Site[] }[] = [
  { id: 'heart', text: '胸口压着、闷着疼，或疼到手臂、下巴、后背', level: 'now', sites: ['chest', 'shoulder', 'upback', 'neck'] },
  { id: 'breath', text: '喘不上气、冒冷汗，或头晕快晕倒', level: 'now', sites: ['chest', 'shoulder', 'upback', 'neck'] },
  { id: 'cauda', text: '憋不住或排不出大小便，或大腿内侧、屁股周围发麻', level: 'now', sites: ['lowback', 'hip'] },
  { id: 'legs', text: '腿或手突然没力气', level: 'now', sites: ['lowback', 'upback', 'neck'] },
  { id: 'fall', text: '是摔倒、被砸或被撞之后开始疼的', level: 'now', sites: ['neck', 'lowback', 'upback'] },
  { id: 'clot', text: '一条小腿明显肿、发热，不像练出来的酸', level: 'now', sites: ['ankle', 'knee'] },
  { id: 'urine', text: '尿变成茶色或酱油色，肌肉肿胀剧痛', level: 'now' },
  { id: 'pop', text: '疼之前听到或感到“啪”一声，或很快肿起来、淤青', level: 'doctor' },
  { id: 'weight', text: '没法正常走路，或关节动不了、卡住', level: 'doctor' },
  { id: 'shape', text: '看起来变形，或能摸到凹下去一块', level: 'now' },
  { id: 'numb', text: '发麻、像过电，一直没有消失', level: 'doctor' },
  { id: 'fever', text: '关节红、热、肿，或同时发烧', level: 'doctor' },
  { id: 'night', text: '晚上疼醒，休息时也越来越疼', level: 'doctor' },
]
export const flagsFor = (site: Site) => FLAGS.filter((f) => !f.sites || f.sites.includes(site))

export function levelOf(r: Report): Level {
  const flags = FLAGS.filter((f) => r.flags.includes(f.id))
  if (flags.some((f) => f.level === 'now')) return 'now'
  if (flags.length || r.score >= 7 || r.since === 'weeks') return 'doctor'
  // Chest pain without a clear cause is never something to train through.
  if (r.site === 'chest' && (r.when === 'always' || r.score >= 4)) return 'doctor'
  if (r.type === 'numb' || r.type === 'catch' || r.type === 'sharp' || r.when === 'always' || r.score >= 4) return 'change'
  return 'watch'
}

/** Common reasons and things to try. A family of exercises comes first, then what holds for the place in general. */
const ADVICE: { site: Site; on?: RegExp; why: string; fix: string }[] = [
  { site: 'shoulder', on: /bench|push[- ]?up|chest press|floor press/i, why: '手肘张得太开，或握得太宽，肩膀前面压力变大', fix: '手肘收到和身体约 45 度；握距比肩宽一点就好；先在不疼的幅度里做' },
  { site: 'shoulder', on: /fly|dips|pullover/i, why: '最低点拉得太深', fix: '下放到胸口有轻微拉伸就停，不要追求更深' },
  { site: 'shoulder', on: /overhead|shoulder press|military|arnold|pike|landmine/i, why: '手臂举在身体正侧面或后面，顶部空间小', fix: '手肘略微放到身体前面；不做颈后推举；改用对握或器械' },
  { site: 'shoulder', on: /pull ?up|chin|pulldown|row/i, why: '一直耸肩，或颈后下拉', fix: '先把肩膀往下沉再拉；拉到胸前，不拉到颈后；换对握' },
  { site: 'shoulder', on: /raise/i, why: '抬得过高，或小拇指一侧抬得比大拇指高', fix: '抬到和肩同高就停，手臂略微朝前；换轻一点' },
  { site: 'shoulder', why: '推的动作多、拉的动作少，或最近加重量太快', fix: '重量减两成；多做面拉、肩后束和划船' },
  { site: 'elbow', on: /curl/i, why: '直杠让手腕和手肘拧着用力', fix: '换曲杆、绳索或对握哑铃；下放慢一点，手臂不要猛地甩直' },
  { site: 'elbow', on: /tricep|skullcrusher|pushdown|dips/i, why: '直杠或过大的弯曲幅度，让手肘后面压力大', fix: '换绳索下压；手肘弯到 90 度左右就够；重量减轻，次数增加' },
  { site: 'elbow', on: /pull|chin|row|pulldown/i, why: '握得太紧，用手臂硬拉', fix: '对握；想着用手肘往后带；需要时用助力带' },
  { site: 'elbow', why: '抓握和手臂动作总量增加太快', fix: '手臂单独练的组数先减半，等第二天不再疼再加回来' },
  { site: 'wrist', on: /push[- ]?up|bench|press/i, why: '手腕往后折得太多', fix: '让前臂和手腕成一条直线，杠压在掌根上；俯卧撑可以握哑铃或拳面撑' },
  { site: 'wrist', on: /curl|squat|clean/i, why: '直杠或架杠姿势让手腕拧着', fix: '换对握哑铃、绳索，或手臂交叉架杠' },
  { site: 'wrist', why: '抓握太久，或手腕没保持中立', fix: '换器械或对握；抓握多的动作隔开做' },
  { site: 'neck', on: /crunch|sit-?up/i, why: '用手拽头，或下巴往前伸', fix: '手轻放耳边，下巴和胸口留一个拳头的距离；或换成死虫式' },
  { site: 'neck', on: /shrug|raise|row|press|pulldown|pull/i, why: '用力时耸肩、头往前伸', fix: '先沉肩，再发力；眼睛看正前方；减轻重量' },
  { site: 'neck', why: '憋气用力时，脖子跟着绷紧', fix: '减轻重量，用力时呼气；背部有靠垫的动作会轻松一些' },
  { site: 'lowback', on: /deadlift|swing|good morn|clean|snatch/i, why: '杠离身体太远，或起拉时腰弯了', fix: '杠贴着腿走；先绷紧肚子再起；从垫高的位置开始拉；重量减两成以上' },
  { site: 'lowback', on: /squat|leg press/i, why: '蹲到底时骨盆往后卷，或上身越来越往前趴', fix: '蹲到腰开始卷之前就停；换箱式深蹲或高脚杯深蹲' },
  { site: 'lowback', on: /row/i, why: '俯身时腰撑不住，或借身体晃动', fix: '换胸口有支撑的划船' },
  { site: 'lowback', on: /press|raise|curl/i, why: '重量太大，靠挺腰借力', fix: '坐着靠稳，或收紧肚子和臀部；重量减两成' },
  { site: 'lowback', on: /thrust|bridge|kickback|extension/i, why: '顶到最高时，靠挺腰而不是夹臀', fix: '肋骨往下收，顶到身体成一条直线就停' },
  { site: 'lowback', on: /crunch|raise|sit-?up|leg/i, why: '腿放得太低，腰离开了垫子', fix: '缩小幅度，腰始终贴地；或换成死虫式' },
  { site: 'lowback', why: '重量、组数或坐着的时间增加太快', fix: '几天内先不做从地上拉起和弯腰的动作；可以正常走动，不用一直躺着' },
  { site: 'upback', why: '用力时含胸，或突然加重了拉的动作', fix: '挺胸沉肩，换胸口有支撑的划船；重量减两成' },
  { site: 'hip', on: /squat|leg press|lunge/i, why: '蹲得比自己的关节能到的更深，或站姿不合适', fix: '脚尖略微朝外、站宽一点；蹲到不夹、不疼的深度' },
  { site: 'hip', on: /raise|sprint|bound/i, why: '大腿根的肌肉用得太多', fix: '膝盖弯着做，减少次数；跑和跳先减半' },
  { site: 'hip', why: '单腿动作、跑跳或拉伸增加太快', fix: '先换两条腿一起做的动作，幅度小一点' },
  { site: 'knee', on: /squat|lunge|leg press|step|split/i, why: '膝盖往里扣，或重量、深度加得太快', fix: '让膝盖和脚尖朝同一个方向；先蹲到不疼的深度；换箱式深蹲。膝盖超过脚尖本身没有问题' },
  { site: 'knee', on: /extension/i, why: '伸直那一段压力集中在膝盖前面', fix: '重量减轻，只在不疼的范围里做；或换腿举' },
  { site: 'knee', on: /jump|bound|hop|run|sprint|landing/i, why: '落地太重、膝盖内扣，或跳跃总数加得太快', fix: '先停跳几天；恢复时从低高度落地开始，每周最多加一成' },
  { site: 'knee', why: '最近的训练量或跑步量加得太快', fix: '先多练臀和大腿后侧；组数减半，不疼了再加' },
  { site: 'ankle', on: /calf|jump|hop|bound|run/i, why: '小腿和跟腱的负担加得太快', fix: '跳和跑先减半；换成两只脚一起慢慢提踵' },
  { site: 'ankle', why: '重心偏到脚的一侧，或脚踝活动度不够', fix: '脚掌三个点都踩实；深蹲时脚跟下面垫一点' },
  { site: 'chest', on: /bench|press|fly|push|dips/i, why: '最低点拉得太深，或重量加得太快', fix: '先停下所有推胸动作；不疼以后，用窄一点的握距和轻重量重新开始' },
  { site: 'chest', why: '不一定是肌肉的问题', fix: '疼的时候不要继续练。再出现就去看医生' },
]
export function reasons(site: Site, english: string) {
  const fit = ADVICE.filter((a) => a.site === site)
  const own = fit.filter((a) => a.on?.test(english))
  return [...own, ...fit.filter((a) => !a.on)].slice(0, 3)
}

/** The muscle works somewhere else than the catalog shows. */
export const FELT: Record<string, string> = { Chest: '胸', 'Front Delts': '肩前面', 'Side Delts': '肩侧面', Traps: '脖子两侧（斜方肌）', Biceps: '二头', Triceps: '三头', Forearms: '小臂', 'Upper Back': '上背', Lats: '背两侧', 'Lower Back': '腰', Core: '肚子', 'Hip Flexors': '大腿根', Glutes: '臀', Quads: '大腿前面', Hamstrings: '大腿后面', Calves: '小腿', none: '哪里都没感觉' }
const FEEL: { on: RegExp; felt: string[]; why: string; fix: string }[] = [
  { on: /bench|chest press|push[- ]?up|floor press|dips/i, felt: ['Front Delts', 'Triceps'], why: '肩膀往前顶，胸没有先收紧', fix: '先把肩胛往后、往下夹住，挺胸；推的时候想着两只上臂往中间夹' },
  { on: /fly|pec/i, felt: ['Front Delts', 'Biceps'], why: '手肘弯来弯去，变成了推或弯举', fix: '手肘角度固定，用胸把上臂带到中间；重量减三成' },
  { on: /pulldown|pull ?up|pull-up|chin|row/i, felt: ['Biceps', 'Forearms', 'Traps'], why: '用手拉，而不是用手肘带', fix: '手只当钩子；先沉肩，再想着把手肘往后口袋里送；最后停 1 秒' },
  { on: /row|deadlift/i, felt: ['Lower Back'], why: '腰在稳住身体，但撑得太吃力', fix: '重量减两成，先绷紧肚子；划船换成胸口有支撑的' },
  { on: /squat|leg press/i, felt: ['Lower Back'], why: '上身太往前趴，腰替腿用力', fix: '重量减两成；全程踩实脚掌，胸和臀一起起来；换高脚杯深蹲' },
  { on: /squat|lunge|split|step/i, felt: ['Quads'], why: '膝盖先动、上身很直时，大腿前面本来就用得多', fix: '想多练臀：屁股先往后坐，上身略微前倾，步子迈大一点' },
  { on: /squat|lunge|split|step/i, felt: ['Glutes', 'Hamstrings'], why: '屁股往后坐得多，臀和大腿后面用得多', fix: '想多练大腿前面：上身直一点，脚跟垫高一点，膝盖往前走' },
  { on: /deadlift|pull through|good morn/i, felt: ['Quads'], why: '膝盖弯得太多，变成了蹲', fix: '膝盖只微弯，屁股往后推到大腿后面有拉紧感' },
  { on: /thrust|bridge|kickback/i, felt: ['Quads', 'Hamstrings', 'Lower Back'], why: '脚离身体太近会用到大腿前面，太远会用到大腿后面，顶过头会用到腰', fix: '顶到最高时小腿垂直地面；下巴微收，肋骨往下；最高点夹臀停 1–2 秒' },
  { on: /lateral raise|face pull|rear delt|y t raise|pec deck/i, felt: ['Traps', 'Upper Back', 'Front Delts'], why: '重量太大，靠耸肩把手带上去', fix: '重量减三成；肩膀先往下沉，想着手往两边伸远；抬到肩高就停' },
  { on: /overhead|shoulder press|military|arnold|landmine/i, felt: ['Triceps', 'Traps', 'Lower Back'], why: '手肘太靠前、耸肩，或靠挺腰借力', fix: '小臂保持垂直地面，收紧肚子和臀；换成坐着推' },
  { on: /curl(?!.*leg)/i, felt: ['Forearms', 'Front Delts'], why: '手腕往里勾得太紧，或手肘往前送', fix: '手腕放直，手肘固定在身体两侧；重量减两成' },
  { on: /tricep|pushdown|skullcrusher/i, felt: ['Front Delts', 'Forearms', 'Chest', 'Lats'], why: '上臂在晃动，用身体往下压', fix: '上臂贴住身体不动，只有小臂动；重量减两成' },
  { on: /leg curl|nordic/i, felt: ['Calves', 'Lower Back'], why: '脚尖勾得太紧，或臀部抬起来了', fix: '脚尖放松一点；髋压住垫子，慢慢放' },
  { on: /crunch|raise|bug|twist|pallof/i, felt: ['Hip Flexors', 'Lower Back'], why: '用腿的力量在抬，肚子没有卷起来', fix: '先把腰贴住，呼气，让骨盆往肋骨卷；膝盖弯着做' },
  { on: /calf/i, felt: ['Quads', 'none'], why: '幅度太小，或弹着做', fix: '最低点停 1 秒，最高点停 1 秒；重量减轻' },
]
export function feel(english: string, muscles: { english: string; share: number }[], felt: string) {
  const share = muscles.find((m) => m.english === felt)?.share ?? 0
  const kind = share >= 0.75 ? 'main' : share >= 0.3 ? 'helper' : felt === 'none' ? 'none' : 'other'
  const tips = FEEL.filter((f) => f.felt.includes(felt) && f.on.test(english)).slice(0, 2)
  return { kind, tips } as { kind: 'main' | 'helper' | 'other' | 'none'; tips: { why: string; fix: string }[] }
}

/** Something that hurts, kept until the person says it is gone. */
export interface Limit {
  site: Site
  since: string
  asked: string
  score: number
  programId?: number
  /** English names of the exercises that hurt, whatever place they usually load. */
  moves?: string[]
  /** Exercises that were taken out, to bring them back later. */
  changed: { day: number; index: number; from: Exercise; to: string | null }[]
}
export function loadLimits(text: string): Limit[] {
  try {
    const list = JSON.parse(text || '[]') as Limit[]
    const fine = (e: unknown) => typeof e === 'object' && e !== null && typeof (e as Exercise).id === 'string' && typeof (e as Exercise).slot === 'string'
    return Array.isArray(list) ? list.filter((l) => l && l.site in SITES && typeof l.since === 'string' && typeof l.asked === 'string' && Number.isFinite(l.score) && (l.moves === undefined || (Array.isArray(l.moves) && l.moves.every((m) => typeof m === 'string'))) && Array.isArray(l.changed) && l.changed.every((c) => Number.isInteger(c.day) && Number.isInteger(c.index) && fine(c.from))) : []
  } catch {
    return []
  }
}
