import { hardOn, type Site } from '../body/pain'
import type { Exercise } from './db'
import { credit, type Group, type Worked } from './volume'

/** What to do before the weights: a few easy movements for the parts that are trained. `[id, how much]` */
export function warmFor(exercises: Exercise[], find: (id: string) => Worked | undefined, english: (id: string) => string, sore: Site[], calm: boolean) {
  const trains = (groups: Group[]) => exercises.some((e) => groups.some((g) => credit(find(e.id), g) === 1))
  const legs = trains(['quad', 'ham', 'glute'])
  const upper = trains(['chest', 'back', 'side'])
  const list: [string, string][] = [
    ...(legs ? ([['leg-swings-front-to-back', '每条腿 10 次'], ['walking-knee-hugs', '每条腿 5 次']] as [string, string][]) : []),
    ...(upper ? ([['arm-circles-front-back', '前后各 10 圈'], ['cat-camel', '慢慢做 8 次']] as [string, string][]) : []),
    ...(legs && !calm ? ([['bodyweight-squat', '10 次，由浅到深']] as [string, string][]) : []),
    ...(legs && calm ? ([['glute-bridge', '10 次']] as [string, string][]) : []),
  ]
  if (!list.length) list.push(['arm-circles-front-back', '前后各 10 圈'], ['cat-camel', '慢慢做 8 次'])
  return list.filter(([id]) => find(id) && !hardOn(english(id), sore))
}
