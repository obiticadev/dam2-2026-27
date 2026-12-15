import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8')
let slides
try { slides = await read('slides.md') }
catch { assert.fail('Missing slides.md: the presentation has not been built yet') }
assert.equal((slides.match(/<h1[\s>]/g) || []).length, 10, 'Nine slides plus one sources appendix')
for (const name of ['Rubén', 'Dani', 'Oliver'])
  assert.equal((slides.match(new RegExp(`^speaker: ${name}$`, 'gm')) || []).length, 3, `${name}: exactly three slides`)
assert(!/<!--|v-click|<v-click|src:.*guiones|guiones\//.test(slides), 'No private notes, imports or hidden reveal steps')
assert.match(slides, /film.*2006|2006.*film/i, 'Film version must be explicit')
assert.match(slides, /href="#\/10"/, 'Conclusion links to sources')
assert.match(slides, /href="#\/9"/, 'Sources link back to conclusion')
const reports = []
for (const [file, numbers] of [['RUBEN', [1, 2, 3]], ['DANI', [4, 5, 6]], ['OLIVER', [7, 8, 9]]]) {
  const script = await read(`guiones/${file}.md`)
  if (file === 'RUBEN') assert.match(script, /In 1604, he joined the Gunpowder Plot/, 'Recruitment was in 1604; attack and arrest were in 1605')
  assert.deepEqual([...script.matchAll(/^## Slide (\d+)/gm)].map(m => +m[1]), numbers, `${file}: slide assignment`)
  assert.match(script, /propuestas.*validar/i, 'Opinions must be identified as proposed')
  const speech = [...script.matchAll(/<!-- speech -->\s*([\s\S]*?)\s*<!-- \/speech -->/g)].map(m => m[1])
  assert.equal(speech.length, 3, `${file}: three speech blocks`)
  const words = speech.join(' ').split(/\s+/).length
  assert(words >= 160 && words <= 215, `${file}: ${words} words; aim for 160–210 (215 maximum)`)
  assert.match(speech.join(' '), /surpris|interesting|striking/i, 'Personal reflection')
  assert.match(speech.join(' '), /don't|do not|however|but /i, 'Critical nuance')
  reports.push({ speaker: file, words })
}
const sources = await read('FUENTES.md')
for (const domain of ['parliament.uk', 'hrp.org.uk', 'londonmuseum.org.uk', 'bfi.org.uk', 'britannica.com'])
  assert(sources.includes(domain), `Missing source: ${domain}`)
for (const requirement of ['Who is who?', 'Who was the real historical person?', 'Who is the fictional character?', 'What is Anonymous?', 'Why is the mask so important?', 'Naturaleza', 'Contexto', 'Objetivos', 'Métodos', 'Identidad', 'Máscara', 'Conexiones'])
  assert(sources.includes(requirement), `Missing coverage mapping: ${requirement}`)
const publicFiles = await readdir(new URL('../public/', import.meta.url), { recursive: true })
assert(!publicFiles.some(file => /\.(md|pdf|docx)$/i.test(file)), 'No preparation documents in public/')
console.log('Content checks passed:', reports)
