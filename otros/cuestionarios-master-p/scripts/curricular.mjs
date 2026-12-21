import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { escapeMdx as escape } from './mdx.mjs';

// Bloque «Diseño curricular · Nivel difícil»: un test de 20 preguntas por módulo
// del material docente de la asignatura (siete módulos), con explicación por alternativa.
const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const nonempty = s => typeof s === 'string' && s.trim().length > 0;

export function validateCurricularTheme(theme, source) {
  assert.equal(theme.id, source.id);
  assert.ok(nonempty(theme.title));
  assert.deepEqual(theme.documents.map(d => [d.key, d.filename, d.pageCount]),
    source.documents.map(d => [d.key, d.filename, d.pageCount]), `${theme.id}: documentos registrados`);
  const docs = new Map(theme.documents.map(d => [d.key, d]));
  for (const d of theme.documents) assert.ok(['páginas', 'diapositivas'].includes(d.unit));
  const test = theme.test;
  const prefix = `mp-dc-${theme.id}`;
  assert.equal(test.id, prefix);
  assert.equal(test.route, `diseno-curricular/dificil/${theme.id}`);
  assert.ok(nonempty(test.title));
  assert.equal(test.questions.length, 20);
  const counts = [0, 0, 0, 0];
  for (const [i, q] of test.questions.entries()) {
    assert.equal(q.id, `${prefix}-${String(i + 1).padStart(2, '0')}`);
    assert.equal(q.type, '0');
    assert.ok(nonempty(q.question) && nonempty(q.topic));
    assert.equal(q.answers.length, 4);
    assert.ok(q.answers.every(nonempty));
    assert.equal(new Set(q.answers.map(a => a.trim().toLowerCase())).size, 4);
    assert.equal(q.answerExplanations.length, 4);
    assert.ok(q.answerExplanations.every(nonempty));
    assert.match(q.key, /^[12]{4}$/);
    assert.equal([...q.key].filter(c => c === '2').length, 1);
    counts[q.key.indexOf('2')]++;
    assert.ok(q.refs.length > 0, `${q.id}: referencia al material`);
    for (const ref of q.refs) {
      const doc = docs.get(ref.doc);
      assert.ok(doc, `${q.id}: documento ${ref.doc}`);
      assert.ok(ref.pages.length > 0);
      assert.ok(ref.pages.every(p => Number.isInteger(p) && p >= 1 && p <= doc.pageCount), `${q.id}: páginas`);
    }
  }
  assert.deepEqual(counts, [5, 5, 5, 5], `${theme.id}: cinco soluciones por posición`);
}

export function loadCurricular() {
  return read('sources/curricular/fuentes.json').modules.map(source => {
    const theme = read(`sources/curricular/${source.id}.json`);
    validateCurricularTheme(theme, source);
    return theme;
  });
}

export function referenceText(theme, q) {
  const docs = new Map(theme.documents.map(d => [d.key, d]));
  return 'Repasar: ' + q.refs.map(({ doc, pages }) => {
    const d = docs.get(doc);
    return `${d.filename} · ${d.unit} ${pages.join(', ')}`;
  }).join('; ') + '.';
}

export function renderCurricularTest(theme, order) {
  const test = theme.test;
  const files = theme.documents.map(d => `**${escape(d.filename)}**`).join(', ');
  let text = `---\ntitle: ${JSON.stringify(test.title)}\ndescription: ${JSON.stringify(`Diseño curricular. ${theme.title}. Veinte preguntas de nivel difícil con explicación de cada alternativa.`)}\nsidebar:\n  order: ${order}\n---\n\nimport { Quiz, QuizResults } from 'starlight-quiz/components';\n\n**20 preguntas · nivel difícil · cuatro opciones, una válida.**\n\nElaboración propia basada en el material docente del módulo: ${files}. No son preguntas oficiales de examen ni proceden de Daypo. Los archivos no se publican.\n\nTras enviar cada respuesta verás por qué encaja o falla cada alternativa y dónde repasar (página física del PDF, portada = 1; en la presentación, número de diapositiva). Las explicaciones permanecen ocultas hasta corregir. Las preguntas se barajan, sus opciones no. El progreso se guarda en este navegador.\n\n`;
  for (const q of test.questions) {
    text += `<Quiz id="${q.id}" class="mp-quiz-dificil" shuffle={false} showCorrect={true}>\n${escape(q.question)}\n\n`;
    text += q.answers.map((a, i) => `- [${q.key[i] === '2' ? 'x' : ' '}] ${escape(a)}\n\n  > ${escape(q.answerExplanations[i])}`).join('\n\n');
    text += `\n\n---\n\n${escape(referenceText(theme, q))}\n\n</Quiz>\n\n`;
  }
  return text + '<QuizResults />\n';
}
