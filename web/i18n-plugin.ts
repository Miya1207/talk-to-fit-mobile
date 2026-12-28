import ts from 'typescript'
import type { Plugin } from 'vite'

const CHINESE = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/
const SKIP = /\/i18n\.ts$|node_modules/

/** The key of a text in the dictionary: the Chinese text, with {0}, {1}… for what is filled in. */
export function keyOf(node: ts.StringLiteralLike | ts.TemplateExpression) {
  return ts.isTemplateExpression(node) ? node.head.text + node.templateSpans.map((s, i) => `{${i}}${s.literal.text}`).join('') : node.text
}

/** Finds every Chinese text of a source file, the inner ones too. */
export function texts(code: string, file: string) {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true)
  const found: (ts.StringLiteralLike | ts.TemplateExpression)[] = []
  const visit = (node: ts.Node) => {
    if ((ts.isStringLiteralLike(node) || ts.isTemplateExpression(node)) && CHINESE.test(keyOf(node))) {
      const parent = node.parent
      if (ts.isPropertyAssignment(parent) && parent.name === node) throw new Error(`Chinese as a key in ${file}: ${node.getText()}`)
      if (!ts.isLiteralTypeNode(parent)) found.push(node)
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

/** Writes the site in Chinese once, and lets `t` look every text up when it runs in English. */
export function translated(): Plugin {
  return {
    name: 'translated',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.ts') || !file.includes('/src/') || SKIP.test(file) || !CHINESE.test(code)) return
      const nodes = new Set<ts.Node>(texts(code, file))
      const write = (node: ts.Node): string => {
        const inside: [number, number, string][] = []
        const look = (child: ts.Node) => {
          if (nodes.has(child)) inside.push([child.getStart(), child.end, write(child)])
          else ts.forEachChild(child, look)
        }
        if (ts.isTemplateExpression(node) && nodes.has(node)) return `t__(${[JSON.stringify(keyOf(node)), ...node.templateSpans.map((s) => write(s.expression))].join(', ')})`
        if (nodes.has(node)) return `t__(${JSON.stringify(keyOf(node as ts.StringLiteralLike))})`
        ts.forEachChild(node, look)
        const from = ts.isSourceFile(node) ? 0 : node.getStart()
        let out = ''
        let at = from
        for (const [start, end, text] of inside) {
          out += code.slice(at, start) + text
          at = end
        }
        return out + code.slice(at, node.end)
      }
      if (!nodes.size) return
      const source = [...nodes][0].getSourceFile()
      const here = file.slice(0, file.indexOf('/src/') + 5)
      const up = '../'.repeat(file.slice(here.length).split('/').length - 1) || './'
      return { code: `import { t as t__ } from '${up}i18n'\n${write(source)}`, map: null }
    },
  }
}
