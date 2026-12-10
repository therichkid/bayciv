import { SvelteURL, SvelteURLSearchParams } from 'svelte/reactivity';
import type { WP_REST_API_Term } from 'wp-types';

export const taxonomyState = $state<{
	taxonomyTermsBySlug: Record<string, WP_REST_API_Term[]>;
}>({
	taxonomyTermsBySlug: {},
});

export const getTaxonomyTerms = async (slug: string): Promise<WP_REST_API_Term[]> => {
	if (taxonomyState.taxonomyTermsBySlug[slug]) {
		return taxonomyState.taxonomyTermsBySlug[slug];
	}

	const url = new SvelteURL(`https://admin.bayciv.de/wp-json/wp/v2/${slug}`);
	const params = new SvelteURLSearchParams({
		per_page: '20',
		orderby: 'count',
		order: 'desc',
	});
	url.search = params.toString();

	const response = await fetch(url);
	if (!response.ok) throw new Error(`Filter konnten nicht geladen werden (HTTP ${response.status}).`);

	const taxonomyTerms: WP_REST_API_Term[] = await response.json();
	if (!Array.isArray(taxonomyTerms)) throw new Error('Ungültige Filterdaten.');
	taxonomyState.taxonomyTermsBySlug[slug] = taxonomyTerms;

	return taxonomyTerms;
};
