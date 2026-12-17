import { getEvents } from '#lib/event.svelte.js';
import { getPosts } from '#lib/post.svelte.js';
import { getShg } from '#lib/shg.svelte.js';
import { getEmbeddedTaxonomyTerms } from '#lib/utils/taxonomy.js';
import { error } from '@sveltejs/kit';
import { SvelteDate } from 'svelte/reactivity';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const shg = await getShg(params.slug);
	if (!shg) error(404, 'Diese Selbsthilfegruppe gibt es nicht.');

	const category = getEmbeddedTaxonomyTerms(shg._embedded, 'category').find((term) => term.slug === shg.slug);
	if (!category) return { shg, posts: [], events: [] };

	const from = new SvelteDate();
	const [{ posts }, { events }] = await Promise.all([
		getPosts({ categories: [category.id], perPage: 8 }),
		getEvents(from, undefined, 1, undefined, category.id),
	]).catch(() => error(502, 'Neuigkeiten oder Veranstaltungen der Selbsthilfegruppe konnten nicht geladen werden.'));
	return { shg, posts, events: events.slice(0, 6) };
};
