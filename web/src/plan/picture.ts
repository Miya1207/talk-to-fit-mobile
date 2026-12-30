/** Reads the text of pictures on the phone itself, with Tesseract (Apache-2.0). No picture leaves the phone. */
import { readScale, tall, vote, type Line } from '../diet/scale-read'

const at = (file: string) => new URL(`./ocr/7/${file}`, location.href.split('#')[0]).href

/** Dark letters on white, whatever the colours: how far each pixel is from the most common grey of its row. */
function evenOut(data: Uint8ClampedArray, width: number) {
  for (let row = 0; row < data.length; row += width * 4) {
    const count = new Uint16Array(64)
    for (let i = row; i < row + width * 4; i += 4) count[data[i] >> 2]++
    const ground = count.indexOf(Math.max(...count)) * 4 + 2
    for (let i = row; i < row + width * 4; i += 4) data[i] = data[i + 1] = data[i + 2] = 255 - Math.min(255, Math.abs(data[i] - ground) * 1.6)
  }
}

/** Big enough to read, small enough for a phone, and dark letters on a light ground. */
async function prepare(file: File, even = false) {
  const image = await createImageBitmap(file)
  const wide = even ? 780 : Math.min(1400, Math.max(1000, image.width))
  const scale = Math.min(wide / image.width, Math.sqrt(9e6 / (image.width * image.height)))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  const pen = canvas.getContext('2d', { willReadFrequently: true })!
  pen.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()
  const all = pen.getImageData(0, 0, canvas.width, canvas.height)
  const { data } = all
  let sum = 0
  for (let i = 0; i < data.length; i += 4) {
    const grey = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11
    data[i] = data[i + 1] = data[i + 2] = grey
    sum += grey
  }
  if (even) evenOut(data, canvas.width)
  else if (sum / (data.length / 4) < 110) for (let i = 0; i < data.length; i += 4) data[i] = data[i + 1] = data[i + 2] = 255 - data[i]
  pen.putImageData(all, 0, 0)
  return canvas
}

async function open(logger?: (m: { status: string; progress: number }) => void) {
  const { createWorker } = await import('tesseract.js')
  return createWorker('chi_sim', 1, {
    workerPath: at('worker.min.js'),
    corePath: at('tesseract-core-simd-lstm.wasm.js'),
    langPath: at('').replace(/\/$/, ''),
    workerBlobURL: false,
    // The service worker keeps the files.
    cacheMethod: 'none',
    logger: logger ?? (() => undefined),
  })
}

export async function readPictures(files: File[], progress: (part: number) => void) {
  let done = 0
  const worker = await open((m) => m.status === 'recognizing text' && progress((done + m.progress) / files.length))
  try {
    const texts: string[] = []
    for (const file of files) {
      texts.push((await worker.recognize(await prepare(file))).data.text)
      progress(++done / files.length)
    }
    return texts
  } finally {
    await worker.terminate()
  }
}

/** The digits of a big number, without the small unit beside or below it, on white. `canvas` has dark letters on white. */
function cutOut(canvas: HTMLCanvasElement, line: Line, high: number) {
  const [x, y] = [Math.max(0, Math.floor(line.x0) - 4), Math.max(0, Math.floor(line.y0) - 4)]
  const [w, h] = [Math.min(canvas.width - x, Math.ceil(line.x1 - line.x0) + 8), Math.min(canvas.height - y, Math.ceil(line.y1 - line.y0) + 8)]
  const { data } = canvas.getContext('2d')!.getImageData(x, y, w, h)
  const ink = (i: number, j: number) => data[(j * w + i) * 4] < 130
  /** Runs of rows or columns with something in them. */
  const runs = (length: number, has: (n: number) => boolean) => {
    const out: [number, number][] = []
    for (let n = 0; n < length; n++) if (has(n)) (n && has(n - 1) && out.length ? (out.at(-1)![1] = n + 1) : out.push([n, n + 1]))
    return out
  }
  const across = Array.from({ length: w }, (_, i) => i)
  const row = runs(h, (j) => across.some((i) => ink(i, j))).sort((a, b) => b[1] - b[0] - (a[1] - a[0]))[0]
  if (!row) return null
  const down = Array.from({ length: row[1] - row[0] }, (_, j) => j + row[0])
  const columns = runs(w, (i) => down.some((j) => ink(i, j)))
  const size = columns.map(([a, b]) => {
    const rows = down.filter((j) => across.slice(a, b).some((i) => ink(i, j)))
    return rows.at(-1)! - rows[0] + 1
  })
  const full = size.map((s) => s > 0.8 * Math.max(...size))
  const [left, right] = [columns[full.indexOf(true)][0], columns[full.lastIndexOf(true)][1]]
  const scale = high / (row[1] - row[0])
  const cut = document.createElement('canvas')
  cut.width = Math.round((right - left) * scale) + 40
  cut.height = high + 40
  const pen = cut.getContext('2d')!
  pen.fillStyle = '#fff'
  pen.fillRect(0, 0, cut.width, cut.height)
  pen.drawImage(canvas, x + left, y + row[0], right - left, row[1] - row[0], 20, 20, cut.width - 40, high)
  return { cut, box: { x0: x + left, x1: x + right, y0: y + row[0], y1: y + row[1] } }
}

/** The weight and the body fat on a screenshot of the app of a scale. The screen is read twice in different ways, and its big numbers twice more by themselves. */
export async function readScreenshot(file: File, known?: number) {
  const worker = await open()
  try {
    const looks: Line[][] = []
    let canvas!: HTMLCanvasElement
    // Loose pieces of text all over the screen, not paragraphs.
    await worker.setParameters({ tessedit_pageseg_mode: '11' as never })
    for (const even of [false, true]) {
      canvas = await prepare(file, even)
      const { data } = await worker.recognize(canvas, {}, { blocks: true, text: false })
      looks.push((data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines)).map((l) => ({ text: l.text, ...l.bbox })))
    }
    const last = looks[1]
    const big = tall(last)
    await worker.setParameters({ tessedit_pageseg_mode: '7' as never, tessedit_char_whitelist: '0123456789.' })
    for (const high of big.length ? [36, 52] : []) {
      const better = [...last]
      for (const line of big) {
        const part = cutOut(canvas, line, high)
        const digits = part && /\d{1,3}(\.\d{1,2})?/.exec((await worker.recognize(part.cut)).data.text.replace(/\s/g, ''))?.[0]
        if (digits) better[last.indexOf(line)] = { text: digits + (/kg|公\s*斤|千\s*克|斤|lb|%/i.exec(line.text)?.[0] ?? ''), ...part.box }
      }
      looks.unshift(better)
    }
    return { ...vote(looks.map((l) => readScale(l, known))), looks }
  } finally {
    await worker.terminate()
  }
}
