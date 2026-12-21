// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightQuiz from 'starlight-quiz';
import { readFileSync } from 'node:fs';
import { loadRefuerzo } from './scripts/generar-cuestionarios.mjs';
import { loadDificiles } from './scripts/dificiles.mjs';
import { loadCurricular } from './scripts/curricular.mjs';

const daypo = JSON.parse(readFileSync(new URL('./sources/daypo.json', import.meta.url), 'utf8'));
const reinforcement = loadRefuerzo();
const difficult = loadDificiles();
const curricular = loadCurricular();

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
				{
					label: 'Diseño curricular',
					items: [
						{
							label: 'Banco Daypo',
							items: daypo.tests.filter(({ group }) => group === 'diseno-curricular').map(({ route }) => ({ slug: route })),
						},
						...['eleccion', 'vf'].map((mode) => ({
							label: mode === 'vf' ? 'Verdadero/Falso difícil' : 'Nivel difícil',
							collapsed: true,
							items: curricular.map(({ tests }) => ({ slug: tests.find((test) => test.mode === mode).route })),
						})),
					],
				},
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
						...['eleccion', 'vf'].map((mode) => ({
							label: mode === 'vf' ? 'Verdadero/Falso difícil' : 'Nivel difícil',
							collapsed: true,
							items: difficult.map((theme) => ({
								slug: theme.tests.find((test) => test.mode === mode).route,
							})),
						})),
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
