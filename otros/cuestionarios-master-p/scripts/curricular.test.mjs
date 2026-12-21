import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { loadCurricular, renderCurricularTest, validateCurricularTheme } from './curricular.mjs';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

function fixture() {
  const source = { id: 'm01', documents: [{ key: 'ap', filename: 'Apuntes.pdf', pageCount: 10 }] };
  const make = (mode) => {
    const vf = mode === 'vf';
    const prefix = vf ? 'mp-dcvf-m01' : 'mp-dc-m01';
    const n = vf ? 2 : 4;
    return {
      id: prefix, mode, title: 'M1 · Prueba', route: `diseno-curricular/${vf ? 'verdadero-falso' : 'dificil'}/m01`,
      questions: Array.from({ length: 20 }, (_, i) => ({
        id: `${prefix}-${String(i + 1).padStart(2, '0')}`, type: '0', question: `Caso ${mode} ${i}?`, topic: 'Tema',
        answers: vf ? ['Verdadero', 'Falso'] : ['Una', 'Dos', 'Tres', 'Cuatro'],
        key: Array.from({ length: n }, (_, j) => (j === i % n ? '2' : '1')).join(''),
        answerExplanations: Array(n).fill('Se justifica por el material.'),
        refs: [{ doc: 'ap', pages: [2] }],
      })),
    };
  };
  const theme = {
    id: 'm01', title: 'M1 · Prueba',
    documents: [{ key: 'ap', filename: 'Apuntes.pdf', pageCount: 10, unit: 'páginas' }],
    tests: [make('eleccion'), make('vf')],
  };
  return { source, theme };
}

test('El contrato valida los bancos de Diseño curricular y rechaza errores', () => {
  const { source, theme } = fixture();
  assert.doesNotThrow(() => validateCurricularTheme(theme, source));
  const mutations = [
    t => t.tests[0].questions.pop(),
    t => t.tests[0].questions[0].answerExplanations.pop(),
    t => t.tests[0].questions[0].answerExplanations[0] = ' ',
    t => t.tests[0].questions[0].key = '2211',
    t => t.tests[0].questions[0].key = '1111',
    t => t.tests[0].questions[0].refs = [],
    t => t.tests[0].questions[0].refs[0].pages = [11],
    t => t.tests[0].questions[0].refs[0].doc = 'otro',
    t => t.tests[0].questions[1].id = t.tests[0].questions[0].id,
    t => t.tests[0].route = 'diseno-curricular/m01',
    t => t.tests[0].questions[0].answers[1] = 'una',
    t => t.documents[0].pageCount = 9,
    t => t.tests.pop(),
    t => t.tests[1].mode = 'eleccion',
    t => t.tests[1].questions[0].answers = ['Sí', 'No'],
    t => t.tests[1].questions[0].key = '12',
    t => t.tests[1].route = t.tests[0].route,
  ];
  for (const mutate of mutations) {
    const { source: s, theme: t } = fixture(); mutate(t);
    assert.throws(() => validateCurricularTheme(t, s), mutate.toString());
  }
});

test('Renderiza explicación por alternativa y referencias de varios archivos', () => {
  const { theme } = fixture();
  theme.documents.push({ key: 'ppt', filename: 'Presentación.pptx', pageCount: 46, unit: 'diapositivas' });
  const [choice, vf] = theme.tests;
  choice.questions[0].question = '¿x < 3 & {y}?';
  choice.questions[0].refs.push({ doc: 'ppt', pages: [21] });
  const text = renderCurricularTest(theme, choice, 1);
  assert.equal((text.match(/<Quiz id=/g) ?? []).length, 20);
  assert.equal((text.match(/class="mp-quiz-dificil"/g) ?? []).length, 20);
  assert.equal((text.match(/^\s+> /gm) ?? []).length, 80);
  assert.match(text, /&lt; 3 &amp; &#123;y&#125;/);
  assert.match(text, /Repasar: Apuntes\.pdf · páginas 2; Presentación\.pptx · diapositivas 21\./);
  assert.equal((text.match(/<QuizResults\s*\/>/g) ?? []).length, 1);
  const vfText = renderCurricularTest(theme, vf, 1);
  assert.equal((vfText.match(/^\s+> /gm) ?? []).length, 40);
  assert.match(vfText, /verdadero\/falso/);
});

test('Siete módulos aportan 280 preguntas con enunciados e identificadores nuevos', () => {
  const themes = loadCurricular();
  assert.deepEqual(themes.map(t => t.id), ['m01', 'm02', 'm03', 'm04', 'm05', 'm06', 'm07']);
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\p{P}\p{Z}\s]+/gu, ' ').trim();
  const previous = JSON.parse(read('sources/daypo.json')).tests.flatMap(t => t.questions);
  const statements = new Set(previous.map(q => normalize(q.question)));
  const ids = new Set(previous.map(q => q.id));
  let total = 0;
  for (const t of themes) for (const tt of t.tests) for (const q of tt.questions) {
    assert.ok(!statements.has(normalize(q.question)), `${q.id}: enunciado repetido`);
    statements.add(normalize(q.question));
    assert.ok(!ids.has(q.id), q.id); ids.add(q.id);
    total++;
  }
  assert.equal(total, 280);
});

test('Ni la longitud ni el orden delatan la respuesta válida', () => {
  for (const t of loadCurricular()) {
    const [choice, vf] = t.tests;
    let longest = 0, shortest = 0;
    for (const q of choice.questions) {
      const k = q.key.indexOf('2');
      const len = q.answers[k].length;
      const others = q.answers.filter((_, i) => i !== k).map(a => a.length);
      if (others.every(l => l < len)) longest++;
      if (others.every(l => l > len)) shortest++;
    }
    assert.ok(longest <= 6, `${t.id}: ${longest}/20 válidas exclusivamente más largas`);
    assert.ok(longest + shortest < 14, `${t.id}: la longitud es demasiado extrema`);
    const positions = choice.questions.map(q => q.key.indexOf('2'));
    assert.ok(positions.some((p, i) => i > 1 && p !== positions[i - 2]), `${t.id}: patrón alternante`);
    const keys = vf.questions.map(q => q.key);
    assert.ok(keys.some((k, i) => i > 0 && k === keys[i - 1]), `${t.id}: V/F alternante`);
    assert.ok(!keys.some((k, i) => i > 2 && keys.slice(i - 3, i + 1).every(x => x === k)), `${t.id}: rachas de V/F`);
  }
});

test('Portada y navegación enlazan los catorce test nuevos', () => {
  const home = read('src/content/docs/index.mdx');
  const config = read('astro.config.mjs');
  assert.match(home, /Diseño curricular · Nivel difícil/);
  assert.match(home, /Diseño curricular · Verdadero\/Falso difícil/);
  assert.match(config, /loadCurricular/);
  for (const t of loadCurricular()) for (const tt of t.tests) {
    assert.ok(home.includes(`/${tt.route}/`), tt.id);
    assert.ok(existsSync(new URL(`../src/content/docs/${tt.route}.mdx`, import.meta.url)));
  }
});
