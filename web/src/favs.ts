/** Exercises that the person keeps because they do them often. Only on this phone, and in the backup. */
let list: string[] | null = null
/** Ids, the newest first. */
export function loadFavs(text: string | null): string[] {
  try {
    const all = JSON.parse(text || '[]')
    return Array.isArray(all) ? [...new Set(all.filter((x): x is string => typeof x === 'string'))] : []
  } catch {
    return []
  }
}
export function favs() {
  try {
    return (list ??= loadFavs(localStorage.getItem('favs')))
  } catch {
    return (list ??= [])
  }
}
export const isFav = (id: string) => favs().includes(id)
export function setFavs(next: string[]) {
  list = next
  try {
    localStorage.setItem('favs', JSON.stringify(next))
  } catch {
    // Private windows may not keep anything.
  }
  dispatchEvent(new Event('favs'))
}
export const toggleFav = (id: string) => setFavs(isFav(id) ? favs().filter((x) => x !== id) : [id, ...favs()])

/** A star that turns with the list, wherever it stands. */
export function star(id: string, name: string) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'star'
  button.dataset.star = id
  const show = () => {
    const on = isFav(id)
    button.textContent = on ? '★' : '☆'
    button.setAttribute('aria-pressed', String(on))
    button.setAttribute('aria-label', on ? `取消收藏${name}` : `收藏${name}`)
  }
  button.onclick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    toggleFav(id)
  }
  // One listener for all stars: see below.
  shows.set(button, show)
  show()
  return button
}
const shows = new WeakMap<Element, () => void>()
if (typeof addEventListener === 'function') addEventListener('favs', () => document.querySelectorAll('.star').forEach((b) => shows.get(b)?.()))
