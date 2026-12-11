import { SvelteURL, SvelteURLSearchParams } from 'svelte/reactivity';
import type { WP_REST_API_SHG, WP_REST_API_SHGs } from './models/wordpress';

const SHGS_URL = 'https://admin.bayciv.de/wp-json/wp/v2/shgs';
const PER_PAGE = 100;

export const shgState = $state<{
	shgs: WP_REST_API_SHGs;
	bySlug: Record<string, WP_REST_API_SHG>;
	isLoading: boolean;
}>({
	shgs: [],
	bySlug: {},
	isLoading: false,
});

export const getShgs = async (): Promise<WP_REST_API_SHGs> => {
	if (shgState.shgs.length) {
		return shgState.shgs;
	}

	shgState.isLoading = true;

	const url = new SvelteURL(SHGS_URL);
	const params = new SvelteURLSearchParams({
		per_page: PER_PAGE.toString(),
		_embed: 'true',
	});
	url.search = params.toString();

	try {
		const shgs: WP_REST_API_SHGs = [];
		let totalPages = 1;
		for (let page = 1; page <= totalPages; page++) {
			url.searchParams.set('page', page.toString());
			const response = await fetch(url);
			if (!response.ok) {
				throw new Error(`Selbsthilfegruppen konnten nicht geladen werden (Seite ${page}, HTTP ${response.status}).`);
			}
			if (page === 1) {
				totalPages = Number(response.headers.get('X-WP-TotalPages')) || 1;
			}
			shgs.push(...(await response.json()));
		}

		shgs.sort((a, b) => a.title.rendered.localeCompare(b.title.rendered));
		shgState.shgs = shgs;
		return shgs;
	} finally {
		shgState.isLoading = false;
	}
};

export const getShg = async (slug: string): Promise<WP_REST_API_SHG | null> => {
	if (shgState.bySlug[slug]) {
		return shgState.bySlug[slug];
	}

	const found = shgState.shgs.find((shg) => shg.slug === slug);
	if (found) {
		shgState.bySlug[slug] = found;
		return found;
	}

	shgState.isLoading = true;

	const url = new SvelteURL(SHGS_URL);
	const params = new SvelteURLSearchParams({
		slug,
		_embed: 'true',
	});
	url.search = params.toString();

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Selbsthilfegruppe konnte nicht geladen werden (HTTP ${response.status}).`);
		}
		const data = await response.json();
		const shg = data[0] || null;
		if (shg) {
			shgState.bySlug[slug] = shg;
		}
		return shg;
	} finally {
		shgState.isLoading = false;
	}
};
