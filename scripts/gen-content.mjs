#!/usr/bin/env node
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outPath = resolve(__dirname, '..', 'content', 'index.md')

const MARKDOWN_BYTES = Number(process.env.MD_BYTES ?? 25000)
const DESCRIPTION_BYTES = Number(process.env.DESC_BYTES ?? 50000)

const PARAGRAPH = 'CAP theorem, ACID versus BASE, partition tolerance, consistency and availability form the backbone of distributed-systems thinking. Writers revisit these ideas for good reason: they are the smallest set of concepts that lets you reason precisely about failure modes in real deployments. '

function repeatToBytes(unit, target) {
  let out = ''
  while (Buffer.byteLength(out, 'utf8') < target) out += unit
  return out.slice(0, target)
}

const bodyProse = repeatToBytes(PARAGRAPH + '\n\n', MARKDOWN_BYTES)
const description = repeatToBytes(PARAGRAPH, DESCRIPTION_BYTES).replace(/\n/g, ' ').replace(/"/g, "'")

const frontmatter = [
  '---',
  'title: Distributed systems foundations',
  `description: "${description}"`,
  '---',
  '',
].join('\n')

const md = frontmatter + bodyProse + '\n'

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(outPath, md, 'utf8')

console.log(`Wrote ${outPath}`)
console.log(`  markdown bytes : ${Buffer.byteLength(bodyProse, 'utf8')}`)
console.log(`  description    : ${Buffer.byteLength(description, 'utf8')}`)
console.log(`  total file     : ${Buffer.byteLength(md, 'utf8')}`)
