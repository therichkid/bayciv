import { getMagazine, getMagazineArticles } from '#lib/magazine.svelte.js';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const magazine = await getMagazine(params.slug);

	if (!magazine) {
		error(404, 'Diese Magazinausgabe existiert nicht.');
	}

	const articles = await getMagazineArticles(magazine.acf.beitraege || []).catch(() =>
		error(502, 'Das Inhaltsverzeichnis konnte nicht geladen werden.'),
	);

	return { magazine, articles };
};
