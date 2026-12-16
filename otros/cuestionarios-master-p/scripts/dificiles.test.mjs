import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';

const moduleUrl = new URL('./dificiles.mjs', import.meta.url);
const source = { id: 't1', filename: 'teoria.pdf', pageCount: 56 };
function fixture() {
  return {
    id: 't1', title: 'T1', pdf: 'teoria.pdf', pageCount: 56,
    tests: ['eleccion', 'vf'].map((mode) => ({
      id: `mp-${mode === 'vf' ? 'vf' : 'hard'}-t1`, title: 'T1', mode,
      route: `investigacion/${mode === 'vf' ? 'verdadero-falso' : 'dificil'}/t1`,
      questions: Array.from({ length: 20 }, (_, i) => ({
        id: `mp-${mode === 'vf' ? 'vf' : 'hard'}-t1-${String(i + 1).padStart(2, '0')}`,
        type: '0', question: `Caso ${mode} ${i}?`, topic: 'Método', pages: [38],
        answers: mode === 'vf' ? ['Verdadero', 'Falso'] : ['Una', 'Dos', 'Tres', 'Cuatro'],
        key: Array.from({ length: mode === 'vf' ? 2 : 4 }, (_, j) => j === i % (mode === 'vf' ? 2 : 4) ? '2' : '1').join(''),
        answerExplanations: Array(mode === 'vf' ? 2 : 4).fill('Se justifica por las condiciones del caso.'),
      })),
    })),
  };
}
test('El contrato valida bancos y rechaza preguntas incompletas o incompatibles', async () => {
  assert.ok(existsSync(moduleUrl), 'Debe existir el módulo de bancos difíciles');
  const { validateDificilTheme } = await import(moduleUrl);
  assert.doesNotThrow(() => validateDificilTheme(fixture(), source));
  const mutations = [
    b => b.tests[0].questions.pop(),
    b => b.tests[0].questions.push(structuredClone(b.tests[0].questions[0])),
    b => b.tests[0].questions[0].answerExplanations.pop(),
    b => b.tests[0].questions[0].answerExplanations[0] = '',
    b => b.tests[0].questions[0].key = '21',
    b => b.tests[0].questions[0].key = '2211',
    b => b.tests[0].questions[0].pages = [57],
    b => b.tests[0].questions[0].pages = [],
    b => b.tests[0].questions[1].id = b.tests[0].questions[0].id,
    b => b.tests[1].route = b.tests[0].route,
    b => b.tests[0].mode = 'otro',
    b => b.tests[1].questions[0].answers = ['Sí', 'No'],
    b => b.tests[1].questions[0].key = '12',
    b => b.tests[0].questions[0].key = '1211',
  ];
  for (const mutate of mutations) {
    const bank = fixture(); mutate(bank);
    assert.throws(() => validateDificilTheme(bank, source), mutate.toString());
  }
});
test('Renderiza feedback por alternativa sin convertirlo en texto de opción', async () => {
  assert.ok(existsSync(moduleUrl), 'Debe existir el renderizador');
  const { renderDificilTest } = await import(moduleUrl);
  const b = fixture();
  b.tests[0].questions[0].question = '¿x < 3 & {y} [z]?';
  const text = renderDificilTest(b, b.tests[0], 1);
  assert.equal((text.match(/<Quiz id=/g) ?? []).length, 20);
  assert.equal((text.match(/class="mp-quiz-dificil"/g) ?? []).length, 20);
  assert.equal((text.match(/^\s+> /gm) ?? []).length, 80);
  assert.match(text, /&lt; 3 &amp; &#123;y&#125; &#91;z&#93;/);
  assert.match(text, /showCorrect=\{true\}/);
  assert.match(text, /Repasar: teoria\.pdf · páginas 38/);
  assert.doesNotMatch(text, /title="Pregunta/);
});
test('Los siete PDF aportan 280 preguntas nuevas y justificadas sin repetir enunciados', async () => {
  const { loadDificiles } = await import(moduleUrl);
  const banks = loadDificiles();
  assert.equal(banks.length, 7);
  assert.equal(banks.flatMap(b => b.tests).length, 14);
  const old = JSON.parse(readFileSync(new URL('../sources/daypo.json', import.meta.url))).tests.flatMap(t => t.questions);
  for (const b of banks) {
    old.push(...JSON.parse(readFileSync(new URL(`../sources/refuerzo/${b.id}.json`, import.meta.url))).tests.flatMap(t => t.questions));
  }
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu, ' ').trim();
  const statements = new Set(old.map(q => normalize(q.question)));
  const ids = new Set(old.map(q => q.id));
  let total = 0;
  for (const b of banks) for (const t of b.tests) for (const q of t.questions) {
    assert.ok(!statements.has(normalize(q.question)), q.id);
    statements.add(normalize(q.question));
    assert.ok(!ids.has(q.id), q.id); ids.add(q.id);
    total++;
  }
  assert.equal(total, 280);
});
test('La longitud no señala sistemáticamente la alternativa válida', async () => {
  const { loadDificiles } = await import(moduleUrl);
  for (const b of loadDificiles()) {
    const questions = b.tests[0].questions;
    const longest = questions.filter(q => {
      const length = q.answers[q.key.indexOf('2')].length;
      return q.answers.every((a, i) => i === q.key.indexOf('2') || a.length < length);
    }).length;
    assert.ok(longest <= 8, `${b.id}: ${longest}/20 válidas exclusivamente más largas`);
    const ordered = b.tests[1].questions.map(q => q.key).join(',');
    assert.notEqual(ordered, Array.from({ length: 20 }, (_, i) => i % 2 ? '12' : '21').join(','));
    assert.notEqual(ordered, Array.from({ length: 20 }, (_, i) => i % 2 ? '21' : '12').join(','));
  }
});
test('Portada y navegación incorporan catorce test difíciles sin eliminar los existentes', async () => {
  const { loadDificiles } = await import(moduleUrl);
  const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
  const home = read('src/content/docs/index.mdx');
  const config = read('astro.config.mjs');
  assert.match(home, /40 test · 1002 preguntas/);
  assert.match(config, /Nivel difícil/);
  assert.match(config, /Verdadero\/Falso difícil/);
  for (const b of loadDificiles()) for (const t of b.tests) {
    assert.ok(home.includes(`/${t.route}/`), t.id);
    assert.ok(existsSync(new URL(`../src/content/docs/${t.route}.mdx`, import.meta.url)));
  }
});
test('Los cálculos nuevos coinciden con operaciones independientes y el divisor indicado', async () => {
  const { loadDificiles } = await import(moduleUrl);
  const all = loadDificiles().flatMap(b => b.tests.flatMap(t => t.questions));
  const get = id => { const q = all.find(q => q.id === id); assert.ok(q, id); return q; };
  const check = (id, fragment, expected) => {
    const q = get(id);
    assert.ok(q.question.includes(fragment), `${id}: datos del ejercicio`);
    assert.ok(q.answers[q.key.indexOf('2')].startsWith(expected), `${id}: ${expected}`);
  };
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const variance = a => mean(a.map(x => (x - mean(a)) ** 2));
  const median = a => { const s = a.toSorted((a, b) => a - b); return (s[Math.floor((s.length - 1) / 2)] + s[Math.ceil((s.length - 1) / 2)]) / 2; };
  const d = (n, digits) => (digits === undefined ? String(n) : n.toFixed(digits)).replace('.', ',');
  check('mp-hard-t411-01', 'panel de 16', `IVC = ${d((14 - 16 / 2) / (16 / 2))};`);
  check('mp-hard-t411-02', 'N = 12 y ne = 11', `IVC ≈ ${d((11 - 6) / 6, 3)}; proporción ≈ ${d(11 / 12, 3)}.`);
  check('mp-hard-t411-03', 'cinco ítems', `α = ${d(5 / 4 * (1 - 6 / 15))};`);
  check('mp-hard-t411-12', 'N = 10', `${d(2 / 10, 2)}.`);
  check('mp-hard-t411-13', '8 de 10', `A obtiene ${d(2 * 8 / 10 - 1, 2)}; B obtiene ${d(2 * 12 / 16 - 1, 2)}.`);
  check('mp-hard-t411-14', 'tres ítems', `${d(3 / 2 * (1 - 9 / 18))}.`);
  check('mp-hard-t42-01', '2, 2, 5, 7 y 9', `Media ${mean([2, 2, 5, 7, 9])}; mediana ${median([2, 2, 5, 7, 9])}; moda 2.`);
  check('mp-hard-t42-02', '1, 3, 3 y 5', `Varianza ${variance([1, 3, 3, 5])}; desviación típica ≈ ${d(Math.sqrt(variance([1, 3, 3, 5])), 2)}.`);
  check('mp-hard-t42-03', '4, 5, 5, 6 y 30', `Media ${mean([4, 5, 5, 6, 30])}; mediana ${median([4, 5, 5, 6, 30])}.`);
  assert.equal(variance([2, 2, 8, 8]), 9); assert.equal(variance([2, 5, 5, 8]), 4.5);
  check('mp-hard-t42-04', 'B = 2, 5, 5, 8', 'Igual media y rango; A tiene mayor varianza.');
  check('mp-hard-t42-06', 'varianza con divisor n era 3', `${3 * 2 ** 2}.`);
  check('mp-hard-t42-07', '0, 4, 6', `10/3 ≈ ${d(mean([0, 4, 6]), 2)}.`);
  check('mp-hard-t42-09', '1, 1, 4, 4, 4 y 10', `Media ${mean([1, 1, 4, 4, 4, 10])}; desviación típica ${Math.sqrt(variance([1, 1, 4, 4, 4, 10]))}.`);
  check('mp-hard-t42-11', '−3, −1, 1 y 3', `${mean([-3, -1, 1, 3].map(x => x ** 2))}.`);
  check('mp-hard-t42-20', '1, 2, 2, 6, 8 y 11', `${median([1, 2, 2, 6, 8, 11])}.`);
  for (const [fragment, data, expected] of [['En 0, 2, 4 y 6', [0, 2, 4, 6], true], ['En 2, 2, 3 y 9', [2, 2, 3, 9], false]]) {
    const q = all.find(q => q.id.startsWith('mp-vf-t42-') && q.question.startsWith(fragment));
    assert.ok(q); assert.equal(q.key, expected ? '21' : '12');
    if (expected) assert.equal(variance(data), 5);
    else { assert.equal(mean(data), 4); assert.equal(median(data), 2.5); }
  }
});
