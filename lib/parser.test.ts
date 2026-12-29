import assert from 'node:assert'
import test from 'node:test'
import { parseMermaidFlowchart } from './parser.ts'

test('parseMermaidFlowchart accepts the graph keyword and TB direction', () => {
  for (const [header, direction] of [
    ['flowchart TD', 'TD'],
    ['flowchart TB', 'TD'],
    ['graph TB', 'TD'],
    ['graph LR', 'LR'],
  ]) {
    const result = parseMermaidFlowchart(`${header}\n  A --> B`)
    assert.strictEqual(result.error, null, header)
    assert.strictEqual(result.direction, direction, header)
    assert.strictEqual(result.edges.length, 1, header)
  }
})
