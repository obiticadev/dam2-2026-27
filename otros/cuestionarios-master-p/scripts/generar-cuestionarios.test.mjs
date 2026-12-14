import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

test('El generador existe y conserva caracteres especiales como texto MDX', async () => {
  assert.ok(existsSync(new URL('./generar-cuestionarios.mjs', import.meta.url)), 'Falta el generador');
  const { escapeMdx, renderQuiz } = await import('./generar-cuestionarios.mjs');
  assert.equal(escapeMdx('a < b & {c} [x] *texto*'), 'a &lt; b &amp; &#123;c&#125; &#91;x&#93; &#42;texto&#42;');
  const rendered = renderQuiz({
    id: 'mp-prueba', type: '1', question: '¿A o B?', answers: ['A', 'B', 'C'], key: '221',
    explanation: 'A y B.', tags: ['t', 'p', 'c', 'r', 'h'],
  }, 1);
  assert.equal((rendered.match(/- \[x\]/g) ?? []).length, 2);
  assert.ok(rendered.includes('A y B.'));
  assert.throws(() => renderQuiz({ id: 'mp-otro', type: '9' }, 1), /Tipo no soportado/);
  assert.throws(() => renderQuiz({ id: 'mp-mal', type: '0', question: 'Q', answers: ['A', 'B'], key: '1' }, 1), /Clave/);
});
