import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { loadRefuerzo, renderRefuerzoTest } from './generar-cuestionarios.mjs';
import { loadDificiles, renderDificilTest } from './dificiles.mjs';
import { loadCurricular, referenceText, renderCurricularTest } from './curricular.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const bank = JSON.parse(read('sources/daypo.json'));
const site = 'https://cuestionarios-master-p.pages.dev';
const normalize = (text) => text.replace(/\s+/g, ' ').trim();
const counts = [23, 29, 25, 48, 39, 51, 30, 29, 31, 40, 64, 33];
assert.equal(bank.paginationComplete, true, 'Listado completo del autor revisado');
assert.equal(bank.tests.length, 12);
assert.deepEqual(bank.tests.map((test) => test.questions.length), counts);
assert.equal(bank.tests.flatMap((test) => test.questions).length, 442);
assert.equal(bank.tests.filter((test) => test.group === 'diseno-curricular').length, 7);
assert.equal(bank.tests.filter((test) => test.group === 'investigacion').length, 5);
const ids = new Set();
for (const test of bank.tests) {
  assert.equal(test.description, 'Máster Profesorado Hostelería y Turismo URJC');
  const file = `src/content/docs/${test.route}.mdx`;
  assert.ok(existsSync(new URL(file, root)), `${test.title}: página creada`);
  const mdx = read(file);
  assert.equal((mdx.match(/<Quiz id=/g) ?? []).length, test.questions.length);
  assert.equal((mdx.match(/<QuizResults\s*\/>/g) ?? []).length, 1);
  assert.ok(mdx.includes(test.url), 'Atribución y enlace de procedencia');
  for (const question of test.questions) {
    assert.ok(!ids.has(question.id), `ID único: ${question.id}`);
    ids.add(question.id);
    assert.ok(mdx.includes(`id="${question.id}"`));
    assert.ok(['0', '1', '3'].includes(question.type), 'Tipo compatible');
    if (question.type !== '3') {
      assert.equal(question.key.length, question.answers.length);
      assert.match(question.key, /^[12]+$/);
      assert.ok(question.key.includes('2'), 'Al menos una respuesta correcta');
    }
  }
}
assert.equal(ids.size, 442);
const reinforcement = loadRefuerzo();
const newTests = reinforcement.flatMap(({ tests }) => tests);
assert.equal(reinforcement.length, 7);
assert.equal(newTests.length, 14);
assert.equal(newTests.reduce((sum, test) => sum + test.questions.length, 0), 280);
for (const [themeIndex, theme] of reinforcement.entries()) {
  for (const [testIndex, test] of theme.tests.entries()) {
    const text = read(`src/content/docs/${test.route}.mdx`);
    assert.equal(text, renderRefuerzoTest(theme, test, themeIndex * 2 + testIndex + 1), `${test.id}: MDX y banco coherentes`);
    assert.doesNotMatch(text, /title="Pregunta/, 'Sin títulos con numeración fija en refuerzo');
    for (const question of test.questions) {
      assert.ok(!ids.has(question.id), `Identificador único entre bancos: ${question.id}`);
      ids.add(question.id);
    }
  }
}
assert.equal(ids.size, 722);
const difficult = loadDificiles();
assert.equal(difficult.flatMap(t => t.tests).length, 14);
for (const [themeIndex, theme] of difficult.entries()) {
  for (const test of theme.tests) {
    assert.equal(read(`src/content/docs/${test.route}.mdx`), renderDificilTest(theme, test, themeIndex + 1));
    for (const q of test.questions) {
      assert.ok(!ids.has(q.id), q.id);
      ids.add(q.id);
    }
  }
}
assert.equal(ids.size, 1002);
const curricular = loadCurricular();
assert.equal(curricular.length, 7);
for (const [themeIndex, theme] of curricular.entries()) {
  for (const test of theme.tests) {
    assert.equal(read(`src/content/docs/${test.route}.mdx`), renderCurricularTest(theme, test, themeIndex + 1), `${test.id}: MDX y banco coherentes`);
    for (const q of test.questions) {
      assert.ok(!ids.has(q.id), q.id);
      ids.add(q.id);
    }
  }
}
assert.equal(ids.size, 1282);
assert.match(read('astro.config.mjs'), /https:\/\/cuestionarios-master-p\.pages\.dev/);
assert.doesNotMatch(read('src/content/docs/index.mdx'), /tec-integracion|Tecnología educativa/);
assert.ok(!existsSync(new URL('public/_redirects', root)), 'Sin redirecciones heredadas');
console.log('Fuentes y MDX: 54 test, 1282 preguntas (442 Daypo + 280 refuerzo + 280 difíciles + 280 Diseño curricular) e identificadores únicos verificados.');
if (process.argv.includes('--fuentes')) process.exit(0);

const { extractQuizzesFromHtml } = await import('../packages/starlight-quiz/lib/manifest.ts');
const sitemap = read('dist/sitemap-0.xml');
const home = read('dist/index.html');
const compiled = [];
function checkUrl(html, route = '') {
  const url = `${site}/${route ? `${route}/` : ''}`;
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `${route}: canonical`);
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${route}: sitemap`);
  assert.doesNotMatch(html, /cuestionarios-master\.pages\.dev|localhost:4321|tec-integracion/);
}
checkUrl(home);
assert.ok(home.includes('54 test · 1282 preguntas'), 'Totales actualizados en portada');
for (const test of bank.tests) {
  const html = read(`dist/${test.route}/index.html`);
  checkUrl(html, test.route);
  assert.ok(home.includes(`href="/${test.route}/"`), 'Enlace desde portada');
  const quizzes = extractQuizzesFromHtml(html, `/${test.route}/`);
  assert.equal(quizzes.length, test.questions.length);
  for (const [index, original] of test.questions.entries()) {
    const quiz = quizzes[index];
    assert.equal(quiz.id, original.id);
    if (original.type === '3') {
      assert.equal(quiz.type, 'blank');
      const xml = read(`sources/${test.id}.xml`);
      // La clave 00112233 empareja en orden las dos columnas de la fuente.
      assert.equal(original.key, '00112233');
      const right = original.matchingRight;
      assert.deepEqual(right, ['Skinner', 'Ellis', 'Piaget', 'Vygotsky']);
      assert.deepEqual(quiz.blanks, right);
      assert.ok(quiz.question.startsWith(normalize(original.question)));
      for (const answer of original.answers) assert.ok(quiz.question.includes(answer));
      for (const author of right) assert.ok(xml.includes(`<o>${author}</o>`));
    } else {
      assert.equal(quiz.question, normalize(original.question), `${quiz.id}: enunciado íntegro`);
      assert.equal(quiz.type, [...original.key].filter((key) => key === '2').length > 1 ? 'multiple' : 'single');
      assert.deepEqual(quiz.answers.map(({ text, correct }) => ({ text, correct })),
        original.answers.map((text, i) => ({ text: normalize(text), correct: original.key[i] === '2' })),
        `${quiz.id}: opciones y claves originales`);
    }
    if (original.explanation.trim()) {
      assert.equal(quiz.explanation, normalize(original.explanation), `${quiz.id}: explicación original`);
    }
  }
  compiled.push(...quizzes);
}
for (const theme of reinforcement) {
  for (const test of theme.tests) {
    const html = read(`dist/${test.route}/index.html`);
    checkUrl(html, test.route);
    assert.ok(home.includes(`href="/${test.route}/"`), `${test.id}: enlace desde portada`);
    const quizzes = extractQuizzesFromHtml(html, `/${test.route}/`);
    assert.equal(quizzes.length, 20, `${test.id}: veinte preguntas compiladas`);
    for (const [index, original] of test.questions.entries()) {
      const quiz = quizzes[index];
      assert.equal(quiz.id, original.id);
      assert.equal(quiz.type, 'single');
      assert.ok(!quiz.title, 'Numeración automática, sin un título fijo contradictorio');
      assert.equal(quiz.question, normalize(original.question), `${quiz.id}: enunciado íntegro`);
      assert.deepEqual(quiz.answers.map(({ text, correct }) => ({ text, correct })),
        original.answers.map((text, i) => ({ text: normalize(text), correct: original.key[i] === '2' })),
        `${quiz.id}: opciones y clave`);
      const reference = `Repasar: ${theme.pdf} · páginas ${original.pages.join(', ')}.`;
      assert.equal(quiz.explanation, normalize(`${original.explanation} ${reference}`), `${quiz.id}: explicación y cita`);
    }
    compiled.push(...quizzes);
  }
}
let feedbackCount = 0;
for (const theme of difficult) {
  for (const test of theme.tests) {
    const html = read(`dist/${test.route}/index.html`);
    checkUrl(html, test.route);
    assert.ok(home.includes(`href="/${test.route}/"`), test.id);
    const quizzes = extractQuizzesFromHtml(html, `/${test.route}/`);
    assert.equal(quizzes.length, 20);
    for (const [index, original] of test.questions.entries()) {
      const quiz = quizzes[index];
      assert.equal(quiz.id, original.id);
      assert.equal(quiz.type, 'single');
      assert.ok(!quiz.title);
      assert.equal(quiz.question, normalize(original.question));
      assert.deepEqual(quiz.answers, original.answers.map((text, i) => ({
        text: normalize(text), correct: original.key[i] === '2',
        feedback: normalize(original.answerExplanations[i]),
      })), `${quiz.id}: alternativas y explicaciones correctamente asociadas`);
      feedbackCount += quiz.answers.length;
      assert.equal(quiz.explanation, normalize(`Repasar: ${theme.pdf} · páginas ${original.pages.join(', ')}.`));
    }
    compiled.push(...quizzes);
  }
}
assert.equal(feedbackCount, 840);
for (const theme of curricular) for (const test of theme.tests) {
  const html = read(`dist/${test.route}/index.html`);
  checkUrl(html, test.route);
  assert.ok(home.includes(`href="/${test.route}/"`), test.id);
  const quizzes = extractQuizzesFromHtml(html, `/${test.route}/`);
  assert.equal(quizzes.length, 20, `${test.id}: veinte preguntas compiladas`);
  for (const [index, original] of test.questions.entries()) {
    const quiz = quizzes[index];
    assert.equal(quiz.id, original.id);
    assert.equal(quiz.type, 'single');
    assert.ok(!quiz.title);
    assert.equal(quiz.question, normalize(original.question));
    assert.deepEqual(quiz.answers, original.answers.map((text, i) => ({
      text: normalize(text), correct: original.key[i] === '2',
      feedback: normalize(original.answerExplanations[i]),
    })), `${quiz.id}: alternativas y explicaciones correctamente asociadas`);
    feedbackCount += quiz.answers.length;
    assert.equal(quiz.explanation, normalize(referenceText(theme, original)));
  }
  compiled.push(...quizzes);
}
assert.equal(feedbackCount, 1680);
assert.equal(compiled.length, 1282);
const manifest = JSON.parse(read('dist/quiz-manifest.json'));
const byId = (a, b) => a.id.localeCompare(b.id);
assert.deepEqual(manifest.quizzes.toSorted(byId), compiled.toSorted(byId));
const pages = readdirSync(new URL('src/content/docs/', root), { recursive: true })
  .filter((name) => String(name).endsWith('.mdx'));
assert.equal(pages.length, 55, 'Portada y cincuenta y cuatro test');
const htmlPages = readdirSync(new URL('dist/', root), { recursive: true }).filter(name => String(name).endsWith('.html'));
assert.equal(htmlPages.length, 56, 'Portada, cincuenta y cuatro test y 404');
console.log('HTML, opciones, claves, referencias PDF, sitemap y manifiesto: 1282 preguntas y 1680 explicaciones por alternativa nuevas verificadas.');
