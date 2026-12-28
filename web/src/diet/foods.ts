import { t } from '../i18n'
import table from '../foods.json'

/** The foods in the language of the site. `both` is for the search. */
export default table.map((f) => ({ ...f, zh: t(f.zh), group: t(f.group), portions: f.portions.map(([label, grams]) => [t(label as string), grams]), both: `${f.zh} ${t(f.zh)}` }))
