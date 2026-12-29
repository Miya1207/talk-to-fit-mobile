import type { Frame, Point } from './rules'

/**
 * Finds the joints in a video on the phone itself, with MediaPipe Pose Landmarker (Apache-2.0). No video leaves the phone.
 * Version 0.10.21 is used on purpose: later ones send notes about their use to Google.
 */
const at = (file: string) => new URL(`./pose/1/${file}`, location.href.split('#')[0]).href

type Finder = import('@mediapipe/tasks-vision').PoseLandmarker
let finder: Promise<Finder> | null = null

/** The model, with a note of how much has arrived. */
async function fetchModel(progress: (part: number) => void) {
  const response = await fetch(at('pose_landmarker_full.task'))
  if (!response.ok || !response.body) throw new Error(String(response.status))
  const size = Number(response.headers.get('content-length')) || 9_398_198
  const parts: Uint8Array[] = []
  let got = 0
  const reader = response.body.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    parts.push(value)
    progress(Math.min(1, (got += value.length) / size))
  }
  const all = new Uint8Array(got)
  let to = 0
  for (const p of parts) {
    all.set(p, to)
    to += p.length
  }
  return all
}

export function loadFinder(progress: (part: number) => void) {
  finder ??= (async () => {
    const [{ PoseLandmarker }, model] = await Promise.all([import('@mediapipe/tasks-vision'), fetchModel(progress)])
    return PoseLandmarker.createFromOptions(
      { wasmLoaderPath: at('vision_wasm_internal.js'), wasmBinaryPath: at('vision_wasm_internal.wasm') },
      // Every picture on its own: following the body from one picture to the next got lost with people who lie down.
      { baseOptions: { modelAssetBuffer: model, delegate: 'CPU' }, runningMode: 'IMAGE', numPoses: 1, minPoseDetectionConfidence: 0.3, minPosePresenceConfidence: 0.3 },
    )
  })()
  finder.catch(() => (finder = null))
  return finder
}

const once = (target: EventTarget, name: string, wait: number) =>
  new Promise<void>((resolve, reject) => {
    const end = (act: () => void) => () => (clearTimeout(timer), target.removeEventListener(name, good), target.removeEventListener('error', bad), act())
    const good = end(resolve)
    const bad = end(() => reject(new Error('video')))
    const timer = setTimeout(end(() => reject(new Error('slow'))), wait)
    target.addEventListener(name, good)
    target.addEventListener('error', bad)
  })

export interface Film {
  video: HTMLVideoElement
  width: number
  height: number
  seconds: number
  close: () => void
}
export async function openFilm(file: Blob): Promise<Film> {
  const video = document.createElement('video')
  const url = URL.createObjectURL(file)
  Object.assign(video, { muted: true, playsInline: true, preload: 'auto' })
  video.setAttribute('playsinline', '')
  const close = () => {
    video.removeAttribute('src')
    video.load()
    URL.revokeObjectURL(url)
  }
  try {
    const ready = once(video, 'loadeddata', 20_000)
    video.src = url
    video.load()
    await ready
    // Films made in a browser may not know how long they are.
    if (!Number.isFinite(video.duration)) {
      const known = once(video, 'durationchange', 5000).catch(() => undefined)
      video.currentTime = 1e7
      await known
    }
  } catch (error) {
    close()
    throw error
  }
  return { video, width: video.videoWidth, height: video.videoHeight, seconds: video.duration, close }
}

export async function showAt(film: Film, seconds: number) {
  const t = Math.min(Math.max(0, seconds), Math.max(0, film.seconds - 0.05))
  if (Math.abs(film.video.currentTime - t) < 0.001 && film.video.readyState >= 2) return
  const there = once(film.video, 'seeked', 4000)
  film.video.currentTime = t
  await there
}

/** Pictures a second. A press takes one to two seconds each way. */
const RATE = 8
export const LONGEST = 45

export async function watch(film: Film, tell: (part: number, picture: HTMLCanvasElement, points: Point[] | null) => void, stopped: () => boolean): Promise<Frame[]> {
  const model = await loadFinder(() => undefined)
  const scale = Math.min(1, 640 / Math.max(film.width, film.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(film.width * scale)
  canvas.height = Math.round(film.height * scale)
  const pen = canvas.getContext('2d', { willReadFrequently: true })!
  const count = Math.floor(Math.min(LONGEST, film.seconds) * RATE)
  const frames: Frame[] = []
  let missed = 0
  for (let i = 0; i < count && !stopped(); i++) {
    const t = i / RATE
    try {
      await showAt(film, t)
    } catch (error) {
      // One picture may be broken, a whole film not.
      if (++missed > 5) throw error
      continue
    }
    pen.drawImage(film.video, 0, 0, canvas.width, canvas.height)
    const found = model.detect(canvas).landmarks[0]
    const p = found?.map((q): Point => [q.x * canvas.width, q.y * canvas.height, q.visibility ?? 0]) ?? null
    frames.push({ t, p })
    tell((i + 1) / count, canvas, p)
    // Lets the page draw, and the buttons work.
    await new Promise((go) => setTimeout(go))
  }
  return frames
}
