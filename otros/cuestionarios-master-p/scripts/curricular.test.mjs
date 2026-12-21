import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { loadCurricular, renderCurricularTest, validateCurricularTheme } from './curricular.mjs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

function fixture() {
  const source = { id: 'm01', documents: [{ key: 'ap', filename: 'Apuntes.pdf', pageCount: 10 }] };
  const theme = {
    id: 'm01', title: 'M1 · Prueba',
    documents: [{ key: 'ap', filename: 'Apuntes.pdf', pageCount: 10, unit: 'páginas' }],
    test: {
      id: 'mp-dc-m01', title: 'M1 · Prueba · Nivel difícil', route: 'diseno-curricular/dificil/m01',
      questions: Array.from({ length: 20 }, (_, i) => ({
        id: `mp-dc-m01-${String(i + 1).padStart(2, '0')}`, type: '0', question: `Caso ${i}?`, topic: 'Tema',
        answers: ['Una', 'Dos', 'Tres', 'Cuatro'],
        key: Array.from({ length: 4 }, (_, j) => (j === i % 4 ? '2' : '1')).join(''),
        answerExplanations: Array(4).fill('Se justifica por el material.'),
        refs: [{ doc: 'ap', pages: [2] }],
      })),
    },
  };
  return { source, theme };
}

test('El contrato valida los bancos de Diseño curricular y rechaza errores', () => {
  const { source, theme } = fixture();
  assert.doesNotThrow(() => validateCurricularTheme(theme, source));
  const mutations = [
    t => t.test.questions.pop(),
    t => t.test.questions[0].answerExplanations.pop(),
    t => t.test.questions[0].answerExplanations[0] = ' ',
    t => t.test.questions[0].key = '2211',
    t => t.test.questions[0].key = '1111',
    t => t.test.questions[0].refs = [],
    t => t.test.questions[0].refs[0].pages = [11],
    t => t.test.questions[0].refs[0].doc = 'otro',
    t => t.test.questions[1].id = t.test.questions[0].id,
    t => t.test.route = 'diseno-curricular/m01',
    t => t.test.questions[0].answers[1] = 'una',
    t => t.documents[0].pageCount = 9,
  ];
  for (const mutate of mutations) {
    const { source: s, theme: t } = fixture(); mutate(t);
    assert.throws(() => validateCurricularTheme(t, s), mutate.toString());
  }
});

test('Renderiza explicación por alternativa y referencias de varios archivos', () => {
  const { theme } = fixture();
  theme.documents.push({ key: 'ppt', filename: 'Presentación.pptx', pageCount: 46, unit: 'diapositivas' });
  theme.test.questions[0].question = '¿x < 3 & {y}?';
  theme.test.questions[0].refs.push({ doc: 'ppt', pages: [21] });
  const text = renderCurricularTest(theme, 1);
  assert.equal((text.match(/<Quiz id=/g) ?? []).length, 20);
  assert.equal((text.match(/class="mp-quiz-dificil"/g) ?? []).length, 20);
  assert.equal((text.match(/^\s+> /gm) ?? []).length, 80);
  assert.match(text, /&lt; 3 &amp; &#123;y&#125;/);
  assert.match(text, /Repasar: Apuntes\.pdf · páginas 2; Presentación\.pptx · diapositivas 21\./);
  assert.equal((text.match(/<QuizResults\s*\/>/g) ?? []).length, 1);
});

test('Siete módulos aportan 140 preguntas con enunciados e identificadores nuevos', () => {
  const themes = loadCurricular();
  assert.deepEqual(themes.map(t => t.id), ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07']);
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu, ' ').trim();
  const previous = JSON.parse(read('sources/daypo.json')).tests.flatMap(t => t.questions);
  const statements = new Set(previous.map(q => normalize(q.question)));
  const ids = new Set(previous.map(q => q.id));
  let total = 0;
  for (const t of themes) for (const q of t.test.questions) {
    assert.ok(!statements.has(normalize(q.question)), `${q.id}: enunciado repetido`);
    statements.add(normalize(q.question));
    assert.ok(!ids.has(q.id), q.id); ids.add(q.id);
    total++;
  }
  assert.equal(total, 140);
});

test('La longitud no delata la respuesta válida', () => {
  for (const t of loadCurricular()) {
    let longest = 0, shortest = 0;
    for (const q of t.test.questions) {
      const k = q.key.indexOf('2');
      const len = q.answers[k].length;
      const others = q.answers.filter((_, i) => i !== k).map(a => a.length);
      if (others.every(l => l < len)) longest++;
      if (others.every(l => l > len)) shortest++;
    }
    assert.ok(longest <= 6, `${t.id}: ${longest}/20 válidas exclusivamente más largas`);
    assert.ok(longest + shortest < 14, `${t.id}: la longitud es demasiado extrema`);
    const positions = t.test.questions.map(q => q.key.indexOf('2'));
    assert.ok(positions.some((p, i) => i > 1 && p !== positions[i - 2]), `${t.id}: patrón alternante`);
  }
});

test('Portada y navegación enlazan los siete test nuevos', () => {
  const home = read('src/content/docs/index.mdx');
  const config = read('astro.config.mjs');
  assert.match(home, /Diseño curricular · Nivel difícil/);
  assert.match(config, /loadCurricular/);
  for (const t of loadCurricular()) {
    assert.ok(home.includes(`/${t.test.route}/`), t.test.id);
    assert.ok(existsSync(new URL(`../src/content/docs/${t.test.route}.mdx`, import.meta.url)));
  }
});
