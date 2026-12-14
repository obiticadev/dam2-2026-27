import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import * as generator from './generar-cuestionarios.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const themeIds = ['t1', 't2', 't3', 't411', 't412', 't42', 't5'];
const normalize = (value) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

test('El refuerzo muestra la fuente tras corregir, sin numeración fija contradictoria', () => {
  assert.equal(typeof generator.renderRefuerzoTest, 'function', 'Falta integrar el refuerzo');
  const theme = { title: 'T1 · Prueba', pdf: 'Un <PDF>.pdf', pageCount: 8 };
  const item = { id: 'mp-ref-prueba-a-01', type: '0', question: '¿Qué aporta el método?',
    answers: ['A', 'B', 'C', 'D'], key: '1211', explanation: 'Permite justificar el procedimiento.',
    pages: [4, 5], topic: 'Método' };
  const output = generator.renderRefuerzoTest(theme, { title: 'Refuerzo A', mode: 'conceptos', questions: [item] }, 1);
  assert.ok(output.includes('id="mp-ref-prueba-a-01"'));
  assert.doesNotMatch(output, /title="Pregunta/);
  assert.ok(output.includes('Repasar: Un &lt;PDF&gt;.pdf · páginas 4, 5.'));
  assert.equal((output.match(/<QuizResults\s*\/>/g) ?? []).length, 1);
  assert.ok(output.indexOf('---\n\nPermite') < output.indexOf('Repasar:'));
  assert.ok(output.includes('elaboración nueva'));
});

test('Siete PDF tienen dos test de veinte preguntas fundamentadas y no duplicadas', () => {
  const sources = read('sources/refuerzo/fuentes.json');
  assert.deepEqual(sources.documents.map(({ id }) => id), themeIds);
  const ids = new Set();
  const questions = new Set();
  const old = read('sources/daypo.json').tests.flatMap(({ questions }) => questions);
  const oldQuestions = new Set(old.map(({ question }) => normalize(question)));
  let total = 0;
  for (const id of themeIds) {
    const file = `sources/refuerzo/${id}.json`;
    assert.ok(existsSync(new URL(file, root)), `Falta banco ${id}`);
    const theme = read(file);
    const source = sources.documents.find((document) => document.id === id);
    assert.equal(theme.id, id);
    assert.equal(theme.pdf, source.filename);
    assert.equal(theme.pageCount, source.pageCount);
    assert.ok(theme.coverage.length >= 3, 'Cobertura comparada con el banco previo');
    for (const row of theme.coverage) {
      for (const field of ['topic', 'existing', 'reinforcement']) assert.ok(row[field]?.trim());
    }
    assert.equal(theme.tests.length, 2);
    assert.deepEqual(theme.tests.map(({ mode }) => mode), ['conceptos', 'aplicacion']);
    for (const [testIndex, quiz] of theme.tests.entries()) {
      const suffix = testIndex === 0 ? 'a' : 'b';
      assert.equal(quiz.id, `${id}-${suffix}`);
      assert.equal(quiz.route, `investigacion/refuerzo/${id}-${suffix}`);
      assert.equal(quiz.questions.length, 20, quiz.id);
      const positions = [0, 0, 0, 0];
      for (const [index, question] of quiz.questions.entries()) {
        assert.equal(question.id, `mp-ref-${id}-${suffix}-${String(index + 1).padStart(2, '0')}`);
        assert.ok(!ids.has(question.id), 'Identificador único');
        ids.add(question.id);
        const text = normalize(question.question);
        assert.ok(!questions.has(text), `${question.id}: enunciado no repetido`);
        assert.ok(!oldQuestions.has(text), `${question.id}: no copia un enunciado Daypo`);
        questions.add(text);
        assert.equal(question.type, '0');
        assert.equal(question.answers.length, 4);
        assert.equal(new Set(question.answers.map(normalize)).size, 4);
        assert.match(question.key, /^[12]{4}$/);
        assert.equal([...question.key].filter((value) => value === '2').length, 1);
        positions[question.key.indexOf('2')]++;
        assert.ok(question.explanation?.length >= 70, 'Explicación sustantiva');
        assert.ok(question.topic?.trim());
        assert.ok(question.pages.length > 0);
        assert.equal(new Set(question.pages).size, question.pages.length);
        for (const page of question.pages) {
          assert.ok(Number.isInteger(page) && page >= 1 && page <= theme.pageCount, `${question.id}: página válida`);
        }
        total++;
      }
      assert.deepEqual(positions, [5, 5, 5, 5], `${quiz.id}: posiciones correctas equilibradas`);
    }
  }
  assert.equal(total, 280);
});

test('Los cálculos de estadística y validación tienen claves recalculadas independientemente', () => {
  const all = ['t42', 't411'].flatMap((id) => read(`sources/refuerzo/${id}.json`).tests.flatMap(({ questions }) => questions));
  const mean = (data) => data.reduce((sum, value) => sum + value, 0) / data.length;
  const variance = (data) => mean(data.map((value) => (value - mean(data)) ** 2));
  const median = (data) => {
    const sorted = data.toSorted((a, b) => a - b);
    return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.ceil((sorted.length - 1) / 2)]) / 2;
  };
  const decimal = (value, digits) => (digits === undefined ? String(value) : value.toFixed(digits)).replace('.', ',');
  const cases = [
    ['mp-ref-t42-a-01', '2, 4 y 9', `Media = ${mean([2, 4, 9])}; mediana = ${median([2, 4, 9])}.`],
    ['mp-ref-t42-a-02', '8, 2, 6 y 4', `${median([8, 2, 6, 4])} minutos,`],
    ['mp-ref-t42-a-06', '2 y 6', `${variance([2, 6])},`],
    ['mp-ref-t42-a-07', '9 min²', `${Math.sqrt(9)} minutos,`],
    ['mp-ref-t42-a-09', '0, 5, 5, 10', `A tiene varianza ${decimal(variance([0, 5, 5, 10]))} y B tiene varianza ${variance([0, 0, 10, 10])}.`],
    ['mp-ref-t42-b-01', '3, 5, 5, 7 y 10', `${mean([3, 5, 5, 7, 10])} minutos.`],
    ['mp-ref-t42-b-02', '9, 2, 7, 4, 4 y 10', `${decimal(median([9, 2, 7, 4, 4, 10]))} incidencias.`],
    ['mp-ref-t42-b-04', '12, 9, 15, 11 y 13', `${Math.max(12, 9, 15, 11, 13) - Math.min(12, 9, 15, 11, 13)} minutos.`],
    ['mp-ref-t42-b-05', '1, 3, 5 y 7', `${variance([1, 3, 5, 7])}.`],
    ['mp-ref-t42-b-06', '4, 4, 8 y 8', `Varianza ${variance([4, 4, 8, 8])} min²; desviación ${Math.sqrt(variance([4, 4, 8, 8]))} min.`],
    ['mp-ref-t42-b-07', '2, 2, 2 y 6', `${decimal(Math.sqrt(variance([2, 2, 2, 6])), 2)}.`],
    ['mp-ref-t42-b-08', 'es 36', `Usar ${36 / 4},`],
    ['mp-ref-t42-b-09', '4, 4, 6, 6', `Ambas tienen media ${mean([4, 4, 6, 6])}; las varianzas son ${variance([4, 4, 6, 6])} para A y ${variance([1, 1, 9, 9])} para B.`],
    ['mp-ref-t42-b-10', '1, 1, 3, 3 y 7', `${decimal(variance([1, 1, 3, 3, 7]))}.`],
    ['mp-ref-t411-a-05', 'panel de 10', `${decimal((5 - 10 / 2) / (10 / 2), 2)},`],
    ['mp-ref-t411-b-02', 'siete lo consideran', `IVC = ${decimal((7 - 8 / 2) / (8 / 2), 2)};`],
    ['mp-ref-t411-b-03', '12 expertos, 10', `Obtener IVC ≈ ${decimal((10 - 12 / 2) / (12 / 2), 2)} y`],
    ['mp-ref-t411-b-04', '10 miembros', `IVC = −${decimal(Math.abs((3 - 10 / 2) / (10 / 2)), 2)} y`],
    ['mp-ref-t411-b-08', 'k = 4', `${decimal((4 / (4 - 1)) * (1 - 4 / 10), 2)},`],
  ];
  for (const [id, sourceFragment, expected] of cases) {
    const item = all.find((question) => question.id === id);
    assert.ok(item, id);
    assert.ok(item.question.includes(sourceFragment), `${id}: datos del ejercicio no modificados`);
    const correct = item.answers[item.key.indexOf('2')];
    assert.ok(correct.startsWith(expected), `${id}: ${correct} debe comenzar por ${expected}`);
  }
});
