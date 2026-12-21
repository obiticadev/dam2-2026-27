import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { loadDificiles, renderDificilTest } from './dificiles.mjs';
import { loadCurricular, referenceText, renderCurricularTest } from './curricular.mjs';
import { escapeMdx } from './mdx.mjs';
export { escapeMdx } from './mdx.mjs';

const root = new URL('../', import.meta.url);
export function renderQuiz(question, index) {
  assert.ok(['0', '1', '3'].includes(question.type), 'Tipo no soportado');
  let body = escapeMdx(question.question);
  if (question.type === '3') {
    assert.equal(question.key, '00112233', 'Clave de relación no soportada');
    assert.equal(question.matchingRight?.length, question.answers.length);
    body += '\n\nEscribe el autor correspondiente. Autores disponibles: '
      + question.matchingRight.map(escapeMdx).join(', ') + '.\n\n';
    body += question.answers.map((text, i) => `${escapeMdx(text)}: [[${escapeMdx(question.matchingRight[i])}]].`).join('\n\n');
  } else {
    assert.ok(question.key?.length === question.answers?.length && /^[12]+$/.test(question.key) && question.key.includes('2'), 'Clave de respuesta inválida');
    body += '\n\n' + question.answers.map((answer, i) => `- [${question.key[i] === '2' ? 'x' : ' '}] ${escapeMdx(answer)}`).join('\n');
  }
  if (question.explanation?.trim()) body += '\n\n---\n\n' + escapeMdx(question.explanation);
  // Mantener el orden de opciones evita alterar referencias internas de la fuente.
  const title = index === undefined ? '' : ` title="Pregunta ${index}"`;
  return `<Quiz id="${question.id}"${title} shuffle={false}>\n${body}\n\n</Quiz>`;
}

export function loadRefuerzo() {
  const sources = JSON.parse(readFileSync(new URL('sources/refuerzo/fuentes.json', root), 'utf8'));
  return sources.documents.map(({ id }) =>
    JSON.parse(readFileSync(new URL(`sources/refuerzo/${id}.json`, root), 'utf8')));
}

export function renderRefuerzoTest(theme, test, order) {
  const focus = test.mode === 'conceptos'
    ? 'Conceptos, conexiones y distinciones para completar el banco existente.'
    : 'Casos prácticos, interpretación y detección de errores.';
  let mdx = `---\ntitle: ${JSON.stringify(test.title)}\ndescription: ${JSON.stringify(`${theme.title}. Refuerzo del temario: ${test.questions.length} preguntas de elaboración nueva.`)}\nsidebar:\n  order: ${order}\n---\n\nimport { Quiz, QuizResults } from 'starlight-quiz/components';\n\n**${test.questions.length} preguntas · cuatro opciones · una respuesta correcta.** ${focus}\n\nPreguntas de **elaboración nueva** basadas en el material docente de Sergio Asunción Salmeán (URJC, 2026–2027): **${escapeMdx(theme.pdf)}**. No proceden de Daypo ni son preguntas oficiales de examen. Los PDF no se publican en esta web.\n\nCada corrección incluye una explicación y las páginas donde repasar en tu PDF de Descargas. La página 1 es la primera página del archivo, incluida la portada. Las preguntas se barajan, pero sus opciones mantienen el orden; el contador muestra el número de la pregunta en el intento actual. Tu progreso y cronómetro se guardan en este navegador.\n\n`;
  mdx += test.questions.map((question) => renderQuiz({
    ...question,
    explanation: `${question.explanation} Repasar: ${theme.pdf} · páginas ${question.pages.join(', ')}.`,
  })).join('\n\n');
  return mdx + '\n\n<QuizResults />\n';
}

export function generate() {
  const bank = JSON.parse(readFileSync(new URL('sources/daypo.json', root), 'utf8'));
  const reinforcement = loadRefuerzo();
  const difficult = loadDificiles();
  const curricular = loadCurricular();
  const newTests = [...reinforcement, ...difficult].flatMap(({ tests }) => tests).concat(curricular.flatMap(({ tests }) => tests));
  const totalTests = bank.tests.length + newTests.length;
  const totalQuestions = [...bank.tests, ...newTests].reduce((sum, test) => sum + test.questions.length, 0);
  const groups = [['diseno-curricular', 'Diseño curricular'], ['investigacion', 'Investigación educativa']];
  let home = `---\ntitle: Cuestionarios · Máster P\ndescription: Test del Máster de Profesorado de Hostelería y Turismo de la URJC, organizados por asignatura.\n---\n\n# Máster de Profesorado · Hostelería y Turismo URJC\n\n**${totalTests} test · ${totalQuestions} preguntas · 2 asignaturas.** Elige una unidad para comenzar. Cada test tiene resultados, cronómetro y progreso independientes.\n\nSe conservan los **12 test de Daypo (442 preguntas)** y se añaden **14 test de refuerzo del temario (280 preguntas)**, **14 test difíciles de Investigación (280 preguntas)** y **14 test difíciles de Diseño curricular (280 preguntas: elección y verdadero/falso)**. Las preguntas se barajan en cada intento; las opciones conservan su orden. Puedes marcar preguntas para revisar y reiniciar cada test. Las preguntas de respuesta múltiple de Daypo requieren marcar todas las correctas; las de refuerzo tienen cuatro opciones y una sola solución. El progreso se guarda únicamente en este navegador.\n\n`;
  for (const [group, label] of groups) {
    const tests = bank.tests.filter((test) => test.group === group);
    home += `## ${label}\n\n| Test | Preguntas |\n| --- | ---: |\n`;
    for (const test of tests) {
      const shortTitle = test.title.replace(/^DISEÑO CURRICULAR - |^INVESTIGACIÓN: /, '');
      home += `| [${shortTitle}](/${test.route}/) | ${test.questions.length} |\n`;
      let mdx = `---\ntitle: ${JSON.stringify(shortTitle)}\ndescription: ${JSON.stringify(`${label}. ${test.description}. ${test.questions.length} preguntas.`)}\nsidebar:\n  order: ${tests.indexOf(test) + 1}\n---\n\nimport { Quiz, QuizResults } from 'starlight-quiz/components';\n\n**${test.questions.length} preguntas · ${label}.**\n\nFuente: [${escapeMdx(test.title)}](${test.url}), de **${escapeMdx(test.author)}** en Daypo. Recuperado el ${bank.retrieved}. Se conservan las respuestas y explicaciones de la fuente; no constituyen una revisión académica independiente.\n\nLas preguntas se barajan, pero no sus opciones. Marca todas las respuestas correctas en las preguntas de selección múltiple. Tu progreso y cronómetro se guardan en este navegador; «Reiniciar intento» borra el intento de esta página.\n\n`;
      if (test.id === '1251235') mdx += 'Este test combina **UD 5 y UD 6 (ABP)**. Se mantiene también el test independiente de UD 5, tal como aparece en la fuente; puede haber preguntas coincidentes.\n\n';
      if (test.questions.some((question) => question.type === '3')) mdx += 'La pregunta de relacionar se adapta a cuatro huecos: escribe uno de los autores indicados en cada hueco. Cuenta como una única pregunta, igual que en Daypo.\n\n';
      mdx += test.questions.map((question, i) => renderQuiz(question, i + 1)).join('\n\n') + '\n\n<QuizResults />\n';
      const file = new URL(`src/content/docs/${test.route}.mdx`, root);
      mkdirSync(new URL('./', file), { recursive: true });
      writeFileSync(file, mdx);
    }
    home += '\n';
    if (group === 'diseno-curricular') {
      for (const [mode, label, intro] of [
        ['eleccion', 'Diseño curricular · Nivel difícil', 'Un test de veinte preguntas por módulo del material docente de la asignatura (siete módulos). Cuatro opciones y una válida; tras corregir se explica cada alternativa y se indica dónde repasar. Casos, distinciones y aplicación, no solo definiciones.'],
        ['vf', 'Diseño curricular · Verdadero/Falso difícil', 'Un test de veinte afirmaciones por módulo, diez verdaderas y diez falsas sin patrón fijo. Las falsas cambian un matiz, un dato o una atribución; tras corregir se explica el motivo y, en las falsas, la formulación correcta.'],
      ]) {
        home += `### ${label}\n\n${intro} Son preguntas de elaboración propia, no preguntas oficiales ni copias de Daypo.\n\n| Test | Preguntas |\n| --- | ---: |\n`;
        for (const [i, theme] of curricular.entries()) {
          const test = theme.tests.find(t => t.mode === mode);
          home += `| [${test.title}](/${test.route}/) | ${test.questions.length} |\n`;
          const file = new URL(`src/content/docs/${test.route}.mdx`, root);
          mkdirSync(new URL('./', file), { recursive: true });
          writeFileSync(file, renderCurricularTest(theme, test, i + 1));
        }
        home += '\n';
      }
    }
    if (group === 'investigacion') {
      home += '### Refuerzo del temario\n\nDos test de veinte preguntas por PDF. **A** trabaja conceptos y conexiones; **B**, casos y decisiones. Tras corregir encontrarás una explicación y las páginas del PDF para repasar. Son preguntas de elaboración nueva, no preguntas oficiales ni copias de Daypo.\n\n';
      for (const [themeIndex, theme] of reinforcement.entries()) {
        home += `#### ${theme.title}\n\n| Test | Preguntas |\n| --- | ---: |\n`;
        for (const [testIndex, test] of theme.tests.entries()) {
          home += `| [${test.title}](/${test.route}/) | ${test.questions.length} |\n`;
          const file = new URL(`src/content/docs/${test.route}.mdx`, root);
          mkdirSync(new URL('./', file), { recursive: true });
          writeFileSync(file, renderRefuerzoTest(theme, test, themeIndex * 2 + testIndex + 1));
        }
        home += '\n';
      }
    }
  }
  for (const [mode, label] of [['eleccion', 'Nivel difícil'], ['vf', 'Verdadero/Falso difícil']]) {
    home += `### ${label}\n\nSiete test de veinte preguntas, uno por PDF. Tras corregir se explica cada alternativa, no solo la elegida. Casos, condiciones y límites de la teoría; sin etiquetas de acierto visibles, manteniendo el resultado accesible.\n\n| Test | Preguntas |\n| --- | ---: |\n`;
    for (const [i, theme] of difficult.entries()) {
      const test = theme.tests.find(t => t.mode === mode);
      home += `| [${test.title}](/${test.route}/) | 20 |\n`;
      const file = new URL(`src/content/docs/${test.route}.mdx`, root);
      mkdirSync(new URL('./', file), { recursive: true });
      writeFileSync(file, renderDificilTest(theme, test, i + 1));
    }
    home += '\n';
  }
  home += 'Se añaden **14 test de nivel difícil (280 preguntas)**, conservando el banco anterior. La dificultad se basa en decisiones e interpretación, no en ambigüedades; es una valoración editorial, no una calibración con resultados del alumnado.\n\nLos refuerzos y test difíciles se basan en los siete PDF docentes de Investigación educativa aplicada a las Ciencias del Turismo, de Sergio Asunción Salmeán (URJC, 2026–2027). Las referencias usan la numeración física del PDF. No se publican los archivos docentes. Se priorizan conexiones, decisiones, interpretación y cálculos complementarios al banco previo; no se garantiza que el banco sustituya la lectura íntegra del temario.\n\n';
  home += '## Procedencia y notas\n\nBanco de [Mónica Antón en Daypo](https://www.daypo.com/autores.php?t=637939), consultado el 14 de diciembre de 2026. Solo se incluyen los test cuya descripción identifica el Máster de Profesorado de Hostelería y Turismo URJC; quedan excluidos los de Nutrición y otras titulaciones.\n\nLos dos test de UD 5 se conservan por separado. La pregunta de relacionar se resuelve rellenando los autores correspondientes. Se mantienen las erratas y los criterios de corrección originales: contrasta cualquier duda con el temario y el profesorado. Esta es una herramienta de estudio no oficial, no una web de la URJC ni de Daypo.\n\nAntes de publicar una copia del banco, comprueba que dispones de autorización para reproducirlo. La atribución no sustituye ese permiso.\n';
  writeFileSync(new URL('src/content/docs/index.mdx', root), home);
  let coverage = '# Cobertura del refuerzo de Investigación educativa\n\nSe contrastaron los siete PDF (175 páginas físicas, incluidas portadas y diapositivas repetidas) con las 197 preguntas previas de Investigación. Se añaden 280 preguntas en 14 test sin modificar los doce test Daypo. Esta matriz es una valoración de cobertura conceptual, no una medición de dificultades reales del alumnado.\n\n## Distribución\n\n| PDF / tema | Test A | Test B | Preguntas |\n| --- | --- | --- | ---: |\n';
  for (const theme of reinforcement) {
    coverage += `| ${theme.title} | Conceptos y conexiones | Aplicación y errores | 40 |\n`;
  }
  for (const theme of reinforcement) {
    coverage += `\n## ${theme.title}\n\nFuente: \`${theme.pdf}\` (${theme.pageCount} páginas). Autor: Sergio Asunción Salmeán. Numeración física: primera página = 1.\n\n| Foco | Banco previo | Aportación del refuerzo |\n| --- | --- | --- |\n`;
    for (const row of theme.coverage) {
      coverage += `| ${row.topic.replaceAll('|', '\\|')} | ${row.existing.replaceAll('|', '\\|')} | ${row.reinforcement.replaceAll('|', '\\|')} |\n`;
    }
    coverage += '\n| Test | ID de pregunta | Foco | Páginas PDF |\n| --- | --- | --- | --- |\n';
    for (const test of theme.tests) {
      for (const question of test.questions) {
        coverage += `| ${test.id} | ${question.id} | ${question.topic.replaceAll('|', '\\|')} | ${question.pages.join(', ')} |\n`;
      }
    }
  }
  coverage += '\n## Cautelas editoriales\n\n- Las cantidades y umbrales de ejemplos no son reglas universales.\n- Se distingue consistencia interna de validez y asociación de causalidad.\n- En varianza se explicita el divisor n cuando se sigue el ejemplo descriptivo del temario; no se confunde con la estimación corregida n−1.\n- Los ejemplos de elección de pruebas no sustituyen la comprobación de sus supuestos.\n- No se añaden fuentes externas para rellenar preguntas; las referencias apuntan a los PDF del usuario, no a copias públicas.\n- El archivo `sources/refuerzo/fuentes.json` registra los nombres, extensión en páginas y SHA-256 de los PDF examinados.\n';
  writeFileSync(new URL('docs/cobertura-refuerzo.md', root), coverage);
  let difficultCoverage = '# Cobertura de los tests difíciles\n\n14 test nuevos, 280 preguntas y 840 explicaciones por alternativa. Los 26 test anteriores se mantienen. Fuentes: siete PDF registrados en sources/refuerzo/fuentes.json. Páginas físicas, portada = 1. Dificultad editorial, no calibrada empíricamente.\n\nLas afirmaciones falsas se explican con la formulación o el alcance adecuados. Cada test de elección tiene cinco soluciones por posición; cada V/F, diez afirmaciones verdaderas y diez falsas. Se revisan longitud y precisión de opciones sin añadir relleno.\n';
  for (const theme of difficult) {
    const choice = theme.tests[0].questions;
    const ranks = { corta: 0, intermedia: 0, larga: 0, empate: 0 };
    for (const q of choice) {
      const lengths = q.answers.map(a => a.length);
      const n = lengths[q.key.indexOf('2')];
      if (lengths.filter(x => x === n).length > 1) ranks.empate++;
      else if (n === Math.min(...lengths)) ranks.corta++;
      else if (n === Math.max(...lengths)) ranks.larga++;
      else ranks.intermedia++;
    }
    difficultCoverage += `\n## ${theme.title}\n\nFuente: ${theme.pdf}. Longitud relativa de la válida (sin explicaciones): ${Object.entries(ranks).map(([k, v]) => `${k}: ${v}`).join('; ')}.\n\n| ID | Formato | Objetivo | Páginas |\n| --- | --- | --- | --- |\n`;
    for (const test of theme.tests) for (const q of test.questions) {
      difficultCoverage += `| ${q.id} | ${test.mode} | ${q.topic.replaceAll('|', '\\|')} | ${q.pages.join(', ')} |\n`;
    }
  }
  writeFileSync(new URL('docs/cobertura-dificiles.md', root), difficultCoverage);
  let curricularCoverage = '# Cobertura de Diseño curricular · Nivel difícil\n\n14 test nuevos (dos por módulo del material docente: elección y verdadero/falso), 280 preguntas y 840 explicaciones por alternativa. Los test Daypo de Diseño curricular se mantienen sin cambios. Referencias: página física del PDF (portada = 1) o número de diapositiva en la presentación. Dificultad editorial, no calibrada con resultados del alumnado. Cada test de elección tiene cinco soluciones por posición y se revisó que la longitud no delate la respuesta; cada V/F, diez verdaderas y diez falsas.\n';
  for (const theme of curricular) {
    const ranks = { corta: 0, intermedia: 0, larga: 0, empate: 0 };
    for (const q of theme.tests[0].questions) {
      const lengths = q.answers.map(a => a.length);
      const n = lengths[q.key.indexOf('2')];
      if (lengths.filter(x => x === n).length > 1) ranks.empate++;
      else if (n === Math.min(...lengths)) ranks.corta++;
      else if (n === Math.max(...lengths)) ranks.larga++;
      else ranks.intermedia++;
    }
    curricularCoverage += `\n## ${theme.title}\n\nMaterial: ${theme.documents.map(d => `${d.filename} (${d.pageCount} ${d.unit})`).join('; ')}. Longitud relativa de la válida: ${Object.entries(ranks).map(([k, v]) => `${k}: ${v}`).join('; ')}.\n\n| ID | Formato | Objetivo | Dónde repasar |\n| --- | --- | --- | --- |\n`;
    for (const test of theme.tests) for (const q of test.questions) {
      curricularCoverage += `| ${q.id} | ${test.mode} | ${q.topic.replaceAll('|', '\\|')} | ${referenceText(theme, q).replace(/^Repasar: /, '').replaceAll('|', '\\|')} |\n`;
    }
  }
  writeFileSync(new URL('docs/cobertura-curricular.md', root), curricularCoverage);
  console.log(`Generados ${totalTests} test (${totalQuestions} preguntas), portada y mapa de cobertura; sin acceder a Daypo ni a Descargas.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) generate();
