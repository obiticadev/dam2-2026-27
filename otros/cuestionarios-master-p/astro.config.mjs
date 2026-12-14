// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightQuiz from 'starlight-quiz';
import { readFileSync } from 'node:fs';
import { loadRefuerzo } from './scripts/generar-cuestionarios.mjs';

const daypo = JSON.parse(readFileSync(new URL('./sources/daypo.json', import.meta.url), 'utf8'));
const reinforcement = loadRefuerzo();

export default defineConfig({
	site: 'https://cuestionarios-master-p.pages.dev',
	// Conservar literalmente comillas y puntuación de los enunciados de Daypo.
	markdown: { smartypants: false },
	integrations: [
		starlight({
			title: 'Cuestionarios · Máster P',
			locales: {
				root: { label: 'Español', lang: 'es' },
			},
			sidebar: [
				{ label: 'Inicio · Todos los test', slug: 'index' },
				{ label: 'Diseño curricular', items: [{ autogenerate: { directory: 'diseno-curricular' } }] },
				{
					label: 'Investigación educativa',
					items: [
						{
							label: 'Banco Daypo',
							items: daypo.tests.filter(({ group }) => group === 'investigacion').map(({ route }) => ({ slug: route })),
						},
						{
							label: 'Refuerzo del temario',
							items: reinforcement.map((theme) => ({
								label: theme.title,
								collapsed: true,
								items: theme.tests.map(({ route }) => ({ slug: route })),
							})),
						},
					],
				},
			],
			plugins: [
				starlightQuiz({
					quizDefaults: {
						shuffle: true,
						shuffleQuestions: true,
						autoNumber: true,
						autoSubmit: false,
						showCorrect: true,
						disableAfterSubmit: true,
					},
				}),
			],
		}),
	],
});
