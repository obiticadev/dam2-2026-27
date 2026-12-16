import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { escapeMdx as escape } from './mdx.mjs';

const root = new URL('../', import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
const nonempty = s => typeof s === 'string' && s.trim().length > 0;

export function validateDificilTheme(theme, source) {
  assert.equal(theme.id, source.id);
  assert.equal(theme.pdf, source.filename);
  assert.equal(theme.pageCount, source.pageCount);
  assert.ok(nonempty(theme.title));
  assert.equal(theme.tests.length, 2);
  assert.deepEqual(theme.tests.map(t => t.mode), ['eleccion', 'vf']);
  const ids = new Set();
  for (const test of theme.tests) {
    const vf = test.mode === 'vf';
    const prefix = `mp-${vf ? 'vf' : 'hard'}-${theme.id}`;
    assert.equal(test.id, prefix);
    assert.equal(test.route, `investigacion/${vf ? 'verdadero-falso' : 'dificil'}/${theme.id}`);
    assert.ok(nonempty(test.title));
    assert.equal(test.questions.length, 20);
    const counts = Array(vf ? 2 : 4).fill(0);
    for (const [i, q] of test.questions.entries()) {
      assert.equal(q.id, `${prefix}-${String(i + 1).padStart(2, '0')}`);
      assert.ok(!ids.has(q.id)); ids.add(q.id);
      assert.equal(q.type, '0');
      assert.ok(nonempty(q.question) && nonempty(q.topic));
      assert.equal(q.answers.length, counts.length);
      assert.ok(q.answers.every(nonempty));
      assert.equal(new Set(q.answers.map(a => a.trim().toLowerCase())).size, counts.length);
      if (vf) assert.deepEqual(q.answers, ['Verdadero', 'Falso']);
      assert.equal(q.answerExplanations.length, counts.length);
      assert.ok(q.answerExplanations.every(nonempty));
      assert.equal(q.key.length, counts.length);
      assert.match(q.key, /^[12]+$/);
      assert.equal([...q.key].filter(c => c === '2').length, 1);
      counts[q.key.indexOf('2')]++;
      assert.ok(q.pages.length > 0);
      assert.ok(q.pages.every(p => Number.isInteger(p) && p >= 1 && p <= theme.pageCount));
    }
    assert.deepEqual(counts, counts.map(() => vf ? 10 : 5));
  }
}

export function loadDificiles() {
  return read('sources/refuerzo/fuentes.json').documents.map(source => {
    const theme = read(`sources/dificiles/${source.id}.json`);
    validateDificilTheme(theme, source);
    return theme;
  });
}

export function renderDificilTest(theme, test, order) {
  const vf = test.mode === 'vf';
  let text = `---\ntitle: ${JSON.stringify(test.title)}\ndescription: ${JSON.stringify(`${theme.title}. Veinte preguntas de nivel difícil con explicación de cada alternativa.`)}\nsidebar:\n  order: ${order}\n---\n\nimport { Quiz, QuizResults } from 'starlight-quiz/components';\n\n**20 preguntas · nivel difícil · ${vf ? 'verdadero/falso' : 'cuatro opciones, una válida'}.**\n\nElaboración propia basada en **${escape(theme.pdf)}**, de Sergio Asunción Salmeán (URJC, 2026–2027). No son preguntas oficiales de examen. Los PDF no se publican.\n\nTras enviar cada respuesta verás el razonamiento de todas las alternativas y las páginas físicas del PDF donde repasar (portada = página 1). Las explicaciones permanecen ocultas hasta corregir. Las preguntas se barajan, sus opciones no. El progreso se guarda en este navegador.\n\n`;
  for (const q of test.questions) {
    text += `<Quiz id="${q.id}" class="mp-quiz-dificil" shuffle={false} showCorrect={true}>\n${escape(q.question)}\n\n`;
    text += q.answers.map((a, i) => `- [${q.key[i] === '2' ? 'x' : ' '}] ${escape(a)}\n\n  > ${escape(q.answerExplanations[i])}`).join('\n\n');
    text += `\n\n---\n\nRepasar: ${escape(theme.pdf)} · páginas ${q.pages.join(', ')}.\n\n</Quiz>\n\n`;
  }
  return text + '<QuizResults />\n';
}
